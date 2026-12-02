import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type ScimResourceTypeMetadata = {
  created?: Date | null;
  lastModified?: Date | null;
  version?: string | null;
  location?: string | null;
  resourceType?: string | null;
};

export const scimResourceTypeMetadataSchema: Schema<ScimResourceTypeMetadata> =
  s.object<ScimResourceTypeMetadata>({
    created: s.optionalNullable(s.dateTime()),
    lastModified: s.optionalNullable(s.dateTime()),
    version: s.optionalNullable(s.string()),
    location: s.optionalNullable(s.string()),
    resourceType: s.optionalNullable(s.string()),
  });
