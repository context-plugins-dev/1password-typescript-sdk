import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type ScimEmail = {
  primary?: boolean;
  type?: string | null;
  display?: string | null;
  value?: string | null;
};

export const scimEmailSchema: Schema<ScimEmail> = s.object<ScimEmail>({
  primary: s.optional(s.boolean()),
  type: s.optionalNullable(s.string()),
  display: s.optionalNullable(s.string()),
  value: s.optionalNullable(s.string()),
});
