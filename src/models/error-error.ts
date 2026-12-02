import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Represents an error response from the Partnership API. */
export type ErrorError = {
  /** The HTTP status code. */
  status?: number;
  /** A human-readable error message. */
  message?: string;
  /** A machine-readable error code. */
  code?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorErrorSchema: Schema<ErrorError> = s.object<ErrorError>(
  {
    status: s.optional(s.int()),
    message: s.optional(s.string()),
    code: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
