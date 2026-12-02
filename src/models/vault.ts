import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  type1PasswordConnectServerVaultsApiSchema,
  type Type1PasswordConnectServerVaultsApi,
} from "./type1-password-connect-server-vaults-api.js";

/**
 * Represents a 1Password vault that contains items. Vaults are used to organize and control access
 * to secrets.
 */
export type Vault = {
  /** The unique identifier for the vault. */
  id?: string;
  /** The name of the vault. */
  name?: string;
  /** A description of the vault's purpose. */
  description?: string;
  /** The version of the vault attributes. */
  attributeVersion?: number;
  /** The version of the vault contents. */
  contentVersion?: number;
  /** The number of items in the vault. */
  items?: number;
  /** The type of the vault. */
  type?: Type1PasswordConnectServerVaultsApi;
  /** The date and time the vault was created. */
  createdAt?: Date;
  /** The date and time the vault was last updated. */
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vaultSchema: Schema<Vault> = s.object<Vault>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    attributeVersion: s.optional(s.int()),
    contentVersion: s.optional(s.int()),
    items: s.optional(s.int()),
    type: s.optional(s.lazy(() => type1PasswordConnectServerVaultsApiSchema)),
    createdAt: s.optional(s.dateTime()),
    updatedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
