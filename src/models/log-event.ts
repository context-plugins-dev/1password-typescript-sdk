import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { logEventActorSchema, type LogEventActor } from "./log-event-actor.js";
import { logEventClientSchema, type LogEventClient } from "./log-event-client.js";
import { logEventTargetSchema, type LogEventTarget } from "./log-event-target.js";

export type LogEvent = {
  /** The SaaS Manager ID for the event. */
  id?: number;
  /** The date and time the event occurred. */
  published?: Date;
  /**
   * The event type, e.g. "employee_login_success". See the list of event types in the
   * documentation.
   */
  eventType?: string;
  /** The user who performed the action. */
  actor?: LogEventActor;
  /** The client the action originated from. Omitted for SaaS Manager system events. */
  client?: LogEventClient;
  /** The objects the action was performed on. Not all events have targets. */
  target?: LogEventTarget[];
  /**
   * Detailed information about the event. The shape varies by event type, e.g. field-value changes
   * or counts of objects updated by an integration.
   */
  details?: Record<string, unknown>;
};

export const logEventSchema: Schema<LogEvent> = s.object<LogEvent>({
  id: s.optional(s.int()),
  published: s.optional(s.dateTime()),
  eventType: s.optional(s.string()),
  actor: s.optional(s.lazy(() => logEventActorSchema)),
  client: s.optional(s.lazy(() => logEventClientSchema)),
  target: s.optional(s.array(s.lazy(() => logEventTargetSchema))),
  details: s.optional(s.record(s.string(), s.unknown())),
});
