import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of sign-in method used. */
export const Type1PasswordEventsSignInAttemptsApi = {
  CredentialsOk: "credentials_ok",
  MfaOk: "mfa_ok",
  PasswordSecretBad: "password_secret_bad",
  MfaMissing: "mfa_missing",
  TotpDisabled: "totp_disabled",
  TotpBad: "totp_bad",
  U2FFailed: "u2f_failed",
  DuoFailed: "duo_failed",
  DuoNativeFailed: "duo_native_failed",
  SsoFailed: "sso_failed",
} as const;
export type Type1PasswordEventsSignInAttemptsApi =
  | (typeof Type1PasswordEventsSignInAttemptsApi)[keyof typeof Type1PasswordEventsSignInAttemptsApi]
  | (string & {});

export const type1PasswordEventsSignInAttemptsApiSchema: EnumSchema<Type1PasswordEventsSignInAttemptsApi> =
  s.enumOf<Type1PasswordEventsSignInAttemptsApi>(Type1PasswordEventsSignInAttemptsApi);
