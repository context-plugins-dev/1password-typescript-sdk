import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventLocationInternalSchema, eventLocationSchema, type EventLocation } from "./event-location.js";
import { eventUserInternalSchema, eventUserSchema, type EventUser } from "./event-user.js";
import { sessionSchema, type Session } from "./session.js";

/**
 * Represents an audit event recording an action performed by a team member within the 1Password
 * account.
 */
export type AuditEvent = {
  /** The unique identifier for the audit event. */
  uuid?: string;
  /** When the action was performed. */
  timestamp?: Date;
  /** The UUID of the user who performed the action. */
  actorUuid?: string;
  /** Represents a user involved in an event. */
  actorDetails?: EventUser;
  /** The type of action that was performed. */
  action?: string;
  /** The type of object the action was performed on. */
  objectType?: string;
  /** The UUID of the object the action was performed on. */
  objectUuid?: string;
  /** Additional details about the object of the action. */
  objectDetails?: Record<string, unknown>;
  /** An auxiliary identifier providing additional context. */
  auxId?: number;
  /** An auxiliary UUID providing additional context. */
  auxUuid?: string;
  /** Additional auxiliary details about the event. */
  auxDetails?: Record<string, unknown>;
  /** Additional auxiliary information about the event. */
  auxInfo?: string;
  /** Information about the session in which the action occurred. */
  session?: Session;
  /** Geographic location information associated with an event. */
  location?: EventLocation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const auditEventProperties: s.Shape<AuditEvent> = {
  uuid: s.optional(s.string()),
  timestamp: s.optional(s.dateTime()),
  actorUuid: s.optional(s.string()),
  actorDetails: s.optional(s.lazy(() => eventUserInternalSchema)),
  action: s.optional(s.string()),
  objectType: s.optional(s.string()),
  objectUuid: s.optional(s.string()),
  objectDetails: s.optional(s.record(s.string(), s.unknown())),
  auxId: s.optional(s.int()),
  auxUuid: s.optional(s.string()),
  auxDetails: s.optional(s.record(s.string(), s.unknown())),
  auxInfo: s.optional(s.string()),
  session: s.optional(s.lazy(() => sessionSchema)),
  location: s.optional(s.lazy(() => eventLocationInternalSchema)),
  _keysMap: {
    actorUuid: "actor_uuid",
    actorDetails: "actor_details",
    objectType: "object_type",
    objectUuid: "object_uuid",
    objectDetails: "object_details",
    auxId: "aux_id",
    auxUuid: "aux_uuid",
    auxDetails: "aux_details",
    auxInfo: "aux_info",
  },
};

export const auditEventInternalSchema: Schema<AuditEvent> = s.object<AuditEvent>(auditEventProperties, {
  additionalProperties: s.json(),
});

export const auditEventSchema: Schema<AuditEvent> = s.lazySchema(() =>
  s.object<AuditEvent>(
    {
      ...auditEventProperties,
      actorDetails: s.optional(s.lazy(() => eventUserSchema)),
      location: s.optional(s.lazy(() => eventLocationSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
