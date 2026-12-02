import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { personLinkValueSchema, type PersonLinkValue } from "./person-link-value.js";
import { personPersonValueSchema, type PersonPersonValue } from "./person-person-value.js";

export type PersonCustomFieldValue = {
  numberValue?: number | null;
  optionValue?: string[] | null;
  textValue?: string | null;
  dateValue?: Date | null;
  linkValue?: PersonLinkValue;
  personValue?: PersonPersonValue;
};

export const personCustomFieldValueSchema: Schema<PersonCustomFieldValue> = s.object<PersonCustomFieldValue>({
  numberValue: s.optionalNullable(s.float64()),
  optionValue: s.optionalNullable(s.array(s.string())),
  textValue: s.optionalNullable(s.string()),
  dateValue: s.optionalNullable(s.dateTime()),
  linkValue: s.optional(s.lazy(() => personLinkValueSchema)),
  personValue: s.optional(s.lazy(() => personPersonValueSchema)),
});
