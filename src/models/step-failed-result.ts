import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type StepFailedResult = {
  /** When the step failed (UTC). */
  dtm?: Date;
  /** The failure message. */
  message?: string;
};

export const stepFailedResultSchema: Schema<StepFailedResult> = s.object<StepFailedResult>({
  dtm: s.optional(s.dateTime()),
  message: s.optional(s.string()),
});
