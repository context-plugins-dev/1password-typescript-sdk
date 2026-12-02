import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** A reference to a vault. */
export type VaultRef = {
  /** The unique identifier of the referenced vault. */
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vaultRefSchema: Schema<VaultRef> = s.object<VaultRef>(
  {
    id: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
