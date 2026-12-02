import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { anyAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { contractPageSchema, type ContractPage } from "../models/contract-page.js";
import { contractSchema, type Contract } from "../models/contract.js";
import {
  errorSaaSManagerApplicationsApiSchema,
  type ErrorSaaSManagerApplicationsApi,
} from "../models/error-saa-smanager-applications-api.js";
import type { Servers } from "../servers.js";

/**
 * List and manage contracts.
 */
export class Contracts {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete a contract
   *
   * @remarks
   * Deletes a contract by its SaaS Manager ID or by your own external ID.
   *
   * **Required scope:** `Contracts.Write` (Write access to contracts)
   *
   * @returns OK
   *
   * @throws {@link Contracts.DeleteApiContractsV1ByIdError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteApiContractsV1ById(
    request: Contracts.DeleteApiContractsV1ByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Contracts.DeleteApiContractsV1ByIdError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultSaaSManagerApplicationsApi("/api/contracts/v1/{id}"),
        auth: anyAuth(
          this.#auth.oauth2AuthorizationCode,
          this.#auth.oauth2ClientCredentials.forScopes("Contracts.Write"),
        ),
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Contracts.DeleteApiContractsV1ByIdError,
      },
      options,
    );
  }

  /**
   * List contracts
   *
   * @remarks
   * Returns a paginated list of the contracts in your organization. Use `filter` and `q` to narrow
   * the results, and follow the `next` link (also provided in the `link` response header) to page
   * through large result sets.
   *
   * **Required scope:** `Contracts.Read` (Read-only access to contracts)
   *
   * @returns OK
   *
   * @throws {@link Contracts.GetApiContractsV1Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getApiContractsV1(
    request: Contracts.GetApiContractsV1Request = {},
    options?: RequestOptions,
  ): ApiPromise<ContractPage, Contracts.GetApiContractsV1Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultSaaSManagerApplicationsApi("/api/contracts/v1"),
        auth: anyAuth(
          this.#auth.oauth2AuthorizationCode,
          this.#auth.oauth2ClientCredentials.forScopes("Contracts.Read"),
        ),
        pathParams: [],
        query: [
          { name: "filter", value: request.filter, schema: s.optional(s.string()) },
          { name: "q", value: request.q, schema: s.optional(s.string()) },
          { name: "since", value: request.since, schema: s.optional(s.dateTime()) },
          { name: "until", value: request.until, schema: s.optional(s.dateTime()) },
          { name: "after", value: request.after, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: contractPageSchema },
        errorFactory: Contracts.GetApiContractsV1Error,
      },
      options,
    );
  }

  /**
   * Get a contract
   *
   * @remarks
   * Fetches a single contract by its SaaS Manager ID or by your own external ID.
   *
   * **Required scope:** `Contracts.Read` (Read-only access to contracts)
   *
   * @returns OK
   *
   * @throws {@link Contracts.GetApiContractsV1ByIdError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getApiContractsV1ById(
    request: Contracts.GetApiContractsV1ByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Contract, Contracts.GetApiContractsV1ByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultSaaSManagerApplicationsApi("/api/contracts/v1/{id}"),
        auth: anyAuth(
          this.#auth.oauth2AuthorizationCode,
          this.#auth.oauth2ClientCredentials.forScopes("Contracts.Read"),
        ),
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: contractSchema },
        errorFactory: Contracts.GetApiContractsV1ByIdError,
      },
      options,
    );
  }

  /**
   * Create or update a contract
   *
   * @remarks
   * Creates a contract, or updates an existing one matched by its `id` or your own `externalId`.
   * Either all line items carry an `externalId` or none do. Set the business owner with
   * `businessOwnerEmail`.
   *
   * **Required scope:** `Contracts.Write` (Write access to contracts)
   *
   * @returns OK
   *
   * @throws {@link Contracts.PutApiContractsV1Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putApiContractsV1(
    request: Contracts.PutApiContractsV1Request,
    options?: RequestOptions,
  ): ApiPromise<Contract, Contracts.PutApiContractsV1Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultSaaSManagerApplicationsApi("/api/contracts/v1"),
        auth: anyAuth(
          this.#auth.oauth2AuthorizationCode,
          this.#auth.oauth2ClientCredentials.forScopes("Contracts.Write"),
        ),
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: contractSchema },
      },
      {
        success: { kind: "json", schema: contractSchema },
        errorFactory: Contracts.PutApiContractsV1Error,
      },
      options,
    );
  }
}

export namespace Contracts {
  export type DeleteApiContractsV1ByIdRequest = {
    /** The contract's SaaS Manager ID, or the external ID you assigned when importing it. */
    id: string;
  };

  export class DeleteApiContractsV1ByIdError extends ApiError {
    declare readonly payload:
      | Declared<"errorSaaSManagerApplicationsApi", ErrorSaaSManagerApplicationsApi>
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteApiContractsV1ByIdError> = [
      {
        on: 404,
        kind: "errorSaaSManagerApplicationsApi",
        decode: { kind: "json", schema: errorSaaSManagerApplicationsApiSchema },
      },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type GetApiContractsV1Request = {
    /**
     * A SCIM-style filter expression restricting the items returned. See the Filtering section of
     * the introduction for the operators and syntax; the filterable fields are listed per resource.
     *
     * **Filterable fields**
     *
     * - **string:** `createdBy.email`, `createdBy.name`, `createdBy.userId`,
     *   `documents[description]`, `documents[id]`, `documents[linkUrl]`, `externalId`, `id`,
     *   `lastModifiedBy.email`, `lastModifiedBy.name`, `lastModifiedBy.userId`,
     *   `lineItems[currency]`, `lineItems[description]`, `lineItems[externalId]`, `lineItems[id]`,
     *   `lineItems[notes]`, `notes`, `paymentMethod`, `type`, `vendorName`
     * - **number:** `lineItems[amount]`, `lineItems[unitCount]`, `terminationNoticeDays`
     * - **date:** `agreementDate`, `createdDtm`, `lastModifiedDtm`, `lineItems[endDate]`,
     *   `lineItems[startDate]`, `renewalDate`, `startDate`
     * - **boolean:** `deleted`, `isAutomaticRenewal`
     *
     *
     * **Filter examples**
     *
     * - `vendorName eq "Agilebits Inc"` — Contracts whose vendor is "Agilebits Inc"
     * - `vendorName sw "Micros"` — Contracts with vendors starting with "Micros", e.g. "Microsoft"
     * - `lineItems[unitCount gt 100]` — Contracts with a line item of more than 100 units
     * - `isAutomaticRenewal eq true` — Contracts that automatically renew
     * - `agreementDate ge "2021-06-01"` — Contracts with agreement dates on or after 1 Jun 2021
     */
    filter?: string;
    /** Free-text search across the resource's displayable fields. */
    q?: string;
    /** Only return items modified at or after this ISO-8601 timestamp. */
    since?: Date;
    /** Only return items modified at or before this ISO-8601 timestamp. */
    until?: Date;
    /**
     * Opaque pagination cursor supplied by SaaS Manager via the `link` response header and the
     * `next` field.
     */
    after?: string;
    /** Maximum number of items to return per page (default 100, maximum 1000). @default 100 */
    limit?: number;
  };

  export const getApiContractsV1RequestSchema: Schema<GetApiContractsV1Request> = s.lazySchema(() =>
    s.object<GetApiContractsV1Request>({
      filter: s.optional(s.string()),
      q: s.optional(s.string()),
      since: s.optional(s.dateTime()),
      until: s.optional(s.dateTime()),
      after: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(1000)), 100),
    }),
  );

  export class GetApiContractsV1Error extends ApiError {
    declare readonly payload:
      | Declared<"errorSaaSManagerApplicationsApi", ErrorSaaSManagerApplicationsApi>
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetApiContractsV1Error> = [
      {
        on: 400,
        kind: "errorSaaSManagerApplicationsApi",
        decode: { kind: "json", schema: errorSaaSManagerApplicationsApiSchema },
      },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type GetApiContractsV1ByIdRequest = {
    /** The contract's SaaS Manager ID, or the external ID you assigned when importing it. */
    id: string;
  };

  export class GetApiContractsV1ByIdError extends ApiError {
    declare readonly payload:
      | Declared<"errorSaaSManagerApplicationsApi", ErrorSaaSManagerApplicationsApi>
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetApiContractsV1ByIdError> = [
      {
        on: 404,
        kind: "errorSaaSManagerApplicationsApi",
        decode: { kind: "json", schema: errorSaaSManagerApplicationsApiSchema },
      },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type PutApiContractsV1Request = {
    body: Contract;
  };

  export class PutApiContractsV1Error extends ApiError {
    declare readonly payload:
      | Declared<"errorSaaSManagerApplicationsApi", ErrorSaaSManagerApplicationsApi>
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutApiContractsV1Error> = [
      {
        on: 400,
        kind: "errorSaaSManagerApplicationsApi",
        decode: { kind: "json", schema: errorSaaSManagerApplicationsApiSchema },
      },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }
}
