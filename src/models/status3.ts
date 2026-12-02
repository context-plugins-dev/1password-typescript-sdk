import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The application's status, e.g. New, InReview, Managed, Accepted, Ignored, PlanToClose, Closed */
export const Status3 = {
  New: "New",
  InReview: "InReview",
  Managed: "Managed",
  Accepted: "Accepted",
  Ignored: "Ignored",
  PlanToClose: "PlanToClose",
  Closed: "Closed",
} as const;
export type Status3 = (typeof Status3)[keyof typeof Status3] | (string & {});

export const status3Schema: EnumSchema<Status3> = s.enumOf<Status3>(Status3);
