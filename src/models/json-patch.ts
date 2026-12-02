import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { opSchema, type Op } from "./op.js";

export type JsonPatch = {
  /** The operation to perform. */
  op: Op;
  /** A JSON Pointer to the target location in the item. */
  path: string;
  /** The value to use in the operation. Required for add and replace. */
  value?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jsonPatchSchema: Schema<JsonPatch> = s.object<JsonPatch>(
  {
    op: opSchema,
    path: s.string(),
    value: s.optional(s.record(s.string(), s.unknown())),
  },
  { additionalProperties: s.json() },
);
