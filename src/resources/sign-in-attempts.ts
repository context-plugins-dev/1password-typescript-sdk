import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  error1PasswordEventsAuditEventsApiSchema,
  type Error1PasswordEventsAuditEventsApi,
} from "../models/error1-password-events-audit-events-api.js";
import { eventRequestInternalSchema, type EventRequest } from "../models/event-request.js";
import {
  signInAttemptResponseInternalSchema,
  type SignInAttemptResponse,
} from "../models/sign-in-attempt-response.js";
import type { Servers } from "../servers.js";

/**
 * Retrieve information about sign-in attempts to 1Password accounts, including the name and IP
 * address of the user who attempted to sign in, when the attempt was made, and for failed attempts
 * the cause of failure.
 */
export class SignInAttempts {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * 1Password List Sign-in Attempts
   *
   * @remarks
   * Returns information about sign-in attempts to 1Password accounts. Each record includes the name
   * and IP address of the user who attempted to sign in, when the attempt was made, the type of
   * sign-in, the country, and for failed attempts the cause of failure. The request must include
   * either a cursor from a previous response or a ResetCursor object with a start time.
   *
   * @returns Successfully retrieved sign-in attempts
   *
   * @throws {@link SignInAttempts.ListSignInAttemptsV2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSignInAttemptsV2(
    request: SignInAttempts.ListSignInAttemptsV2Request,
    options?: RequestOptions,
  ): ApiPromise<SignInAttemptResponse, SignInAttempts.ListSignInAttemptsV2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default1PasswordEventsAuditEventsApi("/api/v2/signinattempts"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: eventRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: signInAttemptResponseInternalSchema },
        errorFactory: SignInAttempts.ListSignInAttemptsV2Error,
      },
      options,
    );
  }
}

export namespace SignInAttempts {
  export type ListSignInAttemptsV2Request = {
    body: EventRequest;
  };

  export class ListSignInAttemptsV2Error extends ApiError {
    declare readonly payload:
      | Declared<"error1PasswordEventsAuditEventsApi", Error1PasswordEventsAuditEventsApi>
      | Declared<"error1PasswordEventsAuditEventsApi2", Error1PasswordEventsAuditEventsApi>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSignInAttemptsV2Error> = [
      {
        on: 401,
        kind: "error1PasswordEventsAuditEventsApi",
        decode: { kind: "json", schema: error1PasswordEventsAuditEventsApiSchema },
      },
      {
        on: 429,
        kind: "error1PasswordEventsAuditEventsApi2",
        decode: { kind: "json", schema: error1PasswordEventsAuditEventsApiSchema },
      },
    ];
  }
}
