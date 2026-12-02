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
  errorSaaSManagerApplicationsApiSchema,
  type ErrorSaaSManagerApplicationsApi,
} from "../models/error-saa-smanager-applications-api.js";
import { personAppPageSchema, type PersonAppPage } from "../models/person-app-page.js";
import { personPageSchema, type PersonPage } from "../models/person-page.js";
import { personPatchSchema, type PersonPatch } from "../models/person-patch.js";
import { personPutSchema, type PersonPut } from "../models/person-put.js";
import { personSchema, type Person } from "../models/person.js";
import type { Servers } from "../servers.js";

/**
 * List, search and manage the people in your organization.
 */
export class People {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List people
   *
   * @remarks
   * Returns a paginated list of the people in your organization. Use `filter` and `q` to narrow the
   * results, and follow the `next` link (also provided in the `link` response header) to page
   * through large result sets.
   *
   * **Required scope:** `People.Read` (Read-only access to people and teams)
   *
   * @returns OK
   *
   * @throws {@link People.GetApiPeopleV1Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getApiPeopleV1(
    request: People.GetApiPeopleV1Request = {},
    options?: RequestOptions,
  ): ApiPromise<PersonPage, People.GetApiPeopleV1Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultSaaSManagerApplicationsApi("/api/people/v1"),
        auth: anyAuth(
          this.#auth.oauth2AuthorizationCode,
          this.#auth.oauth2ClientCredentials.forScopes("People.Read"),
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
        success: { kind: "json", schema: personPageSchema },
        errorFactory: People.GetApiPeopleV1Error,
      },
      options,
    );
  }

  /**
   * Get a person
   *
   * @remarks
   * Fetches a single person by their SaaS Manager ID (a UUID) or by email address. If an email
   * address matches more than one person a 409 Conflict is returned.
   *
   * **Required scope:** `People.Read` (Read-only access to people and teams)
   *
   * @returns OK
   *
   * @throws {@link People.GetApiPeopleV1ByIdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getApiPeopleV1ById(
    request: People.GetApiPeopleV1ByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Person, People.GetApiPeopleV1ByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultSaaSManagerApplicationsApi("/api/people/v1/{id}"),
        auth: anyAuth(
          this.#auth.oauth2AuthorizationCode,
          this.#auth.oauth2ClientCredentials.forScopes("People.Read"),
        ),
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: personSchema },
        errorFactory: People.GetApiPeopleV1ByIdError,
      },
      options,
    );
  }

  /**
   * List a person's applications
   *
   * @remarks
   * Returns a paginated list of the applications a person has an account on, identified by their
   * SaaS Manager ID or email address. If an email address matches more than one person a 409
   * Conflict is returned.
   *
   * **Required scope:** `People.Read` (Read-only access to people and teams)
   *
   * @returns OK
   *
   * @throws {@link People.GetApiPeopleV1ByIdAppsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getApiPeopleV1ByIdApps(
    request: People.GetApiPeopleV1ByIdAppsRequest,
    options?: RequestOptions,
  ): ApiPromise<PersonAppPage, People.GetApiPeopleV1ByIdAppsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultSaaSManagerApplicationsApi("/api/people/v1/{id}/apps"),
        auth: anyAuth(
          this.#auth.oauth2AuthorizationCode,
          this.#auth.oauth2ClientCredentials.forScopes("People.Read"),
        ),
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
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
        success: { kind: "json", schema: personAppPageSchema },
        errorFactory: People.GetApiPeopleV1ByIdAppsError,
      },
      options,
    );
  }

  /**
   * Update selected details of a person
   *
   * @remarks
   * Partially updates a person: only the fields present in the request body are changed. Omitting a
   * field leaves it untouched, whereas sending an explicit `null` clears it. At least one field
   * must be supplied.
   *
   * **Required scope:** `People.Write` (Write access to people and teams)
   *
   * @returns OK
   *
   * @throws {@link People.PatchApiPeopleV1ByIdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  patchApiPeopleV1ById(
    request: People.PatchApiPeopleV1ByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Person, People.PatchApiPeopleV1ByIdError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.defaultSaaSManagerApplicationsApi("/api/people/v1/{id}"),
        auth: anyAuth(
          this.#auth.oauth2AuthorizationCode,
          this.#auth.oauth2ClientCredentials.forScopes("People.Write"),
        ),
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => personPatchSchema)) },
      },
      {
        success: { kind: "json", schema: personSchema },
        errorFactory: People.PatchApiPeopleV1ByIdError,
      },
      options,
    );
  }

  /**
   * Create or replace a person
   *
   * @remarks
   * Creates a new person, or fully replaces an existing one when an ID is supplied (in the route or
   * in the body). When creating, the email address must not already be in use. Set the line manager
   * with lineManagerId or lineManagerEmail. Team membership is replaced wholesale: supply either
   * teams (by ID or name) or teamIds (not both) — omitting both removes the person's
   * manually-assigned teams.
   *
   * **Required scope:** `People.Write` (Write access to people and teams)
   *
   * @returns OK
   *
   * @throws {@link People.PutApiPeopleV1ByIdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putApiPeopleV1ById(
    request: People.PutApiPeopleV1ByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Person, People.PutApiPeopleV1ByIdError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultSaaSManagerApplicationsApi("/api/people/v1/{id}"),
        auth: anyAuth(
          this.#auth.oauth2AuthorizationCode,
          this.#auth.oauth2ClientCredentials.forScopes("People.Write"),
        ),
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => personPutSchema)) },
      },
      {
        success: { kind: "json", schema: personSchema },
        errorFactory: People.PutApiPeopleV1ByIdError,
      },
      options,
    );
  }
}

export namespace People {
  export type GetApiPeopleV1Request = {
    /**
     * A SCIM-style filter expression restricting the items returned. See the Filtering section of
     * the introduction for the operators and syntax; the filterable fields are listed per resource.
     *
     * **Filterable fields**
     *
     * - **string:** `aliases`, `costCenter`, `costCenterId`, `createdBy.email`, `createdBy.name`,
     *   `createdBy.userId`, `email`, `employeeId`, `firstName`, `id`, `jobTitle`,
     *   `lastModifiedBy.email`, `lastModifiedBy.name`, `lastModifiedBy.userId`, `lastName`,
     *   `location`, `locationCountryCode`, `locationId`, `locationTimezone`, `loginName`,
     *   `organizationalUnit`, `personType`, `personalAddress.city`, `personalAddress.countryCode`,
     *   `personalAddress.stateOrProvince`, `personalAddress.streetAddress1`,
     *   `personalAddress.streetAddress2`, `personalAddress.zipOrPostalCode`, `phoneNumber`,
     *   `status`, `teams[id]`, `teams[name]`, `timezone`
     * - **date:** `createdDtm`, `lastModifiedDtm`, `leavingDate`, `startDate`
     * - **custom fields:** `customFields.<name>`
     *
     * **Filter examples**
     *
     * - `email eq "john.doe@example.com"` — The person with this email address
     * - `firstName sw "Jan"` — People whose first name starts with "Jan"
     * - `teams[name eq "Developers"]` — People in the Developers team
     * - `not (leavingDate pr)` — People with no leaving date
     * - `status eq "Active" and lastModifiedDtm ge "2024-01-01"` — Active people modified on or
     *   after 1 Jan 2024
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

  export const getApiPeopleV1RequestSchema: Schema<GetApiPeopleV1Request> = s.lazySchema(() =>
    s.object<GetApiPeopleV1Request>({
      filter: s.optional(s.string()),
      q: s.optional(s.string()),
      since: s.optional(s.dateTime()),
      until: s.optional(s.dateTime()),
      after: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(1000)), 100),
    }),
  );

  export class GetApiPeopleV1Error extends ApiError {
    declare readonly payload:
      | Declared<"errorSaaSManagerApplicationsApi", ErrorSaaSManagerApplicationsApi>
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetApiPeopleV1Error> = [
      {
        on: 400,
        kind: "errorSaaSManagerApplicationsApi",
        decode: { kind: "json", schema: errorSaaSManagerApplicationsApiSchema },
      },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type GetApiPeopleV1ByIdRequest = {
    /** The person's SaaS Manager ID (UUID) or an email address. */
    id: string;
  };

  export class GetApiPeopleV1ByIdError extends ApiError {
    declare readonly payload:
      | Declared<"errorSaaSManagerApplicationsApi", ErrorSaaSManagerApplicationsApi>
      | Declared<"errorSaaSManagerApplicationsApi2", ErrorSaaSManagerApplicationsApi>
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetApiPeopleV1ByIdError> = [
      {
        on: 404,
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

  export type GetApiPeopleV1ByIdAppsRequest = {
    /** The person's SaaS Manager ID (UUID) or an email address. */
    id: string;
    /**
     * A SCIM-style filter expression restricting the items returned. See the Filtering section of
     * the introduction for the operators and syntax; the filterable fields are listed per resource.
     *
     * **Filterable fields**
     *
     * - **string:** `appUser.email`, `appUser.id`, `appUser.name`, `appUser.status`, `app[status]`,
     *   `id`, `name`, `status`
     * - **date:** `appUser.lastLoginDtm`, `appUser.lastModifiedDtm`
     * - **boolean:** `appUser.deleted`
     *
     *
     * **Filter examples**
     *
     * - `name sw "Sales"` — Applications whose name starts with "Sales"
     * - `appUser.status eq "Active"` — Applications where the person's account is active
     * - `appUser.lastLoginDtm ge "2024-01-01"` — Applications the person logged in to on or after 1
     *   Jan 2024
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

  export const getApiPeopleV1ByIdAppsRequestSchema: Schema<GetApiPeopleV1ByIdAppsRequest> = s.lazySchema(() =>
    s.object<GetApiPeopleV1ByIdAppsRequest>({
      id: s.string(),
      filter: s.optional(s.string()),
      q: s.optional(s.string()),
      since: s.optional(s.dateTime()),
      until: s.optional(s.dateTime()),
      after: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(1000)), 100),
    }),
  );

  export class GetApiPeopleV1ByIdAppsError extends ApiError {
    declare readonly payload:
      | Declared<"errorSaaSManagerApplicationsApi", ErrorSaaSManagerApplicationsApi>
      | Declared<"errorSaaSManagerApplicationsApi2", ErrorSaaSManagerApplicationsApi>
      | Declared<"errorSaaSManagerApplicationsApi3", ErrorSaaSManagerApplicationsApi>
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetApiPeopleV1ByIdAppsError> = [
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

  export type PatchApiPeopleV1ByIdRequest = {
    /** The person's SaaS Manager ID (UUID) or an email address. */
    id: string;
    body?: PersonPatch;
  };

  export class PatchApiPeopleV1ByIdError extends ApiError {
    declare readonly payload:
      | Declared<"errorSaaSManagerApplicationsApi", ErrorSaaSManagerApplicationsApi>
      | Declared<"errorSaaSManagerApplicationsApi2", ErrorSaaSManagerApplicationsApi>
      | Declared<"errorSaaSManagerApplicationsApi3", ErrorSaaSManagerApplicationsApi>
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PatchApiPeopleV1ByIdError> = [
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

  export type PutApiPeopleV1ByIdRequest = {
    /** Optional SaaS Manager person ID (UUID) to replace. If omitted a new person is created. */
    id: string;
    body?: PersonPut;
  };

  export class PutApiPeopleV1ByIdError extends ApiError {
    declare readonly payload:
      | Declared<"errorSaaSManagerApplicationsApi", ErrorSaaSManagerApplicationsApi>
      | Declared<"errorSaaSManagerApplicationsApi2", ErrorSaaSManagerApplicationsApi>
      | Declared<"errorSaaSManagerApplicationsApi3", ErrorSaaSManagerApplicationsApi>
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutApiPeopleV1ByIdError> = [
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
