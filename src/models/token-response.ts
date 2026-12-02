import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TokenResponse = {
  /** The access token to send as a bearer token on API requests. */
  accessToken?: string;
  /** The token type; always `Bearer`. */
  tokenType?: string;
  /** The token lifetime in seconds (access tokens expire after ~60 minutes). */
  expiresIn?: number;
  /** The space-separated scopes granted. */
  scope?: string;
  /** A refresh token (Authorization Code flow only, when `offline_access` was requested). */
  refreshToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tokenResponseSchema: Schema<TokenResponse> = s.object<TokenResponse>(
  {
    accessToken: s.optional(s.string()),
    tokenType: s.optional(s.string()),
    expiresIn: s.optional(s.int()),
    scope: s.optional(s.string()),
    refreshToken: s.optional(s.string()),
    _keysMap: {
      accessToken: "access_token",
      tokenType: "token_type",
      expiresIn: "expires_in",
      refreshToken: "refresh_token",
    },
  },
  { additionalProperties: s.json() },
);
