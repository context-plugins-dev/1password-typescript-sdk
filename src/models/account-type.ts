import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The 1Password account type for the customer. Individual (I) or Family (F). Team and business
 * accounts are not supported.
 */
export const AccountType = {
  I: "I",
  F: "F",
} as const;
export type AccountType = (typeof AccountType)[keyof typeof AccountType] | (string & {});

export const accountTypeSchema: EnumSchema<AccountType> = s.enumOf<AccountType>(AccountType);
