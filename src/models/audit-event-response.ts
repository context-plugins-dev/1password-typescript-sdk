import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { auditEventInternalSchema, auditEventSchema, type AuditEvent } from "./audit-event.js";

/** The response containing audit event records and a cursor for pagination. */
export type AuditEventResponse = {
  /** A cursor to use in the next request to continue fetching events. */
  cursor?: string;
  /** Whether there are more events available to fetch using the cursor. */
  hasMore?: boolean;
  /** The list of audit event records. */
  items?: AuditEvent[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const auditEventResponseProperties: s.Shape<AuditEventResponse> = {
  cursor: s.optional(s.string()),
  hasMore: s.optional(s.boolean()),
  items: s.optional(s.array(s.lazy(() => auditEventInternalSchema))),
  _keysMap: {
    hasMore: "has_more",
  },
};

export const auditEventResponseInternalSchema: Schema<AuditEventResponse> = s.object<AuditEventResponse>(
  auditEventResponseProperties,
  { additionalProperties: s.json() },
);

export const auditEventResponseSchema: Schema<AuditEventResponse> = s.lazySchema(() =>
  s.object<AuditEventResponse>(
    {
      ...auditEventResponseProperties,
      items: s.optional(s.array(s.lazy(() => auditEventSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
