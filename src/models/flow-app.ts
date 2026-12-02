import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type FlowApp = {
  /** The application's unique ID. */
  id?: string;
  /** The application's name. */
  name?: string;
};

export const flowAppSchema: Schema<FlowApp> = s.object<FlowApp>({
  id: s.optional(s.string()),
  name: s.optional(s.string()),
});
