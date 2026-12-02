import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** The person an asset is assigned to */
export type DeviceAssignee = {
  /** The assignee's SaaS Manager person ID */
  userId?: string | null;
  /** The assignee's name */
  name?: string | null;
  /** The assignee's email address */
  email?: string | null;
};

export const deviceAssigneeSchema: Schema<DeviceAssignee> = s.object<DeviceAssignee>({
  userId: s.optionalNullable(s.string()),
  name: s.optionalNullable(s.string()),
  email: s.optionalNullable(s.string()),
});
