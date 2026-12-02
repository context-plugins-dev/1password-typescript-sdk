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
import { appPatchSchema, type AppPatch } from "../models/app-patch.js";
import { appPostSchema, type AppPost } from "../models/app-post.js";
import { appSchema, type App } from "../models/app.js";
import { customerAppFieldPageSchema, type CustomerAppFieldPage } from "../models/customer-app-field-page.js";
import { customerAppPageSchema, type CustomerAppPage } from "../models/customer-app-page.js";
import { customerAppUserPageSchema, type CustomerAppUserPage } from "../models/customer-app-user-page.js";
import {
  errorSaaSManagerApplicationsApiSchema,
  type ErrorSaaSManagerApplicationsApi,
} from "../models/error-saa-smanager-applications-api.js";
import { hierarchicalTagSchema, type HierarchicalTag } from "../models/hierarchical-tag.js";
import type { Servers } from "../servers.js";

/**
 * List, search and manage applications, and list the accounts (users) on an application.
 */
export class Applications {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List applications
   *
   * @remarks
   * Returns a paginated list of the applications in your organization. Use `filter` and `q` to
   * narrow the results, and follow the `next` link (also provided in the `link` response header) to
   * page through large result sets.
   *
   * **Required scope:** `Apps.Read` (Read-only access to applications)
   *
   * @returns OK
   *
   * @throws {@link Applications.GetApiAppsV1Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getApiAppsV1(
    request: Applications.GetApiAppsV1Request = {},
    options?: RequestOptions,
  ): ApiPromise<CustomerAppPage, Applications.GetApiAppsV1Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultSaaSManagerApplicationsApi("/api/apps/v1"),
        auth: anyAuth(
          this.#auth.oauth2AuthorizationCode,
          this.#auth.oauth2ClientCredentials.forScopes("Apps.Read"),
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
        success: { kind: "json", schema: customerAppPageSchema },
        errorFactory: Applications.GetApiAppsV1Error,
      },
      options,
    );
  }

  /**
   * Get an application
   *
   * @remarks
   * Fetches a single application (a managed SaaS app in your organization) by its ID.
   *
   * **Required scope:** `Apps.Read` (Read-only access to applications)
   *
   * @returns OK
   *
   * @throws {@link Applications.GetApiAppsV1ByAppIdError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getApiAppsV1ByAppId(
    request: Applications.GetApiAppsV1ByAppIdRequest,
    options?: RequestOptions,
  ): ApiPromise<App, Applications.GetApiAppsV1ByAppIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultSaaSManagerApplicationsApi("/api/apps/v1/{appId}"),
        auth: anyAuth(
          this.#auth.oauth2AuthorizationCode,
          this.#auth.oauth2ClientCredentials.forScopes("Apps.Read"),
        ),
        pathParams: [{ name: "appId", value: request.appId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: appSchema },
        errorFactory: Applications.GetApiAppsV1ByAppIdError,
      },
      options,
    );
  }

  /**
   * List application accounts
   *
   * @remarks
   * Returns a paginated list of the accounts (users) on a given application. Follow the `next` link
   * to page through large result sets.
   *
   * **Required scope:** `Apps.Users.Read` (Read-only access to application accounts)
   *
   * @returns OK
   *
   * @throws {@link Applications.GetApiAppsV1ByAppIdUsersError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getApiAppsV1ByAppIdUsers(
    request: Applications.GetApiAppsV1ByAppIdUsersRequest,
    options?: RequestOptions,
  ): ApiPromise<CustomerAppUserPage, Applications.GetApiAppsV1ByAppIdUsersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultSaaSManagerApplicationsApi("/api/apps/v1/{appId}/users"),
        auth: anyAuth(
          this.#auth.oauth2AuthorizationCode,
          this.#auth.oauth2ClientCredentials.forScopes("Apps.Users.Read"),
        ),
        pathParams: [{ name: "appId", value: request.appId, schema: s.string() }],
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
        success: { kind: "json", schema: customerAppUserPageSchema },
        errorFactory: Applications.GetApiAppsV1ByAppIdUsersError,
      },
      options,
    );
  }

  /**
   * Get application categories
   *
   * @remarks
   * Returns the application category tags as a nested hierarchy.
   *
   * **Required scope:** `Apps.Read` (Read-only access to applications)
   *
   * @returns OK
   *
   * @throws {@link Applications.GetApiAppsV1CategoriesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getApiAppsV1Categories(
    options?: RequestOptions,
  ): ApiPromise<HierarchicalTag, Applications.GetApiAppsV1CategoriesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultSaaSManagerApplicationsApi("/api/apps/v1/categories"),
        auth: anyAuth(
          this.#auth.oauth2AuthorizationCode,
          this.#auth.oauth2ClientCredentials.forScopes("Apps.Read"),
        ),
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: hierarchicalTagSchema },
        errorFactory: Applications.GetApiAppsV1CategoriesError,
      },
      options,
    );
  }

  /**
   * List application custom fields
   *
   * @remarks
   * Returns the application custom fields defined for your organization. Use the field `lookupKey`
   * values as the keys of the `customFields` object when creating or updating an application.
   *
   * **Required scope:** `Apps.Read` (Read-only access to applications)
   *
   * @returns OK
   *
   * @throws {@link Applications.GetApiAppsV1CustomfieldsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getApiAppsV1Customfields(
    request: Applications.GetApiAppsV1CustomfieldsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CustomerAppFieldPage, Applications.GetApiAppsV1CustomfieldsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultSaaSManagerApplicationsApi("/api/apps/v1/customfields"),
        auth: anyAuth(
          this.#auth.oauth2AuthorizationCode,
          this.#auth.oauth2ClientCredentials.forScopes("Apps.Read"),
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
        success: { kind: "json", schema: customerAppFieldPageSchema },
        errorFactory: Applications.GetApiAppsV1CustomfieldsError,
      },
      options,
    );
  }

  /**
   * Update selected details of an application
   *
   * @remarks
   * Partially updates an application: only the fields present in the request body are changed.
   * Omitting a field leaves it untouched, whereas sending an explicit `null` clears it. At least
   * one field must be supplied.
   *
   * **Required scope:** `Apps.Write` (Write access to applications)
   *
   * @returns OK
   *
   * @throws {@link Applications.PatchApiAppsV1ByIdError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  patchApiAppsV1ById(
    request: Applications.PatchApiAppsV1ByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<App, Applications.PatchApiAppsV1ByIdError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.defaultSaaSManagerApplicationsApi("/api/apps/v1/{id}"),
        auth: anyAuth(
          this.#auth.oauth2AuthorizationCode,
          this.#auth.oauth2ClientCredentials.forScopes("Apps.Write"),
        ),
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: appPatchSchema },
      },
      {
        success: { kind: "json", schema: appSchema },
        errorFactory: Applications.PatchApiAppsV1ByIdError,
      },
      options,
    );
  }

  /**
   * Create an application
   *
   * @remarks
   * Adds a managed application to your organization. Identify the underlying app with either
   * `globalAppId` or `globalAppName` (exactly one is required). When supplying a name that does not
   * match an app in the global catalog, supply `vendorName` and a new local vendor is created.
   * Returns 409 if the application already exists.
   *
   * **Required scope:** `Apps.Write` (Write access to applications)
   *
   * @returns Created
   *
   * @throws {@link Applications.PostApiAppsV1Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  postApiAppsV1(
    request: Applications.PostApiAppsV1Request,
    options?: RequestOptions,
  ): ApiPromise<App, Applications.PostApiAppsV1Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultSaaSManagerApplicationsApi("/api/apps/v1"),
        auth: anyAuth(
          this.#auth.oauth2AuthorizationCode,
          this.#auth.oauth2ClientCredentials.forScopes("Apps.Write"),
        ),
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: appPostSchema },
      },
      {
        success: { kind: "json", schema: appSchema },
        errorFactory: Applications.PostApiAppsV1Error,
      },
      options,
    );
  }
}

export namespace Applications {
  export type GetApiAppsV1Request = {
    /**
     * A SCIM-style filter expression restricting the items returned. See the Filtering section of
     * the introduction for the operators and syntax; the filterable fields are listed per resource.
     *
     * **Filterable fields**
     *
     * - **string:** `createdBy.email`, `createdBy.name`, `createdBy.userId`, `description`, `id`,
     *   `instanceName`, `licenses[name]`, `logoUrl`, `mainCategory.id`, `mainCategory.name`,
     *   `name`, `otherCategories[id]`, `otherCategories[name]`, `riskLevel`, `signOnUrl`, `status`,
     *   `vendor.id`, `vendor.name`
     * - **date:** `createdDtm`, `lastModifiedDtm`, `licenses[lastModifiedDtm]`,
     *   `licenses[renewalDate]`, `licenses[startDate]`, `licenses[terminatedDate]`
     * - **boolean:** `deleted`
     * - **custom fields:** `customFields.<name>`
     *
     * **Filter examples**
     *
     * - `name eq "Zoom"` — The application named Zoom
     * - `name sw "Bam"` — Applications whose name starts with "Bam", e.g. BambooHR
     * - `vendor.name eq "Microsoft"` — Applications whose vendor is Microsoft
     * - `licenses[renewalDate ge "2022-01-01"]` — Applications with a license that renews on or
     *   after 1 Jan 2022
     * - `not (licenses[name] pr)` — Applications with no license plans
     * - `lastModifiedDtm ge "2021-06-01"` — Applications modified on or after 1 Jun 2021
     * - `deleted eq true` — Show deleted applications (excluded by default)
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

  export const getApiAppsV1RequestSchema: Schema<GetApiAppsV1Request> = s.lazySchema(() =>
    s.object<GetApiAppsV1Request>({
      filter: s.optional(s.string()),
      q: s.optional(s.string()),
      since: s.optional(s.dateTime()),
      until: s.optional(s.dateTime()),
      after: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(1000)), 100),
    }),
  );

  export class GetApiAppsV1Error extends ApiError {
    declare readonly payload:
      | Declared<"errorSaaSManagerApplicationsApi", ErrorSaaSManagerApplicationsApi>
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetApiAppsV1Error> = [
      {
        on: 400,
        kind: "errorSaaSManagerApplicationsApi",
        decode: { kind: "json", schema: errorSaaSManagerApplicationsApiSchema },
      },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type GetApiAppsV1ByAppIdRequest = {
    /** The application's SaaS Manager ID. */
    appId: string;
  };

  export class GetApiAppsV1ByAppIdError extends ApiError {
    declare readonly payload:
      | Declared<"errorSaaSManagerApplicationsApi", ErrorSaaSManagerApplicationsApi>
      | Declared<"errorSaaSManagerApplicationsApi2", ErrorSaaSManagerApplicationsApi>
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetApiAppsV1ByAppIdError> = [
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

  export type GetApiAppsV1ByAppIdUsersRequest = {
    appId: string;
    /**
     * A SCIM-style filter expression restricting the items returned. See the Filtering section of
     * the introduction for the operators and syntax; the filterable fields are listed per resource.
     *
     * **Filterable fields**
     *
     * - **string:** `email`, `id`, `name`, `status`
     * - **date:** `lastLoginDtm`, `lastModifiedDtm`
     * - **boolean:** `deleted`
     *
     *
     * **Filter examples**
     *
     * - `status eq "Active"` — Accounts that are currently active
     * - `email co "@example.com"` — Accounts with an example.com email address
     * - `lastLoginDtm ge "2024-01-01"` — Accounts that logged in on or after 1 Jan 2024
     * - `not (lastLoginDtm pr)` — Accounts that have never logged in
     * - `deleted eq true` — Show deleted accounts (excluded by default)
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

  export const getApiAppsV1ByAppIdUsersRequestSchema: Schema<GetApiAppsV1ByAppIdUsersRequest> = s.lazySchema(
    () =>
      s.object<GetApiAppsV1ByAppIdUsersRequest>({
        appId: s.string(),
        filter: s.optional(s.string()),
        q: s.optional(s.string()),
        since: s.optional(s.dateTime()),
        until: s.optional(s.dateTime()),
        after: s.optional(s.string()),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(1000)), 100),
      }),
  );

  export class GetApiAppsV1ByAppIdUsersError extends ApiError {
    declare readonly payload:
      | Declared<"errorSaaSManagerApplicationsApi", ErrorSaaSManagerApplicationsApi>
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetApiAppsV1ByAppIdUsersError> = [
      {
        on: 400,
        kind: "errorSaaSManagerApplicationsApi",
        decode: { kind: "json", schema: errorSaaSManagerApplicationsApiSchema },
      },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export class GetApiAppsV1CategoriesError extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error403", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetApiAppsV1CategoriesError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type GetApiAppsV1CustomfieldsRequest = {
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

  export const getApiAppsV1CustomfieldsRequestSchema: Schema<GetApiAppsV1CustomfieldsRequest> = s.lazySchema(
    () =>
      s.object<GetApiAppsV1CustomfieldsRequest>({
        filter: s.optional(s.string()),
        q: s.optional(s.string()),
        since: s.optional(s.dateTime()),
        until: s.optional(s.dateTime()),
        after: s.optional(s.string()),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(1000)), 100),
      }),
  );

  export class GetApiAppsV1CustomfieldsError extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error403", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetApiAppsV1CustomfieldsError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type PatchApiAppsV1ByIdRequest = {
    /** The application's SaaS Manager ID. */
    id: string;
    body: AppPatch;
  };

  export class PatchApiAppsV1ByIdError extends ApiError {
    declare readonly payload:
      | Declared<"errorSaaSManagerApplicationsApi", ErrorSaaSManagerApplicationsApi>
      | Declared<"errorSaaSManagerApplicationsApi2", ErrorSaaSManagerApplicationsApi>
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PatchApiAppsV1ByIdError> = [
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

  export type PostApiAppsV1Request = {
    body: AppPost;
  };

  export class PostApiAppsV1Error extends ApiError {
    declare readonly payload:
      | Declared<"errorSaaSManagerApplicationsApi", ErrorSaaSManagerApplicationsApi>
      | Declared<"errorSaaSManagerApplicationsApi2", ErrorSaaSManagerApplicationsApi>
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostApiAppsV1Error> = [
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
}
