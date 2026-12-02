import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  generatorRecipeInternalSchema,
  generatorRecipeSchema,
  type GeneratorRecipe,
} from "./generator-recipe.js";
import { purposeSchema, type Purpose } from "./purpose.js";
import { sectionRefSchema, type SectionRef } from "./section-ref.js";
import { typeSchema, type Type } from "./type.js";

/**
 * Represents a field within an item that stores a value such as a username, password, or other
 * data.
 */
export type Field = {
  /** The unique identifier for the field. */
  id?: string;
  /** A reference to a section within an item. */
  section?: SectionRef;
  /** The type of the field. */
  type?: Type;
  /** The purpose of the field, indicating its role within the item. */
  purpose?: Purpose;
  /** The human-readable label for the field. */
  label?: string;
  /** The value stored in the field. */
  value?: string;
  /** Whether the field value should be auto-generated. */
  generate?: boolean;
  /** The entropy (strength) of the generated value. */
  entropy?: number;
  /**
   * Configuration for generating a random value for a field, such as password length and character
   * types.
   */
  recipe?: GeneratorRecipe;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const fieldProperties: s.Shape<Field> = {
  id: s.optional(s.string()),
  section: s.optional(s.lazy(() => sectionRefSchema)),
  type: s.optional(s.lazy(() => typeSchema)),
  purpose: s.optional(s.lazy(() => purposeSchema)),
  label: s.optional(s.string()),
  value: s.optional(s.string()),
  generate: s.optional(s.boolean()),
  entropy: s.optional(s.float64()),
  recipe: s.optional(s.lazy(() => generatorRecipeInternalSchema)),
};

export const fieldInternalSchema: Schema<Field> = s.object<Field>(fieldProperties, {
  additionalProperties: s.json(),
});

export const fieldSchema: Schema<Field> = s.lazySchema(() =>
  s.object<Field>(
    {
      ...fieldProperties,
      recipe: s.optional(s.lazy(() => generatorRecipeSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
