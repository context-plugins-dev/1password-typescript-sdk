import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  scimResourceTypeMetadataSchema,
  type ScimResourceTypeMetadata,
} from "./scim-resource-type-metadata.js";

export type ScimResourceType = {
  schemas?: string[];
  name?: string;
  endpoint?: string;
  description?: string;
  schema?: string;
  schemaExtensions?: string;
  /** The service-provider-assigned SCIM resource ID. Server-controlled; ignored on requests. */
  id?: string;
  /** An identifier for the resource as defined by the provisioning client. */
  externalId?: string;
  /**
   * Resource metadata (created/last-modified timestamps, resource type, location).
   * Server-controlled; ignored on requests.
   */
  meta?: ScimResourceTypeMetadata;
};

export const scimResourceTypeSchema: Schema<ScimResourceType> = s.object<ScimResourceType>({
  schemas: s.optional(s.array(s.string())),
  name: s.optional(s.string()),
  endpoint: s.optional(s.string()),
  description: s.optional(s.string()),
  schema: s.optional(s.string()),
  schemaExtensions: s.optional(s.string()),
  id: s.optional(s.string()),
  externalId: s.optional(s.string()),
  meta: s.optional(s.lazy(() => scimResourceTypeMetadataSchema)),
});
