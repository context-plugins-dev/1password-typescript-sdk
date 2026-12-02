import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type AddressDetails = {
  streetAddress1?: string | null;
  streetAddress2?: string | null;
  city?: string | null;
  stateOrProvince?: string | null;
  zipOrPostalCode?: string | null;
  countryCode?: string | null;
};

export const addressDetailsSchema: Schema<AddressDetails> = s.object<AddressDetails>({
  streetAddress1: s.optionalNullable(s.string()),
  streetAddress2: s.optionalNullable(s.string()),
  city: s.optionalNullable(s.string()),
  stateOrProvince: s.optionalNullable(s.string()),
  zipOrPostalCode: s.optionalNullable(s.string()),
  countryCode: s.optionalNullable(s.string()),
});
