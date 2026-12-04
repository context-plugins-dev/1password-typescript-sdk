import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The step's status. */
export const StatusWorkflowRunStep = {
  NotStarted: "NotStarted",
  InProgress: "InProgress",
  Waiting: "Waiting",
  Failed: "Failed",
  Completed: "Completed",
  Skipped: "Skipped",
  SkippedWithError: "SkippedWithError",
} as const;
export type StatusWorkflowRunStep =
  | (typeof StatusWorkflowRunStep)[keyof typeof StatusWorkflowRunStep]
  | (string & {});

export const statusWorkflowRunStepSchema: EnumSchema<StatusWorkflowRunStep> =
  s.enumOf<StatusWorkflowRunStep>(StatusWorkflowRunStep);
