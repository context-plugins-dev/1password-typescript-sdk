import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** A reference to a section within an item. */
export type SectionRef = {
  /** The unique identifier of the referenced section. */
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sectionRefSchema: Schema<SectionRef> = s.object<SectionRef>(
  {
    id: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
