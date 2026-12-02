import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { scimPatchOpSchema, type ScimPatchOp } from "./scim-patch-op.js";
import {
  scimResourceTypeMetadataSchema,
  type ScimResourceTypeMetadata,
} from "./scim-resource-type-metadata.js";

export type ScimPatch = {
  schemas?: string[];
  operations?: ScimPatchOp[] | null;
  /** The service-provider-assigned SCIM resource ID. Server-controlled; ignored on requests. */
  id?: string | null;
  /** An identifier for the resource as defined by the provisioning client. */
  externalId?: string | null;
  /**
   * Resource metadata (created/last-modified timestamps, resource type, location).
   * Server-controlled; ignored on requests.
   */
  meta?: ScimResourceTypeMetadata;
};

export const scimPatchSchema: Schema<ScimPatch> = s.object<ScimPatch>({
  schemas: s.optional(s.array(s.string())),
  operations: s.optionalNullable(s.array(s.lazy(() => scimPatchOpSchema))),
  id: s.optionalNullable(s.string()),
  externalId: s.optionalNullable(s.string()),
  meta: s.optional(s.lazy(() => scimResourceTypeMetadataSchema)),
  _keysMap: {
    operations: "Operations",
  },
});
