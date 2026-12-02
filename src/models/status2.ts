import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The application's status. Defaults to New. */
export const Status2 = {
  New: "New",
  InReview: "InReview",
  Managed: "Managed",
  Accepted: "Accepted",
  Ignored: "Ignored",
  PlanToClose: "PlanToClose",
  Closed: "Closed",
} as const;
export type Status2 = (typeof Status2)[keyof typeof Status2] | (string & {});

export const status2Schema: EnumSchema<Status2> = s.enumOf<Status2>(Status2);
