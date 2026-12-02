import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { appFieldOptionSchema, type AppFieldOption } from "./app-field-option.js";
import { customerAppFieldTypeSchema, type CustomerAppFieldType } from "./customer-app-field-type.js";

/** An application custom field definition */
export type AppField = {
  /** The custom field's unique ID */
  id?: string;
  /** The custom field's display name */
  name?: string;
  /** The lookup key used as the field's key in the customFields object */
  lookupKey?: string;
  /** The custom field's value type */
  type?: CustomerAppFieldType;
  /** For option-type fields, the available options */
  options?: AppFieldOption[];
  /** Whether the field is shown in the App Hub */
  showInAppHub?: boolean;
  /** Whether the field is available in reporting */
  showInReporting?: boolean;
};

export const appFieldSchema: Schema<AppField> = s.object<AppField>({
  id: s.optional(s.string()),
  name: s.optional(s.string()),
  lookupKey: s.optional(s.string()),
  type: s.optional(s.lazy(() => customerAppFieldTypeSchema)),
  options: s.optional(s.array(s.lazy(() => appFieldOptionSchema))),
  showInAppHub: s.optional(s.boolean()),
  showInReporting: s.optional(s.boolean()),
});
