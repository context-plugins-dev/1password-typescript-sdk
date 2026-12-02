import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionSchema, type Action } from "./action.js";
import { eventClientSchema, type EventClient } from "./event-client.js";
import { eventLocationInternalSchema, eventLocationSchema, type EventLocation } from "./event-location.js";
import { eventUserInternalSchema, eventUserSchema, type EventUser } from "./event-user.js";

/** Represents a record of an item in a shared vault being accessed, modified, or used. */
export type ItemUsage = {
  /** The unique identifier for the item usage record. */
  uuid?: string;
  /** When the item was accessed. */
  timestamp?: Date;
  /** The version of the item that was used. */
  usedVersion?: number;
  /** The UUID of the vault containing the item. */
  vaultUuid?: string;
  /** The UUID of the item that was used. */
  itemUuid?: string;
  /** The type of action performed on the item. */
  action?: Action;
  /** Represents a user involved in an event. */
  user?: EventUser;
  /** Information about the client application used in an event. */
  client?: EventClient;
  /** Geographic location information associated with an event. */
  location?: EventLocation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const itemUsageProperties: s.Shape<ItemUsage> = {
  uuid: s.optional(s.string()),
  timestamp: s.optional(s.dateTime()),
  usedVersion: s.optional(s.int()),
  vaultUuid: s.optional(s.string()),
  itemUuid: s.optional(s.string()),
  action: s.optional(s.lazy(() => actionSchema)),
  user: s.optional(s.lazy(() => eventUserInternalSchema)),
  client: s.optional(s.lazy(() => eventClientSchema)),
  location: s.optional(s.lazy(() => eventLocationInternalSchema)),
  _keysMap: {
    usedVersion: "used_version",
    vaultUuid: "vault_uuid",
    itemUuid: "item_uuid",
  },
};

export const itemUsageInternalSchema: Schema<ItemUsage> = s.object<ItemUsage>(itemUsageProperties, {
  additionalProperties: s.json(),
});

export const itemUsageSchema: Schema<ItemUsage> = s.lazySchema(() =>
  s.object<ItemUsage>(
    {
      ...itemUsageProperties,
      user: s.optional(s.lazy(() => eventUserSchema)),
      location: s.optional(s.lazy(() => eventLocationSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
