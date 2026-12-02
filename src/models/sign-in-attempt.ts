import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  category1PasswordEventsSignInAttemptsApiSchema,
  type Category1PasswordEventsSignInAttemptsApi,
} from "./category1-password-events-sign-in-attempts-api.js";
import { eventClientSchema, type EventClient } from "./event-client.js";
import { eventUserInternalSchema, eventUserSchema, type EventUser } from "./event-user.js";
import {
  type1PasswordEventsSignInAttemptsApiSchema,
  type Type1PasswordEventsSignInAttemptsApi,
} from "./type1-password-events-sign-in-attempts-api.js";

/** Represents a single sign-in attempt to a 1Password account. */
export type SignInAttempt = {
  /** The unique identifier for the sign-in attempt. */
  uuid?: string;
  /** The UUID of the session associated with the sign-in attempt. */
  sessionUuid?: string;
  /** When the sign-in attempt occurred. */
  timestamp?: Date;
  /** The category of the sign-in attempt. */
  category?: Category1PasswordEventsSignInAttemptsApi;
  /** The type of sign-in method used. */
  type?: Type1PasswordEventsSignInAttemptsApi;
  /** The two-letter ISO country code of the sign-in location. */
  country?: string;
  /** Represents a user involved in an event. */
  targetUser?: EventUser;
  /** Information about the client application used in an event. */
  client?: EventClient;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const signInAttemptProperties: s.Shape<SignInAttempt> = {
  uuid: s.optional(s.string()),
  sessionUuid: s.optional(s.string()),
  timestamp: s.optional(s.dateTime()),
  category: s.optional(s.lazy(() => category1PasswordEventsSignInAttemptsApiSchema)),
  type: s.optional(s.lazy(() => type1PasswordEventsSignInAttemptsApiSchema)),
  country: s.optional(s.string()),
  targetUser: s.optional(s.lazy(() => eventUserInternalSchema)),
  client: s.optional(s.lazy(() => eventClientSchema)),
  _keysMap: {
    sessionUuid: "session_uuid",
    targetUser: "target_user",
  },
};

export const signInAttemptInternalSchema: Schema<SignInAttempt> = s.object<SignInAttempt>(
  signInAttemptProperties,
  { additionalProperties: s.json() },
);

export const signInAttemptSchema: Schema<SignInAttempt> = s.lazySchema(() =>
  s.object<SignInAttempt>(
    {
      ...signInAttemptProperties,
      country: s.optional(s.string().check(s.minLength(2), s.maxLength(2))),
      targetUser: s.optional(s.lazy(() => eventUserSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
