import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type ScimPhoneNumber = {
  primary?: boolean;
  type?: string | null;
  value?: string | null;
};

export const scimPhoneNumberSchema: Schema<ScimPhoneNumber> = s.object<ScimPhoneNumber>({
  primary: s.optional(s.boolean()),
  type: s.optionalNullable(s.string()),
  value: s.optionalNullable(s.string()),
});
