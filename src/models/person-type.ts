import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const PersonType = {
  Employee: "Employee",
  Contractor: "Contractor",
  ServiceAccount: "ServiceAccount",
  External: "External",
} as const;
export type PersonType = (typeof PersonType)[keyof typeof PersonType] | (string & {});

export const personTypeSchema: EnumSchema<PersonType> = s.enumOf<PersonType>(PersonType);
