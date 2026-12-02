import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { personInfoFlowSchema, type PersonInfoFlow } from "./person-info-flow.js";

export type FlowPerson = {
  /** The person's unique ID. */
  id?: string;
  /** The person's full name. */
  name?: string;
  /** The person's first name. */
  firstName?: string;
  /** The person's last name. */
  lastName?: string;
  /** The person's email address. */
  email?: string;
  /** The person's employee ID. */
  employeeId?: string;
  /** The person's location. */
  location?: string;
  /** The person's job title. */
  jobTitle?: string;
  /** The person's team. */
  team?: string;
  /** The person's start date. */
  startDate?: Date;
  /** The person's leaving date. */
  leavingDate?: Date;
  /** The person's line manager. */
  lineManager?: PersonInfoFlow;
  /** Custom field values, keyed by the field's name. */
  customFields?: Record<string, unknown>;
};

export const flowPersonSchema: Schema<FlowPerson> = s.object<FlowPerson>({
  id: s.optional(s.string()),
  name: s.optional(s.string()),
  firstName: s.optional(s.string()),
  lastName: s.optional(s.string()),
  email: s.optional(s.string()),
  employeeId: s.optional(s.string()),
  location: s.optional(s.string()),
  jobTitle: s.optional(s.string()),
  team: s.optional(s.string()),
  startDate: s.optional(s.dateTime()),
  leavingDate: s.optional(s.dateTime()),
  lineManager: s.optional(s.lazy(() => personInfoFlowSchema)),
  customFields: s.optional(s.record(s.string(), s.unknown())),
});
