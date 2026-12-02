import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { deviceCustomFieldTypeSchema, type DeviceCustomFieldType } from "./device-custom-field-type.js";
import { deviceFieldOptionSchema, type DeviceFieldOption } from "./device-field-option.js";

/** An asset custom field definition */
export type DeviceField = {
  /** The custom field's unique ID */
  id?: string;
  /** The ID of the integration that provides the field, if any */
  providerId?: string;
  /** The custom field's display name */
  name?: string;
  /** The lookup key used as the field's key in the customFields object */
  lookupKey?: string;
  /** The custom field's value type */
  type?: DeviceCustomFieldType;
  /** For option-type fields, the available options */
  options?: DeviceFieldOption[];
};

export const deviceFieldSchema: Schema<DeviceField> = s.object<DeviceField>({
  id: s.optional(s.string()),
  providerId: s.optional(s.string()),
  name: s.optional(s.string()),
  lookupKey: s.optional(s.string()),
  type: s.optional(s.lazy(() => deviceCustomFieldTypeSchema)),
  options: s.optional(s.array(s.lazy(() => deviceFieldOptionSchema))),
});
