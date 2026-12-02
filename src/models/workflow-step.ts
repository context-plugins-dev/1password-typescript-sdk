import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type WorkflowStep = {
  /** The step's unique ID. */
  id?: string;
  /** The step's name. */
  name?: string;
  /** The step's description. */
  description?: string;
  /** The step type, e.g. "PersonFilter", "SendEmail", "Wait". */
  type?: string;
  /** For a schedule trigger: the date the schedule starts from. */
  startDate?: Date;
  /** For a schedule trigger: the hour of the day (0-23) the trigger runs at. */
  hour?: number;
  /** For a schedule trigger: the recurrence period, e.g. "Day", "Week", "Month". */
  period?: string;
  /** For a schedule trigger: how many periods between runs (e.g. 2 = every 2 weeks). */
  everyNPeriods?: number;
  /** For a weekly schedule trigger: the day of the week, e.g. "Mon". */
  dayOfWeek?: string;
};

export const workflowStepSchema: Schema<WorkflowStep> = s.object<WorkflowStep>({
  id: s.optional(s.string()),
  name: s.optional(s.string()),
  description: s.optional(s.string()),
  type: s.optional(s.string()),
  startDate: s.optional(s.dateTime()),
  hour: s.optional(s.int()),
  period: s.optional(s.string()),
  everyNPeriods: s.optional(s.int()),
  dayOfWeek: s.optional(s.string()),
});
