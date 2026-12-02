import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The purpose of the field, indicating its role within the item. */
export const Purpose = {
  Username: "USERNAME",
  Password: "PASSWORD",
  Notes: "NOTES",
} as const;
export type Purpose = (typeof Purpose)[keyof typeof Purpose] | (string & {});

export const purposeSchema: EnumSchema<Purpose> = s.enumOf<Purpose>(Purpose);
