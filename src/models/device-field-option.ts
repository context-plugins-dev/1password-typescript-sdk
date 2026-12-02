import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** An option that an option-type custom field can take */
export type DeviceFieldOption = {
  /** The option's ID, used as its value */
  id?: string;
  /** The option's display label */
  label?: string;
};

export const deviceFieldOptionSchema: Schema<DeviceFieldOption> = s.object<DeviceFieldOption>({
  id: s.optional(s.string()),
  label: s.optional(s.string()),
});
