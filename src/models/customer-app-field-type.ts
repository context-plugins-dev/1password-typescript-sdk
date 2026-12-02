import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const CustomerAppFieldType = {
  Number: "Number",
  Text: "Text",
  Option: "Option",
  Date: "Date",
  Link: "Link",
  Person: "Person",
  Email: "Email",
  Currency: "Currency",
} as const;
export type CustomerAppFieldType =
  | (typeof CustomerAppFieldType)[keyof typeof CustomerAppFieldType]
  | (string & {});

export const customerAppFieldTypeSchema: EnumSchema<CustomerAppFieldType> =
  s.enumOf<CustomerAppFieldType>(CustomerAppFieldType);
