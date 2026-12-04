import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The account's status on the application */
export const StatusAppAccount = {
  Active: "Active",
  Inactive: "Inactive",
  NotProvisioned: "NotProvisioned",
  Suspended: "Suspended",
  Deleted: "Deleted",
  Unknown: "Unknown",
  WaitingToProvision: "WaitingToProvision",
} as const;
export type StatusAppAccount = (typeof StatusAppAccount)[keyof typeof StatusAppAccount] | (string & {});

export const statusAppAccountSchema: EnumSchema<StatusAppAccount> =
  s.enumOf<StatusAppAccount>(StatusAppAccount);
