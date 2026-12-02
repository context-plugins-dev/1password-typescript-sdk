import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type ScimEntitlement = {
  value?: string | null;
  display?: string | null;
  type?: string | null;
  primary?: boolean;
};

export const scimEntitlementSchema: Schema<ScimEntitlement> = s.object<ScimEntitlement>({
  value: s.optionalNullable(s.string()),
  display: s.optionalNullable(s.string()),
  type: s.optionalNullable(s.string()),
  primary: s.optional(s.boolean()),
});
