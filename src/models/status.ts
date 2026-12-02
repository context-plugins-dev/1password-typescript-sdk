import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the partner billing account. */
export const Status = {
  Entitled: "entitled",
  Provisioned: "provisioned",
  Activated: "activated",
  Suspended: "suspended",
  Deprovisioned: "deprovisioned",
} as const;
export type Status = (typeof Status)[keyof typeof Status] | (string & {});

export const statusSchema: EnumSchema<Status> = s.enumOf<Status>(Status);
