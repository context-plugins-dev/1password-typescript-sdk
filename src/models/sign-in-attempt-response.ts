import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { signInAttemptInternalSchema, signInAttemptSchema, type SignInAttempt } from "./sign-in-attempt.js";

/** The response containing sign-in attempt records and a cursor for pagination. */
export type SignInAttemptResponse = {
  /** A cursor to use in the next request to continue fetching events. */
  cursor?: string;
  /** Whether there are more events available to fetch using the cursor. */
  hasMore?: boolean;
  /** The list of sign-in attempt records. */
  items?: SignInAttempt[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const signInAttemptResponseProperties: s.Shape<SignInAttemptResponse> = {
  cursor: s.optional(s.string()),
  hasMore: s.optional(s.boolean()),
  items: s.optional(s.array(s.lazy(() => signInAttemptInternalSchema))),
  _keysMap: {
    hasMore: "has_more",
  },
};

export const signInAttemptResponseInternalSchema: Schema<SignInAttemptResponse> =
  s.object<SignInAttemptResponse>(signInAttemptResponseProperties, { additionalProperties: s.json() });

export const signInAttemptResponseSchema: Schema<SignInAttemptResponse> = s.lazySchema(() =>
  s.object<SignInAttemptResponse>(
    {
      ...signInAttemptResponseProperties,
      items: s.optional(s.array(s.lazy(() => signInAttemptSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
