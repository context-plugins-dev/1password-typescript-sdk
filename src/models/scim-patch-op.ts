import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { opSaaSManagerScimApiSchema, type OpSaaSManagerScimApi } from "./op-saa-smanager-scim-api.js";

export type ScimPatchOp = {
  /** The patch operation. */
  op?: OpSaaSManagerScimApi | null;
  path?: string | null;
  value?: Record<string, unknown>;
};

export const scimPatchOpSchema: Schema<ScimPatchOp> = s.object<ScimPatchOp>({
  op: s.optionalNullable(s.lazy(() => opSaaSManagerScimApiSchema)),
  path: s.optionalNullable(s.string()),
  value: s.optional(s.record(s.string(), s.unknown())),
});
