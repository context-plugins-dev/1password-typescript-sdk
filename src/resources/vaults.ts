import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import {
  error1PasswordConnectServerActivityApiSchema,
  type Error1PasswordConnectServerActivityApi,
} from "../models/error1-password-connect-server-activity-api.js";
import { vaultSchema, type Vault } from "../models/vault.js";
import type { Servers } from "../servers.js";

/**
 * Operations for listing and retrieving vaults available to the Connect server.
 */
export class Vaults {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * 1Password Get Vault Details
   *
   * @remarks
   * Returns detailed information about a specific vault identified by its UUID, including its name,
   * description, attribute version, content version, and item count.
   *
   * @returns Successfully retrieved vault details
   *
   * @throws {@link Vaults.GetVaultByIdError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getVaultById(
    request: Vaults.GetVaultByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Vault, Vaults.GetVaultByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default1PasswordConnectServerActivityApi("/v1/vaults/{vaultUuid}"),
        auth: this.#auth.bearerAuth1PasswordConnectServerActivityApi,
        pathParams: [{ name: "vaultUuid", value: request.vaultUuid, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: vaultSchema },
        errorFactory: Vaults.GetVaultByIdError,
      },
      options,
    );
  }

  /**
   * 1Password List Vaults
   *
   * @remarks
   * Returns a list of all vaults the Connect server has been authorized to access. Each vault
   * includes its unique identifier, name, description, and attribute version.
   *
   * @returns Successfully retrieved vaults
   *
   * @throws {@link Vaults.ListVaultsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listVaults(
    request: Vaults.ListVaultsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Vault[], Vaults.ListVaultsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default1PasswordConnectServerActivityApi("/v1/vaults"),
        auth: this.#auth.bearerAuth1PasswordConnectServerActivityApi,
        pathParams: [],
        query: [{ name: "filter", value: request.filter, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => vaultSchema)) },
        errorFactory: Vaults.ListVaultsError,
      },
      options,
    );
  }
}

export namespace Vaults {
  export type GetVaultByIdRequest = {
    /** The UUID of the vault. */
    vaultUuid: string;
  };

  export class GetVaultByIdError extends ApiError {
    declare readonly payload:
      | Declared<"error1PasswordConnectServerActivityApi", Error1PasswordConnectServerActivityApi>
      | Declared<"error1PasswordConnectServerActivityApi2", Error1PasswordConnectServerActivityApi>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetVaultByIdError> = [
      {
        on: 401,
        kind: "error1PasswordConnectServerActivityApi",
        decode: { kind: "json", schema: error1PasswordConnectServerActivityApiSchema },
      },
      {
        on: 404,
        kind: "error1PasswordConnectServerActivityApi2",
        decode: { kind: "json", schema: error1PasswordConnectServerActivityApiSchema },
      },
    ];
  }

  export type ListVaultsRequest = {
    /**
     * A SCIM-style filter to narrow results. For example, use title eq "Example" to filter items by
     * title.
     */
    filter?: string;
  };

  export class ListVaultsError extends ApiError {
    declare readonly payload:
      | Declared<"error1PasswordConnectServerActivityApi", Error1PasswordConnectServerActivityApi>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListVaultsError> = [
      {
        on: 401,
        kind: "error1PasswordConnectServerActivityApi",
        decode: { kind: "json", schema: error1PasswordConnectServerActivityApiSchema },
      },
    ];
  }
}
