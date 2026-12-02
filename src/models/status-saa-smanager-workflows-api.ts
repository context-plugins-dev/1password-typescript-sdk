import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The run's status. */
export const StatusSaaSManagerWorkflowsApi = {
  InProgress: "InProgress",
  Waiting: "Waiting",
  Failed: "Failed",
  Completed: "Completed",
  Terminated: "Terminated",
} as const;
export type StatusSaaSManagerWorkflowsApi =
  | (typeof StatusSaaSManagerWorkflowsApi)[keyof typeof StatusSaaSManagerWorkflowsApi]
  | (string & {});

export const statusSaaSManagerWorkflowsApiSchema: EnumSchema<StatusSaaSManagerWorkflowsApi> =
  s.enumOf<StatusSaaSManagerWorkflowsApi>(StatusSaaSManagerWorkflowsApi);
