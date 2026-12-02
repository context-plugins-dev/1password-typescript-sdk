import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** A tag */
export type Tag = {
  /** The tag id */
  id?: string;
  /** The tag */
  name?: string;
  /** International version of the tag */
  nameIntl?: Record<string, string>;
};

export const tagSchema: Schema<Tag> = s.object<Tag>({
  id: s.optional(s.string()),
  name: s.optional(s.string()),
  nameIntl: s.optional(s.record(s.string(), s.string())),
});
