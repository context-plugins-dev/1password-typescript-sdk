import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** An app vendor */
export type CompactVendor = {
  /** The vendor's id */
  id?: string;
  /** The vendor's name */
  name?: string;
};

export const compactVendorSchema: Schema<CompactVendor> = s.object<CompactVendor>({
  id: s.optional(s.string()),
  name: s.optional(s.string()),
});
