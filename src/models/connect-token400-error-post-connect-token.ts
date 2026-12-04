import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConnectToken400ErrorPostConnectToken = {
  /** The OAuth 2.0 error code. */
  error?: string;
  /** A human-readable description of the error. */
  errorDescription?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectToken400ErrorPostConnectTokenSchema: Schema<ConnectToken400ErrorPostConnectToken> =
  s.object<ConnectToken400ErrorPostConnectToken>(
    {
      error: s.optional(s.string()),
      errorDescription: s.optional(s.string()),
      _keysMap: {
        errorDescription: "error_description",
      },
    },
    { additionalProperties: s.json() },
  );
