import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { deviceFieldSchema, type DeviceField } from "./device-field.js";

export type DeviceCustomFieldPage = {
  /** The URL of the next page of results. Absent when there are no more results. */
  next?: string;
  /** The page of results. */
  results?: DeviceField[];
};

export const deviceCustomFieldPageSchema: Schema<DeviceCustomFieldPage> = s.object<DeviceCustomFieldPage>({
  next: s.optional(s.string()),
  results: s.optional(s.array(s.lazy(() => deviceFieldSchema))),
});
