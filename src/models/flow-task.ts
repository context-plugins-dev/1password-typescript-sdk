import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { personInfoFlowSchema, type PersonInfoFlow } from "./person-info-flow.js";

export type FlowTask = {
  /** The task's unique ID. */
  id?: string;
  /** The ID of the task's type. */
  taskTypeId?: string;
  /** What the task applies to, e.g. "Vendor", "Application", "User", "Nothing". */
  appliesToType?: string;
  /** The ID of the item the task applies to. */
  appliesToItemId?: string;
  /** The task's status. */
  status?: string;
  /** The name of the item the task applies to. */
  appliesToItemName?: string;
  /** The task's title. */
  title?: string;
  /** The task's description. */
  description?: string;
  /** The task's owner. */
  owner?: PersonInfoFlow;
  /** The person the task is assigned to. */
  assignedTo?: PersonInfoFlow;
  /** The task's due date. */
  dueDate?: Date;
};

export const flowTaskSchema: Schema<FlowTask> = s.object<FlowTask>({
  id: s.optional(s.string()),
  taskTypeId: s.optional(s.string()),
  appliesToType: s.optional(s.string()),
  appliesToItemId: s.optional(s.string()),
  status: s.optional(s.string()),
  appliesToItemName: s.optional(s.string()),
  title: s.optional(s.string()),
  description: s.optional(s.string()),
  owner: s.optional(s.lazy(() => personInfoFlowSchema)),
  assignedTo: s.optional(s.lazy(() => personInfoFlowSchema)),
  dueDate: s.optional(s.dateTime()),
});
