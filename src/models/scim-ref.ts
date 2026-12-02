import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type ScimRef = {
  value?: string | null;
  ref?: string | null;
  display?: string | null;
};

export const scimRefSchema: Schema<ScimRef> = s.object<ScimRef>({
  value: s.optionalNullable(s.string()),
  ref: s.optionalNullable(s.string()),
  display: s.optionalNullable(s.string()),
  _keysMap: {
    ref: "$ref",
  },
});
