import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sectionRefSchema, type SectionRef } from "./section-ref.js";

/** Represents a file attached to an item in a vault. */
export type File = {
  /** The unique identifier for the file. */
  id?: string;
  /** The name of the file. */
  name?: string;
  /** The size of the file in bytes. */
  size?: number;
  /** The API path to retrieve the file content. */
  contentPath?: string;
  /** A reference to a section within an item. */
  section?: SectionRef;
  /** The base64-encoded file content, included when inline_files is true. */
  content?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fileSchema: Schema<File> = s.object<File>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    size: s.optional(s.int()),
    contentPath: s.optional(s.string()),
    section: s.optional(s.lazy(() => sectionRefSchema)),
    content: s.optional(s.string()),
    _keysMap: {
      contentPath: "content_path",
    },
  },
  { additionalProperties: s.json() },
);
