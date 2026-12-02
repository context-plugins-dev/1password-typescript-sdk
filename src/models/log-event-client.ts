import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type LogEventClient = {
  /** The IP address from which the event originated. */
  ipAddress?: string;
};

export const logEventClientSchema: Schema<LogEventClient> = s.object<LogEventClient>({
  ipAddress: s.optional(s.string()),
});
