import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  status1SaaSManagerWorkflowsApiSchema,
  type Status1SaaSManagerWorkflowsApi,
} from "./status1-saa-smanager-workflows-api.js";
import { stepCompletedResultSchema, type StepCompletedResult } from "./step-completed-result.js";
import { stepFailedResultSchema, type StepFailedResult } from "./step-failed-result.js";
import { stepWaitingResultSchema, type StepWaitingResult } from "./step-waiting-result.js";

export type WorkflowRunStep = {
  /** The step's unique ID. */
  id?: string;
  /** The step type, e.g. "SendEmail", "Wait", "SetAppStatus". */
  type?: string;
  /** The step's name. */
  name?: string;
  /** The step's status. */
  status?: Status1SaaSManagerWorkflowsApi;
  /** Present when the step has completed; details of the result. */
  completed?: StepCompletedResult;
  /** Present when the step is waiting; details of what it is waiting for. */
  waiting?: StepWaitingResult;
  /** Present when the step has failed; details of the failure. */
  failed?: StepFailedResult;
};

export const workflowRunStepSchema: Schema<WorkflowRunStep> = s.object<WorkflowRunStep>({
  id: s.optional(s.string()),
  type: s.optional(s.string()),
  name: s.optional(s.string()),
  status: s.optional(s.lazy(() => status1SaaSManagerWorkflowsApiSchema)),
  completed: s.optional(s.lazy(() => stepCompletedResultSchema)),
  waiting: s.optional(s.lazy(() => stepWaitingResultSchema)),
  failed: s.optional(s.lazy(() => stepFailedResultSchema)),
});
