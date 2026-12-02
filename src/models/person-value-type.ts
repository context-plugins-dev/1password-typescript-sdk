import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const PersonValueType = {
  Contact: "Contact",
  User: "User",
} as const;
export type PersonValueType = (typeof PersonValueType)[keyof typeof PersonValueType] | (string & {});

export const personValueTypeSchema: EnumSchema<PersonValueType> = s.enumOf<PersonValueType>(PersonValueType);
