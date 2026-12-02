import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import * as s from "../core/validation/index.js";
import { serverHealthSchema, type ServerHealth } from "../models/server-health.js";
import type { Servers } from "../servers.js";

/**
 * Operations for checking the health and status of the Connect server.
 */
export class Health {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * 1Password Get Server Health
   *
   * @remarks
   * Returns detailed information about the state of the Connect server and its service
   * dependencies, including the 1Password service connectivity status.
   *
   * @returns Server is healthy
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHealth(options?: RequestOptions): ApiPromise<ServerHealth, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default1PasswordConnectServerActivityApi("/health"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: serverHealthSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * 1Password Check Server Status
   *
   * @remarks
   * Returns a simple response to indicate that the Connect server is active and responding to
   * requests. This endpoint does not require authentication.
   *
   * @returns Server is active
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHeartbeat(options?: RequestOptions): ApiPromise<string, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default1PasswordConnectServerActivityApi("/heartbeat"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "text", schema: s.string() },
        errorFactory: ApiError,
      },
      options,
    );
  }
}
