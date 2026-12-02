import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Represents a section within an item used to organize fields into logical groups. */
export type Section = {
  /** The unique identifier for the section. */
  id?: string;
  /** The human-readable label for the section. */
  label?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sectionSchema: Schema<Section> = s.object<Section>(
  {
    id: s.optional(s.string()),
    label: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
