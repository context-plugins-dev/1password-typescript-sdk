import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type ScimAddress = {
  primary?: boolean;
  type?: string | null;
  formatted?: string | null;
  streetAddress?: string | null;
  locality?: string | null;
  region?: string | null;
  postalCode?: string | null;
  country?: string | null;
};

export const scimAddressSchema: Schema<ScimAddress> = s.object<ScimAddress>({
  primary: s.optional(s.boolean()),
  type: s.optionalNullable(s.string()),
  formatted: s.optionalNullable(s.string()),
  streetAddress: s.optionalNullable(s.string()),
  locality: s.optionalNullable(s.string()),
  region: s.optionalNullable(s.string()),
  postalCode: s.optionalNullable(s.string()),
  country: s.optionalNullable(s.string()),
});
