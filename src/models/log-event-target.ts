import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type LogEventTarget = {
  /** The SaaS Manager ID of the target. */
  id?: string;
  /** The type of the target, e.g. "User", "CustomerIntegration", "CustomerApp" or "ApiClient". */
  type?: string;
  /** The display name of the target. */
  displayName?: string;
  /** An alternate identifier for the target, typically the target's email address. */
  alternateId?: string;
};

export const logEventTargetSchema: Schema<LogEventTarget> = s.object<LogEventTarget>({
  id: s.optional(s.string()),
  type: s.optional(s.string()),
  displayName: s.optional(s.string()),
  alternateId: s.optional(s.string()),
});
