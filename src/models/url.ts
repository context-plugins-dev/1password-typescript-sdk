import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Represents a URL associated with an item. */
export type Url = {
  /** Whether this is the primary URL for the item. */
  primary?: boolean;
  /** The URL value. */
  href?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const urlProperties: s.Shape<Url> = {
  primary: s.optional(s.boolean()),
  href: s.optional(s.string()),
};

export const urlInternalSchema: Schema<Url> = s.object<Url>(urlProperties, {
  additionalProperties: s.json(),
});

export const urlSchema: Schema<Url> = s.lazySchema(() =>
  s.object<Url>(
    {
      ...urlProperties,
      href: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
