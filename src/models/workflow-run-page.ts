import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { workflowRunSchema, type WorkflowRun } from "./workflow-run.js";

export type WorkflowRunPage = {
  /** The URL of the next page of results. Absent when there are no more results. */
  next?: string;
  /** The page of results. */
  results?: WorkflowRun[];
};

export const workflowRunPageSchema: Schema<WorkflowRunPage> = s.object<WorkflowRunPage>({
  next: s.optional(s.string()),
  results: s.optional(s.array(s.lazy(() => workflowRunSchema))),
});
