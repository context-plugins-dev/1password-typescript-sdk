import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { anyAuth, noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  errorSaaSManagerApplicationsApiSchema,
  type ErrorSaaSManagerApplicationsApi,
} from "../models/error-saa-smanager-applications-api.js";
import { scimPatchSchema, type ScimPatch } from "../models/scim-patch.js";
import {
  scimResourceTypeScimListResponseSchema,
  type ScimResourceTypeScimListResponse,
} from "../models/scim-resource-type-scim-list-response.js";
import { scimResourceTypeSchema, type ScimResourceType } from "../models/scim-resource-type.js";
import {
  scimUserScimListResponseSchema,
  type ScimUserScimListResponse,
} from "../models/scim-user-scim-list-response.js";
import { scimUserSchema, type ScimUser } from "../models/scim-user.js";
import type { Servers } from "../servers.js";

/**
 * Provision and manage users via the SCIM 2.0 protocol (RFC 7644). These endpoints follow the SCIM
 * standard rather than the conventions used by the rest of the SaaS Manager API: they use
 * `startIndex`/`count` paging, return a SCIM `ListResponse` envelope, identify schemas with `urn:`
 * URIs, and exchange `application/scim+json`. The `ResourceTypes` endpoints support SCIM discovery
 * (RFC 7643).
 */
export class Scim {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete a user
   *
   * @remarks
   * Removes a user's SaaS Manager access, following the SCIM 2.0 protocol (RFC 7644). Returns 204
   * No Content on success. System-managed and EPM-managed users cannot be deleted (400).
   *
   * **Required scope:** `Users.Write` (Write access to users with access to SaaS Manager)
   *
   * @returns No Content
   *
   * @throws {@link Scim.DeleteApiScimV2UsersByUserIdError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteApiScimV2UsersByUserId(
    request: Scim.DeleteApiScimV2UsersByUserIdRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Scim.DeleteApiScimV2UsersByUserIdError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultSaaSManagerApplicationsApi("/api/scim/v2/Users/{userId}"),
        auth: anyAuth(
          this.#auth.oauth2AuthorizationCode,
          this.#auth.oauth2ClientCredentials.forScopes("Users.Write"),
        ),
        pathParams: [{ name: "userId", value: request.userId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Scim.DeleteApiScimV2UsersByUserIdError,
      },
      options,
    );
  }

  /**
   * List resource types
   *
   * @remarks
   * Returns the SCIM 2.0 resource types this provider exposes (RFC 7643), in a SCIM `ListResponse`
   * envelope. SCIM clients read this during discovery. Per the SCIM standard, supplying a `filter`
   * is not permitted.
   *
   * @returns OK
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getApiScimV2ResourceTypes(
    request: Scim.GetApiScimV2ResourceTypesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ScimResourceTypeScimListResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultSaaSManagerApplicationsApi("/api/scim/v2/ResourceTypes"),
        auth: noneAuth,
        pathParams: [],
        query: [{ name: "filter", value: request.filter, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: scimResourceTypeScimListResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get the User resource type
   *
   * @remarks
   * Returns the SCIM 2.0 "User" resource type definition (RFC 7643).
   *
   * @returns OK
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getApiScimV2ResourceTypesUser(options?: RequestOptions): ApiPromise<ScimResourceType, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultSaaSManagerApplicationsApi("/api/scim/v2/ResourceTypes/User"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: scimResourceTypeSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * List users
   *
   * @remarks
   * Lists users with SaaS Manager access, following the SCIM 2.0 protocol (RFC 7644). Results are
   * returned in a SCIM `ListResponse` envelope (`totalResults`, `itemsPerPage`, `startIndex`,
   * `Resources`).
   *
   * Paging is SCIM-style — 1-based `startIndex` plus `count` (default and maximum 100) — not the
   * cursor paging used elsewhere in the SaaS Manager API. An optional SCIM `filter` expression
   * (e.g. `userName eq "john.doe@example.com"`) narrows the results.
   *
   * @returns OK
   *
   * @throws {@link Scim.GetApiScimV2UsersError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getApiScimV2Users(
    request: Scim.GetApiScimV2UsersRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ScimUserScimListResponse, Scim.GetApiScimV2UsersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultSaaSManagerApplicationsApi("/api/scim/v2/Users"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "startIndex", value: request.startIndex, schema: s.defaulted(s.int(), 0) },
          { name: "count", value: request.count, schema: s.optional(s.int()) },
          { name: "filter", value: request.filter, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: scimUserScimListResponseSchema },
        errorFactory: Scim.GetApiScimV2UsersError,
      },
      options,
    );
  }

  /**
   * Get a user
   *
   * @remarks
   * Fetches a single user by SCIM resource ID, following the SCIM 2.0 protocol (RFC 7644).
   *
   * @returns OK
   *
   * @throws {@link Scim.GetApiScimV2UsersByUserIdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getApiScimV2UsersByUserId(
    request: Scim.GetApiScimV2UsersByUserIdRequest,
    options?: RequestOptions,
  ): ApiPromise<ScimUser, Scim.GetApiScimV2UsersByUserIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultSaaSManagerApplicationsApi("/api/scim/v2/Users/{userId}"),
        auth: noneAuth,
        pathParams: [{ name: "userId", value: request.userId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: scimUserSchema },
        errorFactory: Scim.GetApiScimV2UsersByUserIdError,
      },
      options,
    );
  }

  /**
   * Update a user
   *
   * @remarks
   * Applies a SCIM PATCH operation set to a user, following the SCIM 2.0 protocol (RFC 7644). The
   * request body must use the SCIM PatchOp schema (`urn:ietf:params:scim:api:messages:2.0:PatchOp`)
   * and supply one or more `add`/`replace`/ `remove` operations, each with a `path`. `userName` is
   * immutable. EPM-managed and system-managed users cannot be modified (403).
   *
   * **Required scope:** `Users.Write` (Write access to users with access to SaaS Manager)
   *
   * @returns OK
   *
   * @throws {@link Scim.PatchApiScimV2UsersByUserIdError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  patchApiScimV2UsersByUserId(
    request: Scim.PatchApiScimV2UsersByUserIdRequest,
    options?: RequestOptions,
  ): ApiPromise<ScimUser, Scim.PatchApiScimV2UsersByUserIdError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.defaultSaaSManagerApplicationsApi("/api/scim/v2/Users/{userId}"),
        auth: anyAuth(
          this.#auth.oauth2AuthorizationCode,
          this.#auth.oauth2ClientCredentials.forScopes("Users.Write"),
        ),
        pathParams: [{ name: "userId", value: request.userId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: scimPatchSchema },
      },
      {
        success: { kind: "json", schema: scimUserSchema },
        errorFactory: Scim.PatchApiScimV2UsersByUserIdError,
      },
      options,
    );
  }

  /**
   * Create a user
   *
   * @remarks
   * Creates a user, following the SCIM 2.0 protocol (RFC 7644). `userName` is required and must
   * belong to a domain verified for your organization; it must not already be in use (a duplicate
   * returns 409). Server-controlled fields (`id`, `meta`) are ignored on the request and set by the
   * service. Returns 201 with the created user and a `Location` header.
   *
   * **Required scope:** `Users.Write` (Write access to users with access to SaaS Manager)
   *
   * @returns Created
   *
   * @throws {@link Scim.PostApiScimV2UsersError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  postApiScimV2Users(
    request: Scim.PostApiScimV2UsersRequest,
    options?: RequestOptions,
  ): ApiPromise<ScimUser, Scim.PostApiScimV2UsersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultSaaSManagerApplicationsApi("/api/scim/v2/Users"),
        auth: anyAuth(
          this.#auth.oauth2AuthorizationCode,
          this.#auth.oauth2ClientCredentials.forScopes("Users.Write"),
        ),
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: scimUserSchema },
      },
      {
        success: { kind: "json", schema: scimUserSchema },
        errorFactory: Scim.PostApiScimV2UsersError,
      },
      options,
    );
  }

  /**
   * Replace a user
   *
   * @remarks
   * Replaces a user's attributes, following the SCIM 2.0 protocol (RFC 7644). Server-controlled
   * fields (`id`, `meta`) are ignored on the request. EPM-managed and system-managed users, and
   * users shared across multiple organizations, cannot be modified (403).
   *
   * **Required scope:** `Users.Write` (Write access to users with access to SaaS Manager)
   *
   * @returns OK
   *
   * @throws {@link Scim.PutApiScimV2UsersByUserIdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putApiScimV2UsersByUserId(
    request: Scim.PutApiScimV2UsersByUserIdRequest,
    options?: RequestOptions,
  ): ApiPromise<ScimUser, Scim.PutApiScimV2UsersByUserIdError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultSaaSManagerApplicationsApi("/api/scim/v2/Users/{userId}"),
        auth: anyAuth(
          this.#auth.oauth2AuthorizationCode,
          this.#auth.oauth2ClientCredentials.forScopes("Users.Write"),
        ),
        pathParams: [{ name: "userId", value: request.userId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: scimUserSchema },
      },
      {
        success: { kind: "json", schema: scimUserSchema },
        errorFactory: Scim.PutApiScimV2UsersByUserIdError,
      },
      options,
    );
  }
}

export namespace Scim {
  export type DeleteApiScimV2UsersByUserIdRequest = {
    /** The user's SCIM resource ID. */
    userId: string;
  };

  export class DeleteApiScimV2UsersByUserIdError extends ApiError {
    declare readonly payload:
      | Declared<"errorSaaSManagerApplicationsApi", ErrorSaaSManagerApplicationsApi>
      | Declared<"errorSaaSManagerApplicationsApi2", ErrorSaaSManagerApplicationsApi>
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteApiScimV2UsersByUserIdError> = [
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

  export type GetApiScimV2ResourceTypesRequest = {
    filter?: string;
  };

  export type GetApiScimV2UsersRequest = {
    /** The 1-based index of the first result to return. @default 0 */
    startIndex?: number;
    /** The maximum number of results per page (default and maximum 100). */
    count?: number;
    /**
     * An optional SCIM filter expression ([RFC 7644
     * §3.4.2.2](https://tools.ietf.org/html/rfc7644#section-3.4.2.2)). Examples: `userName eq
     * "john.doe@example.com"` (a specific user); `active eq true` (enabled users); `userName sw
     * "john"` (user names starting with "john"); `name.familyName eq "Smith"`.
     */
    filter?: string;
  };

  export class GetApiScimV2UsersError extends ApiError {
    declare readonly payload:
      | Declared<"errorSaaSManagerApplicationsApi", ErrorSaaSManagerApplicationsApi>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetApiScimV2UsersError> = [
      {
        on: 400,
        kind: "errorSaaSManagerApplicationsApi",
        decode: { kind: "json", schema: errorSaaSManagerApplicationsApiSchema },
      },
    ];
  }

  export type GetApiScimV2UsersByUserIdRequest = {
    /** The user's SCIM resource ID. */
    userId: string;
  };

  export class GetApiScimV2UsersByUserIdError extends ApiError {
    declare readonly payload:
      | Declared<"errorSaaSManagerApplicationsApi", ErrorSaaSManagerApplicationsApi>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetApiScimV2UsersByUserIdError> = [
      {
        on: 404,
        kind: "errorSaaSManagerApplicationsApi",
        decode: { kind: "json", schema: errorSaaSManagerApplicationsApiSchema },
      },
    ];
  }

  export type PatchApiScimV2UsersByUserIdRequest = {
    /** The user's SCIM resource ID. */
    userId: string;
    body: ScimPatch;
  };

  export class PatchApiScimV2UsersByUserIdError extends ApiError {
    declare readonly payload:
      | Declared<"errorSaaSManagerApplicationsApi", ErrorSaaSManagerApplicationsApi>
      | Declared<"errorSaaSManagerApplicationsApi2", ErrorSaaSManagerApplicationsApi>
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PatchApiScimV2UsersByUserIdError> = [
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

  export type PostApiScimV2UsersRequest = {
    body: ScimUser;
  };

  export class PostApiScimV2UsersError extends ApiError {
    declare readonly payload:
      | Declared<"errorSaaSManagerApplicationsApi", ErrorSaaSManagerApplicationsApi>
      | Declared<"errorSaaSManagerApplicationsApi2", ErrorSaaSManagerApplicationsApi>
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostApiScimV2UsersError> = [
      {
        on: 400,
        kind: "errorSaaSManagerApplicationsApi",
        decode: { kind: "json", schema: errorSaaSManagerApplicationsApiSchema },
      },
      {
        on: 409,
        kind: "errorSaaSManagerApplicationsApi2",
        decode: { kind: "json", schema: errorSaaSManagerApplicationsApiSchema },
      },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type PutApiScimV2UsersByUserIdRequest = {
    /** The user's SCIM resource ID. */
    userId: string;
    body: ScimUser;
  };

  export class PutApiScimV2UsersByUserIdError extends ApiError {
    declare readonly payload:
      | Declared<"errorSaaSManagerApplicationsApi", ErrorSaaSManagerApplicationsApi>
      | Declared<"errorSaaSManagerApplicationsApi2", ErrorSaaSManagerApplicationsApi>
      | Declared<"errorSaaSManagerApplicationsApi3", ErrorSaaSManagerApplicationsApi>
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutApiScimV2UsersByUserIdError> = [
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
      {
        on: 409,
        kind: "errorSaaSManagerApplicationsApi3",
        decode: { kind: "json", schema: errorSaaSManagerApplicationsApiSchema },
      },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }
}
