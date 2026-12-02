import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { flowItemScopeSchema, type FlowItemScope } from "./flow-item-scope.js";
import {
  statusSaaSManagerWorkflowsApiSchema,
  type StatusSaaSManagerWorkflowsApi,
} from "./status-saa-smanager-workflows-api.js";
import { userInfoFlowSchema, type UserInfoFlow } from "./user-info-flow.js";
import { workflowRunStepSchema, type WorkflowRunStep } from "./workflow-run-step.js";

export type WorkflowRun = {
  /** The run's unique ID. */
  id?: string;
  /** The run's name. */
  name?: string;
  /** The run's status. */
  status?: StatusSaaSManagerWorkflowsApi;
  /** The user who created (started) the run. */
  createdBy?: UserInfoFlow;
  /** When the run was created (UTC). */
  createdDtm?: Date;
  /**
   * Whether the run has been deleted. Deleted runs are excluded unless the filter references this
   * field.
   */
  deleted?: boolean;
  /** When the run was last modified (UTC). */
  lastModifiedDtm?: Date;
  /** The context (the people, applications, accounts, task and variables) the run operates on. */
  context?: FlowItemScope;
  /** If the run is waiting, the time it is waiting until (UTC). */
  waitingUntilDtm?: Date;
  /** The trigger step's state for this run. */
  trigger?: WorkflowRunStep;
  /** The state of each step in the run. */
  steps?: WorkflowRunStep[];
};

export const workflowRunSchema: Schema<WorkflowRun> = s.object<WorkflowRun>({
  id: s.optional(s.string()),
  name: s.optional(s.string()),
  status: s.optional(s.lazy(() => statusSaaSManagerWorkflowsApiSchema)),
  createdBy: s.optional(s.lazy(() => userInfoFlowSchema)),
  createdDtm: s.optional(s.dateTime()),
  deleted: s.optional(s.boolean()),
  lastModifiedDtm: s.optional(s.dateTime()),
  context: s.optional(s.lazy(() => flowItemScopeSchema)),
  waitingUntilDtm: s.optional(s.dateTime()),
  trigger: s.optional(s.lazy(() => workflowRunStepSchema)),
  steps: s.optional(s.array(s.lazy(() => workflowRunStepSchema))),
});
