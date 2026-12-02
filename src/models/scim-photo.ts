import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type ScimPhoto = {
  type?: string | null;
  value?: string | null;
};

export const scimPhotoSchema: Schema<ScimPhoto> = s.object<ScimPhoto>({
  type: s.optionalNullable(s.string()),
  value: s.optionalNullable(s.string()),
});
