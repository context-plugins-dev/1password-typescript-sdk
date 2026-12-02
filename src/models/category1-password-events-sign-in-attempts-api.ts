import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The category of the sign-in attempt. */
export const Category1PasswordEventsSignInAttemptsApi = {
  Success: "success",
  CredentialsFailed: "credentials_failed",
  MfaFailed: "mfa_failed",
  ModernVersionRequired: "modern_version_required",
  SsoFailed: "sso_failed",
} as const;
export type Category1PasswordEventsSignInAttemptsApi =
  | (typeof Category1PasswordEventsSignInAttemptsApi)[keyof typeof Category1PasswordEventsSignInAttemptsApi]
  | (string & {});

export const category1PasswordEventsSignInAttemptsApiSchema: EnumSchema<Category1PasswordEventsSignInAttemptsApi> =
  s.enumOf<Category1PasswordEventsSignInAttemptsApi>(Category1PasswordEventsSignInAttemptsApi);
