import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { stepWaitingActionSchema, type StepWaitingAction } from "./step-waiting-action.js";

export type StepWaitingResult = {
  /** When the step started waiting (UTC). */
  dtm?: Date;
  /** If the step is waiting on a timer, when it will resume (UTC). */
  until?: Date;
  /** The signals that can be fired on this step to make the run continue. */
  actions?: StepWaitingAction[];
};

export const stepWaitingResultSchema: Schema<StepWaitingResult> = s.object<StepWaitingResult>({
  dtm: s.optional(s.dateTime()),
  until: s.optional(s.dateTime()),
  actions: s.optional(s.array(s.lazy(() => stepWaitingActionSchema))),
});
