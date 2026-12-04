import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The application's status. Defaults to New. */
export const StatusAppPost = {
  New: "New",
  InReview: "InReview",
  Managed: "Managed",
  Accepted: "Accepted",
  Ignored: "Ignored",
  PlanToClose: "PlanToClose",
  Closed: "Closed",
} as const;
export type StatusAppPost = (typeof StatusAppPost)[keyof typeof StatusAppPost] | (string & {});

export const statusAppPostSchema: EnumSchema<StatusAppPost> = s.enumOf<StatusAppPost>(StatusAppPost);
