import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { itemSchema, type Item } from "./item.js";
import { vaultRefSchema, type VaultRef } from "./vault-ref.js";

/** The resource that was accessed. */
export type Resource = {
  /** The type of resource. */
  type?: string;
  /** A reference to a vault. */
  vault?: VaultRef;
  item?: Item;
  /** The version of the item. */
  itemVersion?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceSchema: Schema<Resource> = s.object<Resource>(
  {
    type: s.optional(s.string()),
    vault: s.optional(s.lazy(() => vaultRefSchema)),
    item: s.optional(s.lazy(() => itemSchema)),
    itemVersion: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
