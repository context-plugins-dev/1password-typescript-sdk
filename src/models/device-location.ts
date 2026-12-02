import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** A real world location */
export type DeviceLocation = {
  /** The location's unique ID */
  id?: string;
  /** The location's name */
  name?: string | null;
  /** The location's ISO country code */
  countryCode?: string | null;
};

export const deviceLocationSchema: Schema<DeviceLocation> = s.object<DeviceLocation>({
  id: s.optional(s.string()),
  name: s.optionalNullable(s.string()),
  countryCode: s.optionalNullable(s.string()),
});
