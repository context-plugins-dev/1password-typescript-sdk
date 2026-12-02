import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The step's status. */
export const Status1SaaSManagerWorkflowsApi = {
  NotStarted: "NotStarted",
  InProgress: "InProgress",
  Waiting: "Waiting",
  Failed: "Failed",
  Completed: "Completed",
  Skipped: "Skipped",
  SkippedWithError: "SkippedWithError",
} as const;
export type Status1SaaSManagerWorkflowsApi =
  | (typeof Status1SaaSManagerWorkflowsApi)[keyof typeof Status1SaaSManagerWorkflowsApi]
  | (string & {});

export const status1SaaSManagerWorkflowsApiSchema: EnumSchema<Status1SaaSManagerWorkflowsApi> =
  s.enumOf<Status1SaaSManagerWorkflowsApi>(Status1SaaSManagerWorkflowsApi);
