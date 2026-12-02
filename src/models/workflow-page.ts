import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { workflowSchema, type Workflow } from "./workflow.js";

export type WorkflowPage = {
  /** The URL of the next page of results. Absent when there are no more results. */
  next?: string;
  /** The page of results. */
  results?: Workflow[];
};

export const workflowPageSchema: Schema<WorkflowPage> = s.object<WorkflowPage>({
  next: s.optional(s.string()),
  results: s.optional(s.array(s.lazy(() => workflowSchema))),
});
