import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { userInfoFlowSchema, type UserInfoFlow } from "./user-info-flow.js";
import { workflowStepSchema, type WorkflowStep } from "./workflow-step.js";

export type Workflow = {
  /** The workflow's unique ID. */
  id?: string;
  /** The workflow's name. */
  name?: string;
  /** The workflow's description. */
  description?: string;
  /** Whether the workflow is enabled and can run. */
  enabled?: boolean;
  /** The user who created the workflow. */
  createdBy?: UserInfoFlow;
  /** When the workflow was created (UTC). */
  createdDtm?: Date;
  /**
   * Whether the workflow has been deleted. Deleted workflows are excluded unless the filter
   * references this field.
   */
  deleted?: boolean;
  /** The user who last modified the workflow. */
  lastModifiedBy?: UserInfoFlow;
  /** When the workflow was last modified (UTC). */
  lastModifiedDtm?: Date;
  /** The trigger that starts the workflow. */
  trigger?: WorkflowStep;
  /** The steps that make up the workflow. */
  steps?: WorkflowStep[];
};

export const workflowSchema: Schema<Workflow> = s.object<Workflow>({
  id: s.optional(s.string()),
  name: s.optional(s.string()),
  description: s.optional(s.string()),
  enabled: s.optional(s.boolean()),
  createdBy: s.optional(s.lazy(() => userInfoFlowSchema)),
  createdDtm: s.optional(s.dateTime()),
  deleted: s.optional(s.boolean()),
  lastModifiedBy: s.optional(s.lazy(() => userInfoFlowSchema)),
  lastModifiedDtm: s.optional(s.dateTime()),
  trigger: s.optional(s.lazy(() => workflowStepSchema)),
  steps: s.optional(s.array(s.lazy(() => workflowStepSchema))),
});
