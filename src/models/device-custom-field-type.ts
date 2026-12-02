import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const DeviceCustomFieldType = {
  Number: "Number",
  Text: "Text",
  Option: "Option",
  Date: "Date",
  Link: "Link",
  Email: "Email",
  Currency: "Currency",
} as const;
export type DeviceCustomFieldType =
  | (typeof DeviceCustomFieldType)[keyof typeof DeviceCustomFieldType]
  | (string & {});

export const deviceCustomFieldTypeSchema: EnumSchema<DeviceCustomFieldType> =
  s.enumOf<DeviceCustomFieldType>(DeviceCustomFieldType);
