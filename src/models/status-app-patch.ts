import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The application's status, e.g. New, InReview, Managed, Accepted, Ignored, PlanToClose, Closed */
export const StatusAppPatch = {
  New: "New",
  InReview: "InReview",
  Managed: "Managed",
  Accepted: "Accepted",
  Ignored: "Ignored",
  PlanToClose: "PlanToClose",
  Closed: "Closed",
} as const;
export type StatusAppPatch = (typeof StatusAppPatch)[keyof typeof StatusAppPatch] | (string & {});

export const statusAppPatchSchema: EnumSchema<StatusAppPatch> = s.enumOf<StatusAppPatch>(StatusAppPatch);
