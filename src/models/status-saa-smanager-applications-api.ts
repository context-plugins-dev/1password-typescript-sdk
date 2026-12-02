import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The application's status in SaaS Manager. */
export const StatusSaaSManagerApplicationsApi = {
  New: "New",
  InReview: "InReview",
  Managed: "Managed",
  Accepted: "Accepted",
  Ignored: "Ignored",
  PlanToClose: "PlanToClose",
  Closed: "Closed",
} as const;
export type StatusSaaSManagerApplicationsApi =
  | (typeof StatusSaaSManagerApplicationsApi)[keyof typeof StatusSaaSManagerApplicationsApi]
  | (string & {});

export const statusSaaSManagerApplicationsApiSchema: EnumSchema<StatusSaaSManagerApplicationsApi> =
  s.enumOf<StatusSaaSManagerApplicationsApi>(StatusSaaSManagerApplicationsApi);
