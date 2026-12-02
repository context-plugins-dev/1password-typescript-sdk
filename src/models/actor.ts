import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The actor who made the request. */
export type Actor = {
  /** The unique identifier of the actor. */
  id?: string;
  /** The account associated with the actor. */
  account?: string;
  /** The JWT token identifier. */
  jti?: string;
  /** The user agent string of the client. */
  userAgent?: string;
  /** The IP address of the client. */
  requestIp?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actorSchema: Schema<Actor> = s.object<Actor>(
  {
    id: s.optional(s.string()),
    account: s.optional(s.string()),
    jti: s.optional(s.string()),
    userAgent: s.optional(s.string()),
    requestIp: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
