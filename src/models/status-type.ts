import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The base status the device's status maps to. Custom statuses always map to one of these. */
export const StatusType = {
  New: "New",
  ReadyToDeploy: "ReadyToDeploy",
  Deployed: "Deployed",
  OutForRepair: "OutForRepair",
  Retired: "Retired",
} as const;
export type StatusType = (typeof StatusType)[keyof typeof StatusType] | (string & {});

export const statusTypeSchema: EnumSchema<StatusType> = s.enumOf<StatusType>(StatusType);
