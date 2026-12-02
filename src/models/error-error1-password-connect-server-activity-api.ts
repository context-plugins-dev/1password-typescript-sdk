import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Represents an error response from the Connect server. */
export type ErrorError1PasswordConnectServerActivityApi = {
  /** The HTTP status code. */
  status?: number;
  /** A human-readable error message. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorError1PasswordConnectServerActivityApiSchema: Schema<ErrorError1PasswordConnectServerActivityApi> =
  s.object<ErrorError1PasswordConnectServerActivityApi>(
    {
      status: s.optional(s.int()),
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
