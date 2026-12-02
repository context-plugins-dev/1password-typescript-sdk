import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The account's status on the application */
export const Status1 = {
  Active: "Active",
  Inactive: "Inactive",
  NotProvisioned: "NotProvisioned",
  Suspended: "Suspended",
  Deleted: "Deleted",
  Unknown: "Unknown",
  WaitingToProvision: "WaitingToProvision",
} as const;
export type Status1 = (typeof Status1)[keyof typeof Status1] | (string & {});

export const status1Schema: EnumSchema<Status1> = s.enumOf<Status1>(Status1);
