import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Geographic location information associated with an event. */
export type EventLocation = {
  /** The two-letter ISO country code. */
  country?: string;
  /** The region or state. */
  region?: string;
  /** The city name. */
  city?: string;
  /** The latitude coordinate. */
  latitude?: number;
  /** The longitude coordinate. */
  longitude?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const eventLocationProperties: s.Shape<EventLocation> = {
  country: s.optional(s.string()),
  region: s.optional(s.string()),
  city: s.optional(s.string()),
  latitude: s.optional(s.float64()),
  longitude: s.optional(s.float64()),
};

export const eventLocationInternalSchema: Schema<EventLocation> = s.object<EventLocation>(
  eventLocationProperties,
  { additionalProperties: s.json() },
);

export const eventLocationSchema: Schema<EventLocation> = s.lazySchema(() =>
  s.object<EventLocation>(
    {
      ...eventLocationProperties,
      country: s.optional(s.string().check(s.minLength(2), s.maxLength(2))),
    },
    { additionalProperties: s.json() },
  ),
);
