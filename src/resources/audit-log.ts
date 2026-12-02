import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  errorSaaSManagerApplicationsApiSchema,
  type ErrorSaaSManagerApplicationsApi,
} from "../models/error-saa-smanager-applications-api.js";
import { logEventsSchema, type LogEvents } from "../models/log-events.js";
import type { Servers } from "../servers.js";

/**
 * Read your organization's audit log: a continuous, filterable stream of events.
 */
export class AuditLog {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * List audit log events
   *
   * @remarks
   * Returns audit log events for your organization, oldest first.
   *
   * The audit log is a continuous, append-only stream. Pagination is cursor-based but differs from
   * the rest of the SaaS Manager API: the response's `next` field (and the `link` response header,
   * `rel="next"`) always returns a cursor URL — even on the last page — so you can keep following
   * it to receive new events as they are written. Page until no further `results` are returned,
   * then poll the same `next` URL periodically to pick up new events.
   *
   * Narrow results with `since`/`until` (a time window — by default the last 7 days), a SCIM-style
   * `filter` (all operators except `[ ]`), or a free-text `q` query (matches the actor/target name,
   * target email, and exactly matches event ID, event type, target ID and target type). Use
   * `sortOrder=DESCENDING` to return newest events first. `limit` defaults to 100 (maximum 1000).
   *
   * @returns OK
   *
   * @throws {@link AuditLog.GetApiAuditV1LogsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getApiAuditV1Logs(
    request: AuditLog.GetApiAuditV1LogsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<LogEvents, AuditLog.GetApiAuditV1LogsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultSaaSManagerApplicationsApi("/api/audit/v1/logs"),
        auth: noneAuth,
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
        success: { kind: "json", schema: logEventsSchema },
        errorFactory: AuditLog.GetApiAuditV1LogsError,
      },
      options,
    );
  }
}

export namespace AuditLog {
  export type GetApiAuditV1LogsRequest = {
    /**
     * A SCIM-style filter expression restricting the items returned. See the Filtering section of
     * the introduction for the operators and syntax; the filterable fields are listed per resource.
     *
     * **Filterable fields**
     *
     * - **string:** `actor.alternateId`, `actor.detail`, `actor.displayName`, `actor.id`,
     *   `actor.type`, `client.ipAddress`, `details`, `eventType`, `target.alternateId`,
     *   `target.displayName`, `target.id`, `target.type`
     * - **number:** `id`, `uuid`
     * - **date:** `published`
     *
     *
     * **Filter examples**
     *
     * - `eventType eq "employee_login_success"` — Successful login events
     * - `eventType sw "integration_"` — All integration-related events
     * - `actor.alternateId eq "john.doe@example.com"` — Events performed by this user
     * - `target.type eq "CustomerApp"` — Events whose target is an application
     * - `client.ipAddress eq "142.214.38.15"` — Events originating from this IP address
     * - `published ge "2024-01-01"` — Events published on or after 1 Jan 2024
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

  export const getApiAuditV1LogsRequestSchema: Schema<GetApiAuditV1LogsRequest> = s.lazySchema(() =>
    s.object<GetApiAuditV1LogsRequest>({
      filter: s.optional(s.string()),
      q: s.optional(s.string()),
      since: s.optional(s.dateTime()),
      until: s.optional(s.dateTime()),
      after: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(1000)), 100),
    }),
  );

  export class GetApiAuditV1LogsError extends ApiError {
    declare readonly payload:
      | Declared<"errorSaaSManagerApplicationsApi", ErrorSaaSManagerApplicationsApi>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetApiAuditV1LogsError> = [
      {
        on: 400,
        kind: "errorSaaSManagerApplicationsApi",
        decode: { kind: "json", schema: errorSaaSManagerApplicationsApiSchema },
      },
    ];
  }
}
