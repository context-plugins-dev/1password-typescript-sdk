import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * The request body for fetching events. Must include either a cursor string from a previous
 * response to continue pagination, or a ResetCursor object to start fetching from a specific time.
 */
export type EventRequest = {
  /** The maximum number of event records to return per page. @default 100 */
  limit?: number;
  /**
   * A cursor from a previous response to continue fetching events from where the last request left
   * off.
   */
  cursor?: string;
  /**
   * An ISO 8601 timestamp to begin fetching events from a specific time. Used to create a new
   * cursor starting from this point.
   */
  startTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const eventRequestProperties: s.Shape<EventRequest> = {
  limit: s.defaulted(s.int(), 100),
  cursor: s.optional(s.string()),
  startTime: s.optional(s.dateTime()),
  _keysMap: {
    startTime: "start_time",
  },
};

export const eventRequestInternalSchema: Schema<EventRequest> = s.object<EventRequest>(
  eventRequestProperties,
  { additionalProperties: s.json() },
);

export const eventRequestSchema: Schema<EventRequest> = s.lazySchema(() =>
  s.object<EventRequest>(
    {
      ...eventRequestProperties,
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(1000)), 100),
    },
    { additionalProperties: s.json() },
  ),
);
