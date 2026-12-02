import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the field. */
export const Type = {
  String: "STRING",
  Email: "EMAIL",
  Concealed: "CONCEALED",
  Url: "URL",
  Totp: "TOTP",
  Date: "DATE",
  MonthYear: "MONTH_YEAR",
  Menu: "MENU",
} as const;
export type Type = (typeof Type)[keyof typeof Type] | (string & {});

export const typeSchema: EnumSchema<Type> = s.enumOf<Type>(Type);
