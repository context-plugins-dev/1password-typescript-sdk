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
import { workflowPageSchema, type WorkflowPage } from "../models/workflow-page.js";
import { workflowRunPageSchema, type WorkflowRunPage } from "../models/workflow-run-page.js";
import type { Servers } from "../servers.js";

/**
 * List workflows (with their triggers and steps), list their runs, and fire signals on steps that
 * are waiting for input.
 */
export class Workflows {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List workflows
   *
   * @remarks
   * Returns a paginated list of the published workflows in your organization, including each
   * workflow's trigger and steps. Use `filter` and `q` to narrow the results, and follow the `next`
   * link (also provided in the `link` response header) to page through large result sets.
   *
   * **Required scope:** `Workflows.Read` (Read-only access to workflow definitions)
   *
   * @returns OK
   *
   * @throws {@link Workflows.GetApiWorkflowsV1Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getApiWorkflowsV1(
    request: Workflows.GetApiWorkflowsV1Request = {},
    options?: RequestOptions,
  ): ApiPromise<WorkflowPage, Workflows.GetApiWorkflowsV1Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultSaaSManagerApplicationsApi("/api/workflows/v1"),
        auth: anyAuth(
          this.#auth.oauth2AuthorizationCode,
          this.#auth.oauth2ClientCredentials.forScopes("Workflows.Read"),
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
        success: { kind: "json", schema: workflowPageSchema },
        errorFactory: Workflows.GetApiWorkflowsV1Error,
      },
      options,
    );
  }

  /**
   * Get a workflow
   *
   * @remarks
   * Returns the published workflow with the given ID, including its trigger and steps. The workflow
   * is returned inside a one-item result page (empty if no workflow has that ID).
   *
   * **Required scope:** `Workflows.Read` (Read-only access to workflow definitions)
   *
   * @returns OK
   *
   * @throws {@link Workflows.GetApiWorkflowsV1ByWorkflowIdError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getApiWorkflowsV1ByWorkflowId(
    request: Workflows.GetApiWorkflowsV1ByWorkflowIdRequest,
    options?: RequestOptions,
  ): ApiPromise<WorkflowPage, Workflows.GetApiWorkflowsV1ByWorkflowIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultSaaSManagerApplicationsApi("/api/workflows/v1/{workflowId}"),
        auth: anyAuth(
          this.#auth.oauth2AuthorizationCode,
          this.#auth.oauth2ClientCredentials.forScopes("Workflows.Read"),
        ),
        pathParams: [{ name: "workflowId", value: request.workflowId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: workflowPageSchema },
        errorFactory: Workflows.GetApiWorkflowsV1ByWorkflowIdError,
      },
      options,
    );
  }

  /**
   * List workflow runs
   *
   * @remarks
   * Returns a paginated list of the runs (individual executions) of a workflow, including the run's
   * context, current step states and any waiting actions. Use `filter` and `q` to narrow the
   * results, and follow the `next` link to page through large result sets.
   *
   * **Variables:** workflow variable values are not returned by default. Pass the `variables` query
   * parameter — a comma-separated list of variable IDs — to include those variables' values in each
   * run's context. Reading the value of a **secret** (password) variable additionally requires the
   * `Workflows.Runs.ReadSecrets` scope; requesting a secret variable without it returns `401`.
   *
   * **Required scope:** `Workflows.Runs.Read` (Read-only access to workflow runs)
   *
   * @returns OK
   *
   * @throws {@link Workflows.GetApiWorkflowsV1ByWorkflowIdRunsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getApiWorkflowsV1ByWorkflowIdRuns(
    request: Workflows.GetApiWorkflowsV1ByWorkflowIdRunsRequest,
    options?: RequestOptions,
  ): ApiPromise<WorkflowRunPage, Workflows.GetApiWorkflowsV1ByWorkflowIdRunsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultSaaSManagerApplicationsApi("/api/workflows/v1/{workflowId}/runs"),
        auth: anyAuth(
          this.#auth.oauth2AuthorizationCode,
          this.#auth.oauth2ClientCredentials.forScopes("Workflows.Runs.Read"),
        ),
        pathParams: [{ name: "workflowId", value: request.workflowId, schema: s.string() }],
        query: [
          { name: "filter", value: request.filter, schema: s.optional(s.string()) },
          { name: "q", value: request.q, schema: s.optional(s.string()) },
          { name: "since", value: request.since, schema: s.optional(s.dateTime()) },
          { name: "until", value: request.until, schema: s.optional(s.dateTime()) },
          { name: "after", value: request.after, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
          { name: "variables", value: request.variables, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: workflowRunPageSchema },
        errorFactory: Workflows.GetApiWorkflowsV1ByWorkflowIdRunsError,
      },
      options,
    );
  }

  /**
   * Get a workflow run
   *
   * @remarks
   * Returns the run with the given ID for the workflow, including its context and step states,
   * inside a one-item result page (empty if no run has that ID). The `variables` query parameter
   * and the `Workflows.Runs.ReadSecrets` scope behave as for listing runs.
   *
   * **Required scope:** `Workflows.Runs.Read` (Read-only access to workflow runs)
   *
   * @returns OK
   *
   * @throws {@link Workflows.GetApiWorkflowsV1ByWorkflowIdRunsByRunIdError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getApiWorkflowsV1ByWorkflowIdRunsByRunId(
    request: Workflows.GetApiWorkflowsV1ByWorkflowIdRunsByRunIdRequest,
    options?: RequestOptions,
  ): ApiPromise<WorkflowRunPage, Workflows.GetApiWorkflowsV1ByWorkflowIdRunsByRunIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultSaaSManagerApplicationsApi(
          "/api/workflows/v1/{workflowId}/runs/{runId}",
        ),
        auth: anyAuth(
          this.#auth.oauth2AuthorizationCode,
          this.#auth.oauth2ClientCredentials.forScopes("Workflows.Runs.Read"),
        ),
        pathParams: [
          { name: "workflowId", value: request.workflowId, schema: s.string() },
          { name: "runId", value: request.runId, schema: s.string() },
        ],
        query: [{ name: "variables", value: request.variables, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: workflowRunPageSchema },
        errorFactory: Workflows.GetApiWorkflowsV1ByWorkflowIdRunsByRunIdError,
      },
      options,
    );
  }

  /**
   * Fire a signal
   *
   * @remarks
   * Fires a named signal (for example an approval or rejection) on a workflow step that is
   * currently waiting for input, allowing the run to continue. The valid signals for a waiting step
   * — and the URL to call to fire each one — are listed under the step's `waiting.actions` in the
   * run's response, so a client can simply `POST` to the supplied `href`.
   *
   * Returns `200` when the signal was fired and the run advanced. Returns `409` if the step is no
   * longer waiting (for example it has already been signalled or has timed out), and `404` if the
   * run or workflow cannot be found.
   *
   * **Required scope:** `Workflows.Runs.Execute` (Execute workflow run actions)
   *
   * @returns OK
   *
   * @throws {@link
   * Workflows.PostApiWorkflowsV1ByWorkflowIdRunsByRunIdFiredSignalsByActivityIdBySignalNameError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  postApiWorkflowsV1ByWorkflowIdRunsByRunIdFiredSignalsByActivityIdBySignalName(
    request: Workflows.PostApiWorkflowsV1ByWorkflowIdRunsByRunIdFiredSignalsByActivityIdBySignalNameRequest,
    options?: RequestOptions,
  ): ApiPromise<
    undefined,
    Workflows.PostApiWorkflowsV1ByWorkflowIdRunsByRunIdFiredSignalsByActivityIdBySignalNameError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultSaaSManagerApplicationsApi(
          "/api/workflows/v1/{workflowId}/runs/{runId}/firedSignals/{activityId}/{signalName}",
        ),
        auth: anyAuth(
          this.#auth.oauth2AuthorizationCode,
          this.#auth.oauth2ClientCredentials.forScopes("Workflows.Runs.Execute"),
        ),
        pathParams: [
          { name: "workflowId", value: request.workflowId, schema: s.string() },
          { name: "runId", value: request.runId, schema: s.string() },
          { name: "activityId", value: request.activityId, schema: s.string() },
          { name: "signalName", value: request.signalName, schema: s.string() },
        ],
        query: [{ name: "iterationId", value: request.iterationId, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory:
          Workflows.PostApiWorkflowsV1ByWorkflowIdRunsByRunIdFiredSignalsByActivityIdBySignalNameError,
      },
      options,
    );
  }
}

export namespace Workflows {
  export type GetApiWorkflowsV1Request = {
    /**
     * A SCIM-style filter expression restricting the items returned. See the Filtering section of
     * the introduction for the operators and syntax; the filterable fields are listed per resource.
     *
     * **Filterable fields**
     *
     * - **string:** `createdBy.email`, `createdBy.name`, `createdBy.userId`, `id`,
     *   `lastModifiedBy.email`, `lastModifiedBy.name`, `lastModifiedBy.userId`, `name`,
     *   `steps[customName]`, `steps[id]`, `steps[name]`, `steps[type]`, `trigger.dayOfWeek`,
     *   `trigger.id`, `trigger.name`, `trigger.period`, `trigger.type`
     * - **number:** `trigger.everyNPeriods`, `trigger.hour`
     * - **date:** `createdDtm`, `lastModifiedDtm`, `trigger.startDate`
     * - **boolean:** `deleted`, `enabled`
     *
     *
     * **Filter examples**
     *
     * - `name eq "Onboarding workflow"` — The workflow named "Onboarding workflow"
     * - `name sw "Contr"` — Workflows whose name starts with "Contr", e.g. "Contractor offboarding"
     * - `trigger.type eq "PersonFilter"` — Workflows triggered by a person filter
     * - `enabled eq true` — Workflows that are enabled
     * - `lastModifiedDtm ge "2022-01-01"` — Workflows modified on or after 1 Jan 2022
     * - `deleted eq true` — Show deleted workflows (excluded by default)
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

  export const getApiWorkflowsV1RequestSchema: Schema<GetApiWorkflowsV1Request> = s.lazySchema(() =>
    s.object<GetApiWorkflowsV1Request>({
      filter: s.optional(s.string()),
      q: s.optional(s.string()),
      since: s.optional(s.dateTime()),
      until: s.optional(s.dateTime()),
      after: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(1000)), 100),
    }),
  );

  export class GetApiWorkflowsV1Error extends ApiError {
    declare readonly payload:
      | Declared<"errorSaaSManagerApplicationsApi", ErrorSaaSManagerApplicationsApi>
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetApiWorkflowsV1Error> = [
      {
        on: 400,
        kind: "errorSaaSManagerApplicationsApi",
        decode: { kind: "json", schema: errorSaaSManagerApplicationsApiSchema },
      },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type GetApiWorkflowsV1ByWorkflowIdRequest = {
    workflowId: string;
  };

  export class GetApiWorkflowsV1ByWorkflowIdError extends ApiError {
    declare readonly payload:
      | Declared<"errorSaaSManagerApplicationsApi", ErrorSaaSManagerApplicationsApi>
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetApiWorkflowsV1ByWorkflowIdError> = [
      {
        on: 400,
        kind: "errorSaaSManagerApplicationsApi",
        decode: { kind: "json", schema: errorSaaSManagerApplicationsApiSchema },
      },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type GetApiWorkflowsV1ByWorkflowIdRunsRequest = {
    workflowId: string;
    /**
     * A SCIM-style filter expression restricting the items returned. See the Filtering section of
     * the introduction for the operators and syntax; the filterable fields are listed per resource.
     *
     * **Filterable fields**
     *
     * - **string:** `context.app.id`, `context.app.name`, `context.appUser.appId`,
     *   `context.appUser.appInstanceName`, `context.appUser.appName`, `context.appUser.id`,
     *   `context.appUser.primaryExternalEmail`, `context.appUser.primaryExternalId`,
     *   `context.appUser.userEmail`, `context.appUser.userId`, `context.appUser.userName`,
     *   `context.person.email`, `context.person.id`, `context.person.lineManager.email`,
     *   `context.person.lineManager.id`, `context.person.lineManager.name`, `context.person.name`,
     *   `context.task.appliesToItemId`, `context.task.appliesToItemName`,
     *   `context.task.appliesToType`, `context.task.assignedTo.email`,
     *   `context.task.assignedTo.id`, `context.task.assignedTo.name`, `context.task.description`,
     *   `context.task.id`, `context.task.owner.email`, `context.task.owner.id`,
     *   `context.task.owner.name`, `context.task.status`, `context.task.taskTypeId`,
     *   `context.task.title`, `createdBy.email`, `createdBy.name`, `createdBy.userId`, `id`,
     *   `lastModifiedBy.email`, `lastModifiedBy.name`, `lastModifiedBy.userId`, `status`,
     *   `steps[failed.message]`, `steps[id]`, `steps[status]`
     * - **date:** `context.person.leavingDate`, `context.person.startDate`, `context.task.dueDate`,
     *   `createdDtm`, `lastModifiedDtm`, `steps[completed.dtm]`, `steps[failed.dtm]`,
     *   `steps[waiting.dtm]`, `steps[waiting.untilDtm]`, `waitingUntilDtm`
     * - **boolean:** `deleted`
     *
     *
     * **Filter examples**
     *
     * - `status eq "Waiting"` — Runs that are currently waiting for input
     * - `steps[status eq "Waiting"]` — Runs with a step that is waiting
     * - `context.person.email eq "new.starter@example.com"` — Runs whose context person has the
     *   given email
     * - `createdDtm ge "2022-01-01"` — Runs created on or after 1 Jan 2022
     * - `not (waitingUntilDtm pr)` — Runs that are not waiting until a future time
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
    /**
     * A comma-separated list of workflow variable IDs whose values should be included in each run's
     * context. Values are omitted unless requested here. Reading a secret (password) variable
     * additionally requires the `Workflows.Runs.ReadSecrets` scope.
     */
    variables?: string;
  };

  export const getApiWorkflowsV1ByWorkflowIdRunsRequestSchema: Schema<GetApiWorkflowsV1ByWorkflowIdRunsRequest> =
    s.lazySchema(() =>
      s.object<GetApiWorkflowsV1ByWorkflowIdRunsRequest>({
        workflowId: s.string(),
        filter: s.optional(s.string()),
        q: s.optional(s.string()),
        since: s.optional(s.dateTime()),
        until: s.optional(s.dateTime()),
        after: s.optional(s.string()),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(1000)), 100),
        variables: s.optional(s.string()),
      }),
    );

  export class GetApiWorkflowsV1ByWorkflowIdRunsError extends ApiError {
    declare readonly payload:
      | Declared<"errorSaaSManagerApplicationsApi", ErrorSaaSManagerApplicationsApi>
      | Declared<"errorSaaSManagerApplicationsApi2", ErrorSaaSManagerApplicationsApi>
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetApiWorkflowsV1ByWorkflowIdRunsError> = [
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

  export type GetApiWorkflowsV1ByWorkflowIdRunsByRunIdRequest = {
    workflowId: string;
    runId: string;
    /**
     * A comma-separated list of workflow variable IDs whose values should be included in each run's
     * context. Values are omitted unless requested here. Reading a secret (password) variable
     * additionally requires the `Workflows.Runs.ReadSecrets` scope.
     */
    variables?: string;
  };

  export class GetApiWorkflowsV1ByWorkflowIdRunsByRunIdError extends ApiError {
    declare readonly payload:
      | Declared<"errorSaaSManagerApplicationsApi", ErrorSaaSManagerApplicationsApi>
      | Declared<"errorSaaSManagerApplicationsApi2", ErrorSaaSManagerApplicationsApi>
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetApiWorkflowsV1ByWorkflowIdRunsByRunIdError> = [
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

  export type PostApiWorkflowsV1ByWorkflowIdRunsByRunIdFiredSignalsByActivityIdBySignalNameRequest = {
    /** The workflow's ID. */
    workflowId: string;
    /** The run's ID. */
    runId: string;
    /** The ID of the waiting step the signal is fired on. */
    activityId: string;
    /** The name of the signal to fire (one of the step's waiting actions). */
    signalName: string;
    /** Optional iteration ID, for a step inside a loop. */
    iterationId?: string;
  };

  export class PostApiWorkflowsV1ByWorkflowIdRunsByRunIdFiredSignalsByActivityIdBySignalNameError extends ApiError {
    declare readonly payload:
      | Declared<"errorSaaSManagerApplicationsApi", ErrorSaaSManagerApplicationsApi>
      | Declared<"errorSaaSManagerApplicationsApi2", ErrorSaaSManagerApplicationsApi>
      | Declared<"errorSaaSManagerApplicationsApi3", ErrorSaaSManagerApplicationsApi>
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostApiWorkflowsV1ByWorkflowIdRunsByRunIdFiredSignalsByActivityIdBySignalNameError> =
      [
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
