import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { categorySchema, type Category } from "./category.js";
import { stateSchema, type State } from "./state.js";
import { urlInternalSchema, urlSchema, type Url } from "./url.js";
import { vaultRefSchema, type VaultRef } from "./vault-ref.js";

/**
 * Represents a summary of a 1Password item with basic metadata. Use the get item endpoint to
 * retrieve full details.
 */
export type Item1PasswordConnectServerItemsApi = {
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const item1PasswordConnectServerItemsApiProperties: s.Shape<Item1PasswordConnectServerItemsApi> = {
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
};

export const item1PasswordConnectServerItemsApiInternalSchema: Schema<Item1PasswordConnectServerItemsApi> =
  s.object<Item1PasswordConnectServerItemsApi>(item1PasswordConnectServerItemsApiProperties, {
    additionalProperties: s.json(),
  });

export const item1PasswordConnectServerItemsApiSchema: Schema<Item1PasswordConnectServerItemsApi> =
  s.lazySchema(() =>
    s.object<Item1PasswordConnectServerItemsApi>(
      {
        ...item1PasswordConnectServerItemsApiProperties,
        urls: s.optional(s.array(s.lazy(() => urlSchema))),
      },
      { additionalProperties: s.json() },
    ),
  );
