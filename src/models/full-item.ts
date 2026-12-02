import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { categorySchema, type Category } from "./category.js";
import { fieldInternalSchema, fieldSchema, type Field } from "./field.js";
import { sectionSchema, type Section } from "./section.js";
import { stateSchema, type State } from "./state.js";
import { urlInternalSchema, urlSchema, type Url } from "./url.js";
import { vaultRefSchema, type VaultRef } from "./vault-ref.js";

/**
 * Represents a complete 1Password item including all fields, sections, and associated metadata.
 * Used for creating and updating items.
 */
export type FullItem = {
  /** The unique identifier for the item. */
  id?: string;
  /** The title of the item. */
  title?: string;
  /** A reference to a vault. */
  vault?: VaultRef;
  /** The category of the item. */
  category?: Category;
  /** URLs associated with the item. */
  urls?: Url[];
  /** Whether the item is marked as a favorite. */
  favorite?: boolean;
  /** Tags applied to the item. */
  tags?: string[];
  /** The version number of the item. */
  version?: number;
  /** The state of the item. */
  state?: State;
  /** The date and time the item was created. */
  createdAt?: Date;
  /** The date and time the item was last updated. */
  updatedAt?: Date;
  /** The UUID of the user who last edited the item. */
  lastEditedBy?: string;
  /** The fields of the item containing secrets and metadata. */
  fields?: Field[];
  /** Sections used to organize fields within the item. */
  sections?: Section[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const fullItemProperties: s.Shape<FullItem> = {
  id: s.optional(s.string()),
  title: s.optional(s.string()),
  vault: s.optional(s.lazy(() => vaultRefSchema)),
  category: s.optional(s.lazy(() => categorySchema)),
  urls: s.optional(s.array(s.lazy(() => urlInternalSchema))),
  favorite: s.optional(s.boolean()),
  tags: s.optional(s.array(s.string())),
  version: s.optional(s.int()),
  state: s.optional(s.lazy(() => stateSchema)),
  createdAt: s.optional(s.dateTime()),
  updatedAt: s.optional(s.dateTime()),
  lastEditedBy: s.optional(s.string()),
  fields: s.optional(s.array(s.lazy(() => fieldInternalSchema))),
  sections: s.optional(s.array(s.lazy(() => sectionSchema))),
};

export const fullItemInternalSchema: Schema<FullItem> = s.object<FullItem>(fullItemProperties, {
  additionalProperties: s.json(),
});

export const fullItemSchema: Schema<FullItem> = s.lazySchema(() =>
  s.object<FullItem>(
    {
      ...fullItemProperties,
      urls: s.optional(s.array(s.lazy(() => urlSchema))),
      fields: s.optional(s.array(s.lazy(() => fieldSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
