import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type StepWaitingAction = {
  /** The signal's name, e.g. "Approve" or "Reject". */
  name?: string;
  /** The URL to POST to in order to fire this signal and continue the run. */
  href?: string;
};

export const stepWaitingActionSchema: Schema<StepWaitingAction> = s.object<StepWaitingAction>({
  name: s.optional(s.string()),
  href: s.optional(s.string()),
});
