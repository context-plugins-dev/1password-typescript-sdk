import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const PersonStatus = {
  New: "New",
  Terminated: "Terminated",
  Active: "Active",
  Unknown: "Unknown",
} as const;
export type PersonStatus = (typeof PersonStatus)[keyof typeof PersonStatus] | (string & {});

export const personStatusSchema: EnumSchema<PersonStatus> = s.enumOf<PersonStatus>(PersonStatus);
