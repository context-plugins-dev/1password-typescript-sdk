import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the vault. */
export const Type1PasswordConnectServerVaultsApi = {
  UserCreated: "USER_CREATED",
  Personal: "PERSONAL",
  Everyone: "EVERYONE",
  Transfer: "TRANSFER",
} as const;
export type Type1PasswordConnectServerVaultsApi =
  | (typeof Type1PasswordConnectServerVaultsApi)[keyof typeof Type1PasswordConnectServerVaultsApi]
  | (string & {});

export const type1PasswordConnectServerVaultsApiSchema: EnumSchema<Type1PasswordConnectServerVaultsApi> =
  s.enumOf<Type1PasswordConnectServerVaultsApi>(Type1PasswordConnectServerVaultsApi);
