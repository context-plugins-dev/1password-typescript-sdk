import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { flowItemScopeSchema, type FlowItemScope } from "./flow-item-scope.js";

export type StepCompletedResult = {
  /** When the step completed (UTC). */
  dtm?: Date;
  /** The IDs of the steps that run next. */
  nextStepIds?: string[];
  /** The run context after the step completed, if the step changed it. */
  newContext?: FlowItemScope;
};

export const stepCompletedResultSchema: Schema<StepCompletedResult> = s.object<StepCompletedResult>({
  dtm: s.optional(s.dateTime()),
  nextStepIds: s.optional(s.array(s.string())),
  newContext: s.optional(s.lazy(() => flowItemScopeSchema)),
});
