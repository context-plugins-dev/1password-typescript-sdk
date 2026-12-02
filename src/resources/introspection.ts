import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import {
  error1PasswordEventsAuditEventsApiSchema,
  type Error1PasswordEventsAuditEventsApi,
} from "../models/error1-password-events-audit-events-api.js";
import { tokenIntrospectionSchema, type TokenIntrospection } from "../models/token-introspection.js";
import type { Servers } from "../servers.js";

/**
 * Retrieve information about the authentication token being used, including its features and
 * permissions.
 */
export class Introspection {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * 1Password Introspect Authentication Token
   *
   * @remarks
   * Returns information about the token used for authentication, including its UUID, features, and
   * the account it belongs to.
   *
   * @returns Successfully retrieved token information
   *
   * @throws {@link Introspection.IntrospectTokenError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  introspectToken(
    options?: RequestOptions,
  ): ApiPromise<TokenIntrospection, Introspection.IntrospectTokenError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default1PasswordEventsAuditEventsApi("/api/v1/introspect"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: tokenIntrospectionSchema },
        errorFactory: Introspection.IntrospectTokenError,
      },
      options,
    );
  }
}

export namespace Introspection {
  export class IntrospectTokenError extends ApiError {
    declare readonly payload:
      | Declared<"error1PasswordEventsAuditEventsApi", Error1PasswordEventsAuditEventsApi>
      | Undeclared;

    static readonly errors: ErrorDecoders<IntrospectTokenError> = [
      {
        on: 401,
        kind: "error1PasswordEventsAuditEventsApi",
        decode: { kind: "json", schema: error1PasswordEventsAuditEventsApiSchema },
      },
    ];
  }
}
