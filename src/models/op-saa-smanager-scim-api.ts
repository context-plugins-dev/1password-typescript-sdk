import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The patch operation. */
export const OpSaaSManagerScimApi = {
  Add: "add",
  Remove: "remove",
  Replace: "replace",
} as const;
export type OpSaaSManagerScimApi =
  | (typeof OpSaaSManagerScimApi)[keyof typeof OpSaaSManagerScimApi]
  | (string & {});

export const opSaaSManagerScimApiSchema: EnumSchema<OpSaaSManagerScimApi> =
  s.enumOf<OpSaaSManagerScimApi>(OpSaaSManagerScimApi);
