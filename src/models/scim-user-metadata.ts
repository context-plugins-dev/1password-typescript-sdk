import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type ScimUserMetadata = {
  created?: Date | null;
  lastModified?: Date | null;
  version?: string | null;
  location?: string | null;
  resourceType?: string | null;
};

export const scimUserMetadataSchema: Schema<ScimUserMetadata> = s.object<ScimUserMetadata>({
  created: s.optionalNullable(s.dateTime()),
  lastModified: s.optionalNullable(s.dateTime()),
  version: s.optionalNullable(s.string()),
  location: s.optionalNullable(s.string()),
  resourceType: s.optionalNullable(s.string()),
});
