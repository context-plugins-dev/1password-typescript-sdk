import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The 1Password account type. I for individual, F for family. */
export const AccountType1 = {
  I: "I",
  F: "F",
} as const;
export type AccountType1 = (typeof AccountType1)[keyof typeof AccountType1] | (string & {});

export const accountType1Schema: EnumSchema<AccountType1> = s.enumOf<AccountType1>(AccountType1);
