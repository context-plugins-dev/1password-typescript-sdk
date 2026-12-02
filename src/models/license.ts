import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** App license details */
export type License = {
  /** The name of the license */
  name?: string | null;
  /** The licence plan id */
  licensePlanId?: string | null;
  /** The date the license started */
  startDate?: Date;
  /** The renewal date of the license */
  renewalDate?: Date | null;
  /** The date the license was terminated */
  terminatedDate?: Date | null;
  /** The timestamp that this data was last updated at */
  lastModifiedDtm?: Date | null;
};

export const licenseSchema: Schema<License> = s.object<License>({
  name: s.optionalNullable(s.string()),
  licensePlanId: s.optionalNullable(s.string()),
  startDate: s.optional(s.dateTime()),
  renewalDate: s.optionalNullable(s.dateTime()),
  terminatedDate: s.optionalNullable(s.dateTime()),
  lastModifiedDtm: s.optionalNullable(s.dateTime()),
});
