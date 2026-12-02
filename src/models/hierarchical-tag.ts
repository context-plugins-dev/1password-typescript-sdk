import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** A hierarchical tag with its children */
export type HierarchicalTag = {
  children?: HierarchicalTag[];
  /** The tag id */
  id?: string;
  /** The tag */
  name?: string;
  /** International version of the tag */
  nameIntl?: Record<string, string>;
};

export const hierarchicalTagSchema: Schema<HierarchicalTag> = s.object<HierarchicalTag>({
  children: s.optional(s.array(s.lazy(() => hierarchicalTagSchema))),
  id: s.optional(s.string()),
  name: s.optional(s.string()),
  nameIntl: s.optional(s.record(s.string(), s.string())),
});
