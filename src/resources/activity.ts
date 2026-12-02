import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import { apiRequestModelSchema, type ApiRequestModel } from "../models/api-request-model.js";
import {
  error1PasswordConnectServerActivityApiSchema,
  type Error1PasswordConnectServerActivityApi,
} from "../models/error1-password-connect-server-activity-api.js";
import type { Servers } from "../servers.js";

/**
 * Operations for listing API requests made to the Connect server.
 */
export class Activity {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * 1Password List API Activity
   *
   * @remarks
   * Returns a list of API requests that have been made to the Connect server. Each activity entry
   * includes the request method, path, timestamp, and result status.
   *
   * @returns Successfully retrieved activity log
   *
   * @throws {@link Activity.ListActivityError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listActivity(
    request: Activity.ListActivityRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiRequestModel[], Activity.ListActivityError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default1PasswordConnectServerActivityApi("/v1/activity"),
        auth: this.#auth.bearerAuth1PasswordConnectServerActivityApi,
        pathParams: [],
        query: [
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 50) },
          { name: "offset", value: request.offset, schema: s.defaulted(s.int(), 0) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => apiRequestModelSchema)) },
        errorFactory: Activity.ListActivityError,
      },
      options,
    );
  }
}

export namespace Activity {
  export type ListActivityRequest = {
    /** Maximum number of activity records to return. @default 50 */
    limit?: number;
    /** Number of activity records to skip before returning results. @default 0 */
    offset?: number;
  };

  export class ListActivityError extends ApiError {
    declare readonly payload:
      | Declared<"error1PasswordConnectServerActivityApi", Error1PasswordConnectServerActivityApi>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListActivityError> = [
      {
        on: 401,
        kind: "error1PasswordConnectServerActivityApi",
        decode: { kind: "json", schema: error1PasswordConnectServerActivityApiSchema },
      },
    ];
  }
}
