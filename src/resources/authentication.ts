import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  connectToken400ErrorPostConnectTokenSchema,
  type ConnectToken400ErrorPostConnectToken,
} from "../models/connect-token400-error-post-connect-token.js";
import { grantTypeSchema, type GrantType } from "../models/grant-type.js";
import { tokenResponseSchema, type TokenResponse } from "../models/token-response.js";
import type { Servers } from "../servers.js";

/**
 * Obtain an OAuth 2.0 access token. Use the Client Credentials flow for machine-to-machine access,
 * or the Authorization Code flow to act on behalf of a user.
 */
export class Authentication {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Authorize (Authorization Code flow)
   *
   * @remarks
   * Redirects the user to the SaaS Manager consent screen. After the user consents, the browser is
   * redirected back to `redirect_uri` with a `code` (and `state`) query parameter, which you then
   * exchange for a token at `/connect/token`. This is a browser-redirect endpoint, not a JSON API
   * call.
   *
   * @throws {@link Authentication.GetConnectAuthorizeError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getConnectAuthorize(
    request: Authentication.GetConnectAuthorizeRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Authentication.GetConnectAuthorizeError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultSaaSManagerApplicationsApi("/connect/authorize"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "response_type", value: request.responseType, schema: s.string() },
          { name: "client_id", value: request.clientId, schema: s.string() },
          { name: "redirect_uri", value: request.redirectUri, schema: s.string() },
          { name: "scope", value: request.scope, schema: s.string() },
          { name: "state", value: request.state, schema: s.optional(s.string()) },
          { name: "prompt", value: request.prompt, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Authentication.GetConnectAuthorizeError,
      },
      options,
    );
  }

  /**
   * Request an access token
   *
   * @remarks
   * Exchanges client credentials (or an authorization code / refresh token) for an access token.
   * The client ID and secret are sent via HTTP Basic authentication. The body is
   * `application/x-www-form-urlencoded`.
   *
   * - **Client Credentials:** `grant_type=client_credentials` (optional `scope`).
   * - **Authorization Code:** `grant_type=authorization_code` with `code` and `redirect_uri`.
   * - **Refresh:** `grant_type=refresh_token` with `refresh_token` (requires the `offline_access`
   *   scope).
   *
   * @returns The access token.
   *
   * @throws {@link Authentication.PostConnectTokenError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  postConnectToken(
    request: Authentication.PostConnectTokenRequest,
    options?: RequestOptions,
  ): ApiPromise<TokenResponse, Authentication.PostConnectTokenError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultSaaSManagerApplicationsApi("/connect/token"),
        auth: this.#auth.clientBasicAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "grant_type", value: request.grantType, schema: grantTypeSchema },
            { name: "scope", value: request.scope, schema: s.optional(s.string()) },
            { name: "code", value: request.code, schema: s.optional(s.string()) },
            { name: "redirect_uri", value: request.redirectUri, schema: s.optional(s.string()) },
            { name: "refresh_token", value: request.refreshToken, schema: s.optional(s.string()) },
          ],
        },
      },
      {
        success: { kind: "json", schema: tokenResponseSchema },
        errorFactory: Authentication.PostConnectTokenError,
      },
      options,
    );
  }
}

export namespace Authentication {
  export type GetConnectAuthorizeRequest = {
    /** Must be `code`. */
    responseType: string;
    /** The app's client ID. */
    clientId: string;
    /** The URL to redirect back to; must match a redirect URI configured on the app. */
    redirectUri: string;
    /** Space-separated scopes to request. */
    scope: string;
    /** An opaque value echoed back on the redirect; use it to maintain state and prevent CSRF. */
    state?: string;
    /** Force `login` (re-authenticate) or `consent` (re-consent). */
    prompt?: string;
  };

  export class GetConnectAuthorizeError extends ApiError {
    declare readonly payload: Declared<"error302", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetConnectAuthorizeError> = [
      { on: 302, kind: "error302", decode: { kind: "empty" } },
    ];
  }

  export type PostConnectTokenRequest = {
    /** The OAuth 2.0 grant type. */
    grantType: GrantType;
    /** Space-separated scopes to request. Defaults to all scopes configured for the app. */
    scope?: string;
    /** The authorization code (Authorization Code flow). */
    code?: string;
    /** Must match the redirect URI from the authorization request (Authorization Code flow). */
    redirectUri?: string;
    /** The refresh token (Refresh flow). */
    refreshToken?: string;
  };

  export class PostConnectTokenError extends ApiError {
    declare readonly payload:
      | Declared<"connectToken400ErrorPostConnectToken", ConnectToken400ErrorPostConnectToken>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostConnectTokenError> = [
      {
        on: 400,
        kind: "connectToken400ErrorPostConnectToken",
        decode: { kind: "json", schema: connectToken400ErrorPostConnectTokenSchema },
      },
    ];
  }
}
