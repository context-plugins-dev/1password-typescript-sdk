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
import {
  deviceCustomFieldPageSchema,
  type DeviceCustomFieldPage,
} from "../models/device-custom-field-page.js";
import { devicePageSchema, type DevicePage } from "../models/device-page.js";
import { devicePatchSchema, type DevicePatch } from "../models/device-patch.js";
import { deviceSchema, type Device } from "../models/device.js";
import {
  errorSaaSManagerApplicationsApiSchema,
  type ErrorSaaSManagerApplicationsApi,
} from "../models/error-saa-smanager-applications-api.js";
import type { Servers } from "../servers.js";

/**
 * List and manage devices. The endpoints live under `/api/assets`.
 */
export class Devices {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete a device
   *
   * @remarks
   * Deletes the device with the given SaaS Manager ID.
   *
   * **Required scope:** `Assets.Write` (Write access to devices)
   *
   * @returns OK
   *
   * @throws {@link Devices.DeleteApiAssetsV1ByIdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteApiAssetsV1ById(
    request: Devices.DeleteApiAssetsV1ByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Devices.DeleteApiAssetsV1ByIdError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultSaaSManagerApplicationsApi("/api/assets/v1/{id}"),
        auth: anyAuth(
          this.#auth.oauth2AuthorizationCode,
          this.#auth.oauth2ClientCredentials.forScopes("Assets.Write"),
        ),
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Devices.DeleteApiAssetsV1ByIdError,
      },
      options,
    );
  }

  /**
   * List devices
   *
   * @remarks
   * Returns a paginated list of the devices in your organization. Use `filter` and `q` to narrow
   * the results, and follow the `next` link (also provided in the `link` response header) to page
   * through large result sets.
   *
   * **Required scope:** `Assets.Read` (Read-only access to devices)
   *
   * @returns OK
   *
   * @throws {@link Devices.GetApiAssetsV1Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getApiAssetsV1(
    request: Devices.GetApiAssetsV1Request = {},
    options?: RequestOptions,
  ): ApiPromise<DevicePage, Devices.GetApiAssetsV1Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultSaaSManagerApplicationsApi("/api/assets/v1"),
        auth: anyAuth(
          this.#auth.oauth2AuthorizationCode,
          this.#auth.oauth2ClientCredentials.forScopes("Assets.Read"),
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
        success: { kind: "json", schema: devicePageSchema },
        errorFactory: Devices.GetApiAssetsV1Error,
      },
      options,
    );
  }

  /**
   * Get a device
   *
   * @remarks
   * Fetches a single device by its SaaS Manager ID.
   *
   * **Required scope:** `Assets.Read` (Read-only access to devices)
   *
   * @returns OK
   *
   * @throws {@link Devices.GetApiAssetsV1ByIdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getApiAssetsV1ById(
    request: Devices.GetApiAssetsV1ByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Device, Devices.GetApiAssetsV1ByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultSaaSManagerApplicationsApi("/api/assets/v1/{id}"),
        auth: anyAuth(
          this.#auth.oauth2AuthorizationCode,
          this.#auth.oauth2ClientCredentials.forScopes("Assets.Read"),
        ),
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deviceSchema },
        errorFactory: Devices.GetApiAssetsV1ByIdError,
      },
      options,
    );
  }

  /**
   * List device custom fields
   *
   * @remarks
   * Returns the device custom fields defined for your organization. Use the field `lookupKey`
   * values as the keys of the `customFields` object when creating or updating a device.
   *
   * **Required scope:** `Assets.Read` (Read-only access to devices)
   *
   * @returns OK
   *
   * @throws {@link Devices.GetApiAssetsV1CustomfieldsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getApiAssetsV1Customfields(
    request: Devices.GetApiAssetsV1CustomfieldsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DeviceCustomFieldPage, Devices.GetApiAssetsV1CustomfieldsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultSaaSManagerApplicationsApi("/api/assets/v1/customfields"),
        auth: anyAuth(
          this.#auth.oauth2AuthorizationCode,
          this.#auth.oauth2ClientCredentials.forScopes("Assets.Read"),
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
        success: { kind: "json", schema: deviceCustomFieldPageSchema },
        errorFactory: Devices.GetApiAssetsV1CustomfieldsError,
      },
      options,
    );
  }

  /**
   * Update selected details of a device
   *
   * @remarks
   * Partially updates a device: only the fields present in the request body are changed. Omitting a
   * field leaves it untouched, whereas sending an explicit `null` clears it. At least one field
   * must be supplied.
   *
   * **Required scope:** `Assets.Write` (Write access to devices)
   *
   * @returns OK
   *
   * @throws {@link Devices.PatchApiAssetsV1ByIdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  patchApiAssetsV1ById(
    request: Devices.PatchApiAssetsV1ByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Device, Devices.PatchApiAssetsV1ByIdError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.defaultSaaSManagerApplicationsApi("/api/assets/v1/{id}"),
        auth: anyAuth(
          this.#auth.oauth2AuthorizationCode,
          this.#auth.oauth2ClientCredentials.forScopes("Assets.Write"),
        ),
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: devicePatchSchema },
      },
      {
        success: { kind: "json", schema: deviceSchema },
        errorFactory: Devices.PatchApiAssetsV1ByIdError,
      },
      options,
    );
  }

  /**
   * Create or replace a device
   *
   * @remarks
   * Creates a new device, or fully replaces an existing one when an ID is supplied (in the route or
   * in the body). When creating, `hardwareVendor` and `modelName` are required. Assign the device
   * to a person with `assignedToEmail` and to a location with `locationName` (a location is created
   * if needed). `netPrice` is converted to your base currency.
   *
   * **Required scope:** `Assets.Write` (Write access to devices)
   *
   * @returns OK
   *
   * @throws {@link Devices.PutApiAssetsV1ByIdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putApiAssetsV1ById(
    request: Devices.PutApiAssetsV1ByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Device, Devices.PutApiAssetsV1ByIdError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultSaaSManagerApplicationsApi("/api/assets/v1/{id}"),
        auth: anyAuth(
          this.#auth.oauth2AuthorizationCode,
          this.#auth.oauth2ClientCredentials.forScopes("Assets.Write"),
        ),
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: deviceSchema },
      },
      {
        success: { kind: "json", schema: deviceSchema },
        errorFactory: Devices.PutApiAssetsV1ByIdError,
      },
      options,
    );
  }
}

export namespace Devices {
  export type DeleteApiAssetsV1ByIdRequest = {
    /** The device's SaaS Manager ID. */
    id: string;
  };

  export class DeleteApiAssetsV1ByIdError extends ApiError {
    declare readonly payload:
      | Declared<"errorSaaSManagerApplicationsApi", ErrorSaaSManagerApplicationsApi>
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteApiAssetsV1ByIdError> = [
      {
        on: 404,
        kind: "errorSaaSManagerApplicationsApi",
        decode: { kind: "json", schema: errorSaaSManagerApplicationsApiSchema },
      },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type GetApiAssetsV1Request = {
    /**
     * A SCIM-style filter expression restricting the items returned. See the Filtering section of
     * the introduction for the operators and syntax; the filterable fields are listed per resource.
     *
     * **Filterable fields**
     *
     * - **string:** `assetTag`, `assignedTo.email`, `assignedTo.name`, `assignedTo.userId`,
     *   `assignedToEmail`, `createdBy.email`, `createdBy.name`, `createdBy.userId`, `description`,
     *   `deviceName`, `hardwareVendor`, `id`, `lastModifiedBy.email`, `lastModifiedBy.name`,
     *   `lastModifiedBy.userId`, `location.countryCode`, `location.id`, `location.name`,
     *   `locationName`, `modelName`, `netPriceCurrency`, `notes`, `osVersion`, `platform`,
     *   `serialNumber`, `status`, `supplier`
     * - **number:** `netPrice`
     * - **date:** `createdDtm`, `disposalDate`, `enrolledDtm`, `lastModifiedDtm`, `lastSyncDtm`,
     *   `lifespanExpirationDate`, `purchasedDate`, `warrantyExpirationDate`
     * - **boolean:** `deleted`, `isEncrypted`
     * - **custom fields:** `customFields.<name>`
     *
     * **Filter examples**
     *
     * - `hardwareVendor co "Dell"` — Devices whose vendor contains "Dell", e.g. "Dell Inc.", "Dell
     *   Boomi"
     * - `status eq "Deployed"` — Deployed devices
     * - `customFields.memoryGb gt 12` — Devices where the custom field "memoryGb" is greater than
     *   12
     * - `not (lastSyncDtm pr)` — Devices with no last sync date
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

  export const getApiAssetsV1RequestSchema: Schema<GetApiAssetsV1Request> = s.lazySchema(() =>
    s.object<GetApiAssetsV1Request>({
      filter: s.optional(s.string()),
      q: s.optional(s.string()),
      since: s.optional(s.dateTime()),
      until: s.optional(s.dateTime()),
      after: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(1000)), 100),
    }),
  );

  export class GetApiAssetsV1Error extends ApiError {
    declare readonly payload:
      | Declared<"errorSaaSManagerApplicationsApi", ErrorSaaSManagerApplicationsApi>
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetApiAssetsV1Error> = [
      {
        on: 400,
        kind: "errorSaaSManagerApplicationsApi",
        decode: { kind: "json", schema: errorSaaSManagerApplicationsApiSchema },
      },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type GetApiAssetsV1ByIdRequest = {
    /** The device's SaaS Manager ID. */
    id: string;
  };

  export class GetApiAssetsV1ByIdError extends ApiError {
    declare readonly payload:
      | Declared<"errorSaaSManagerApplicationsApi", ErrorSaaSManagerApplicationsApi>
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetApiAssetsV1ByIdError> = [
      {
        on: 404,
        kind: "errorSaaSManagerApplicationsApi",
        decode: { kind: "json", schema: errorSaaSManagerApplicationsApiSchema },
      },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type GetApiAssetsV1CustomfieldsRequest = {
    /**
     * A SCIM-style filter expression restricting the items returned. See the Filtering section of
     * the introduction for the operators and syntax; the filterable fields are listed per resource.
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

  export const getApiAssetsV1CustomfieldsRequestSchema: Schema<GetApiAssetsV1CustomfieldsRequest> =
    s.lazySchema(() =>
      s.object<GetApiAssetsV1CustomfieldsRequest>({
        filter: s.optional(s.string()),
        q: s.optional(s.string()),
        since: s.optional(s.dateTime()),
        until: s.optional(s.dateTime()),
        after: s.optional(s.string()),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(1000)), 100),
      }),
    );

  export class GetApiAssetsV1CustomfieldsError extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error403", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetApiAssetsV1CustomfieldsError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type PatchApiAssetsV1ByIdRequest = {
    /** The device's SaaS Manager ID. */
    id: string;
    body: DevicePatch;
  };

  export class PatchApiAssetsV1ByIdError extends ApiError {
    declare readonly payload:
      | Declared<"errorSaaSManagerApplicationsApi", ErrorSaaSManagerApplicationsApi>
      | Declared<"errorSaaSManagerApplicationsApi2", ErrorSaaSManagerApplicationsApi>
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PatchApiAssetsV1ByIdError> = [
      {
        on: 400,
        kind: "errorSaaSManagerApplicationsApi",
        decode: { kind: "json", schema: errorSaaSManagerApplicationsApiSchema },
      },
      {
        on: 404,
        kind: "errorSaaSManagerApplicationsApi2",
        decode: { kind: "json", schema: errorSaaSManagerApplicationsApiSchema },
      },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type PutApiAssetsV1ByIdRequest = {
    /** Optional SaaS Manager device ID to replace. If omitted a new device is created. */
    id: string;
    body: Device;
  };

  export class PutApiAssetsV1ByIdError extends ApiError {
    declare readonly payload:
      | Declared<"errorSaaSManagerApplicationsApi", ErrorSaaSManagerApplicationsApi>
      | Declared<"errorSaaSManagerApplicationsApi2", ErrorSaaSManagerApplicationsApi>
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutApiAssetsV1ByIdError> = [
      {
        on: 400,
        kind: "errorSaaSManagerApplicationsApi",
        decode: { kind: "json", schema: errorSaaSManagerApplicationsApiSchema },
      },
      {
        on: 404,
        kind: "errorSaaSManagerApplicationsApi2",
        decode: { kind: "json", schema: errorSaaSManagerApplicationsApiSchema },
      },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }
}
