import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { itemUsageInternalSchema, itemUsageSchema, type ItemUsage } from "./item-usage.js";

/** The response containing item usage records and a cursor for pagination. */
export type ItemUsageResponse = {
  /** A cursor to use in the next request to continue fetching events. */
  cursor?: string;
  /** Whether there are more events available to fetch using the cursor. */
  hasMore?: boolean;
  /** The list of item usage records. */
  items?: ItemUsage[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const itemUsageResponseProperties: s.Shape<ItemUsageResponse> = {
  cursor: s.optional(s.string()),
  hasMore: s.optional(s.boolean()),
  items: s.optional(s.array(s.lazy(() => itemUsageInternalSchema))),
  _keysMap: {
    hasMore: "has_more",
  },
};

export const itemUsageResponseInternalSchema: Schema<ItemUsageResponse> = s.object<ItemUsageResponse>(
  itemUsageResponseProperties,
  { additionalProperties: s.json() },
);

export const itemUsageResponseSchema: Schema<ItemUsageResponse> = s.lazySchema(() =>
  s.object<ItemUsageResponse>(
    {
      ...itemUsageResponseProperties,
      items: s.optional(s.array(s.lazy(() => itemUsageSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
