import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Represents a user involved in an event. */
export type EventUser = {
  /** The unique identifier of the user. */
  uuid?: string;
  /** The name of the user. */
  name?: string;
  /** The email address of the user. */
  email?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const eventUserProperties: s.Shape<EventUser> = {
  uuid: s.optional(s.string()),
  name: s.optional(s.string()),
  email: s.optional(s.string()),
};

export const eventUserInternalSchema: Schema<EventUser> = s.object<EventUser>(eventUserProperties, {
  additionalProperties: s.json(),
});

export const eventUserSchema: Schema<EventUser> = s.lazySchema(() =>
  s.object<EventUser>(
    {
      ...eventUserProperties,
      email: s.optional(s.string().check(s.email())),
    },
    { additionalProperties: s.json() },
  ),
);
