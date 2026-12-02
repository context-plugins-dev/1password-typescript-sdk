import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { anyAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  errorSaaSManagerApplicationsApiSchema,
  type ErrorSaaSManagerApplicationsApi,
} from "../models/error-saa-smanager-applications-api.js";
import { teamListItemSchema, type TeamListItem } from "../models/team-list-item.js";
import { teamTreeSchema, type TeamTree } from "../models/team-tree.js";
import type { Servers } from "../servers.js";

/**
 * List and manage teams and the team hierarchy.
 */
export class Teams {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete a team
   *
   * @remarks
   * Deletes the team with the given ID, along with its descendants, and removes the corresponding
   * memberships from people. Teams that are in use by integrations cannot be deleted.
   *
   * **Required scope:** `People.Write` (Write access to people and teams)
   *
   * @returns OK
   *
   * @throws {@link Teams.DeleteApiPeopleV1TeamsByIdError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteApiPeopleV1TeamsById(
    request: Teams.DeleteApiPeopleV1TeamsByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Teams.DeleteApiPeopleV1TeamsByIdError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultSaaSManagerApplicationsApi("/api/people/v1/teams/{id}"),
        auth: anyAuth(
          this.#auth.oauth2AuthorizationCode,
          this.#auth.oauth2ClientCredentials.forScopes("People.Write"),
        ),
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Teams.DeleteApiPeopleV1TeamsByIdError,
      },
      options,
    );
  }

  /**
   * Get a team
   *
   * @remarks
   * Fetches a single team by ID, including its parent team ID (if any).
   *
   * **Required scope:** `People.Read` (Read-only access to people and teams)
   *
   * @returns OK
   *
   * @throws {@link Teams.GetApiPeopleV1TeamsByIdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getApiPeopleV1TeamsById(
    request: Teams.GetApiPeopleV1TeamsByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<TeamListItem, Teams.GetApiPeopleV1TeamsByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultSaaSManagerApplicationsApi("/api/people/v1/teams/{id}"),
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
        success: { kind: "json", schema: teamListItemSchema },
        errorFactory: Teams.GetApiPeopleV1TeamsByIdError,
      },
      options,
    );
  }

  /**
   * List teams
   *
   * @remarks
   * Returns all teams as a flat list; each entry carries its parent team ID (if any).
   *
   * **Required scope:** `People.Read` (Read-only access to people and teams)
   *
   * @returns OK
   *
   * @throws {@link Teams.GetApiPeopleV1TeamsListError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getApiPeopleV1TeamsList(
    options?: RequestOptions,
  ): ApiPromise<TeamListItem[], Teams.GetApiPeopleV1TeamsListError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultSaaSManagerApplicationsApi("/api/people/v1/teams/list"),
        auth: anyAuth(
          this.#auth.oauth2AuthorizationCode,
          this.#auth.oauth2ClientCredentials.forScopes("People.Read"),
        ),
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => teamListItemSchema)) },
        errorFactory: Teams.GetApiPeopleV1TeamsListError,
      },
      options,
    );
  }

  /**
   * Get the team hierarchy
   *
   * @remarks
   * Returns all teams as a nested tree, starting from the root teams.
   *
   * **Required scope:** `People.Read` (Read-only access to people and teams)
   *
   * @returns OK
   *
   * @throws {@link Teams.GetApiPeopleV1TeamsTreeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getApiPeopleV1TeamsTree(
    options?: RequestOptions,
  ): ApiPromise<TeamTree[], Teams.GetApiPeopleV1TeamsTreeError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultSaaSManagerApplicationsApi("/api/people/v1/teams/tree"),
        auth: anyAuth(
          this.#auth.oauth2AuthorizationCode,
          this.#auth.oauth2ClientCredentials.forScopes("People.Read"),
        ),
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => teamTreeSchema)) },
        errorFactory: Teams.GetApiPeopleV1TeamsTreeError,
      },
      options,
    );
  }

  /**
   * Create or update a team
   *
   * @remarks
   * Creates a new team when no ID is supplied (returns 201 with the created team), or updates an
   * existing team's name and/or parent when an ID is supplied (returns 200). A team cannot be moved
   * beneath one of its own descendants.
   *
   * **Required scope:** `People.Write` (Write access to people and teams)
   *
   * @returns Created
   *
   * @throws {@link Teams.PutApiPeopleV1TeamsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putApiPeopleV1Teams(
    request: Teams.PutApiPeopleV1TeamsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<TeamListItem, Teams.PutApiPeopleV1TeamsError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultSaaSManagerApplicationsApi("/api/people/v1/teams"),
        auth: anyAuth(
          this.#auth.oauth2AuthorizationCode,
          this.#auth.oauth2ClientCredentials.forScopes("People.Write"),
        ),
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => teamListItemSchema)) },
      },
      {
        success: { kind: "json", schema: teamListItemSchema },
        errorFactory: Teams.PutApiPeopleV1TeamsError,
      },
      options,
    );
  }
}

export namespace Teams {
  export type DeleteApiPeopleV1TeamsByIdRequest = {
    /** The team's ID. */
    id: string;
  };

  export class DeleteApiPeopleV1TeamsByIdError extends ApiError {
    declare readonly payload:
      | Declared<"errorSaaSManagerApplicationsApi", ErrorSaaSManagerApplicationsApi>
      | Declared<"errorSaaSManagerApplicationsApi2", ErrorSaaSManagerApplicationsApi>
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteApiPeopleV1TeamsByIdError> = [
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

  export type GetApiPeopleV1TeamsByIdRequest = {
    /** The team's ID. */
    id: string;
  };

  export class GetApiPeopleV1TeamsByIdError extends ApiError {
    declare readonly payload:
      | Declared<"errorSaaSManagerApplicationsApi", ErrorSaaSManagerApplicationsApi>
      | Declared<"errorSaaSManagerApplicationsApi2", ErrorSaaSManagerApplicationsApi>
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetApiPeopleV1TeamsByIdError> = [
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

  export class GetApiPeopleV1TeamsListError extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error403", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetApiPeopleV1TeamsListError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export class GetApiPeopleV1TeamsTreeError extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error403", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetApiPeopleV1TeamsTreeError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type PutApiPeopleV1TeamsRequest = {
    body?: TeamListItem;
  };

  export class PutApiPeopleV1TeamsError extends ApiError {
    declare readonly payload:
      | Declared<"errorSaaSManagerApplicationsApi", ErrorSaaSManagerApplicationsApi>
      | Declared<"errorSaaSManagerApplicationsApi2", ErrorSaaSManagerApplicationsApi>
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutApiPeopleV1TeamsError> = [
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
