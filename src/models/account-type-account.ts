import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The 1Password account type. I for individual, F for family. */
export const AccountTypeAccount = {
  I: "I",
  F: "F",
} as const;
export type AccountTypeAccount = (typeof AccountTypeAccount)[keyof typeof AccountTypeAccount] | (string & {});

export const accountTypeAccountSchema: EnumSchema<AccountTypeAccount> =
  s.enumOf<AccountTypeAccount>(AccountTypeAccount);
