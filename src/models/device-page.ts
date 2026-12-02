import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { deviceSchema, type Device } from "./device.js";

export type DevicePage = {
  /** The URL of the next page of results. Absent when there are no more results. */
  next?: string;
  /** The page of results. */
  results?: Device[];
};

export const devicePageSchema: Schema<DevicePage> = s.object<DevicePage>({
  next: s.optional(s.string()),
  results: s.optional(s.array(s.lazy(() => deviceSchema))),
});
