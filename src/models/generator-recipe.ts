import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { characterSetSchema, type CharacterSet } from "./character-set.js";

/**
 * Configuration for generating a random value for a field, such as password length and character
 * types.
 */
export type GeneratorRecipe = {
  /** The length of the generated value. */
  length?: number;
  /** The character sets to use when generating the value. */
  characterSets?: CharacterSet[];
  /** Characters to exclude from the generated value. */
  excludeCharacters?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const generatorRecipeProperties: s.Shape<GeneratorRecipe> = {
  length: s.optional(s.int()),
  characterSets: s.optional(s.array(s.lazy(() => characterSetSchema))),
  excludeCharacters: s.optional(s.string()),
};

export const generatorRecipeInternalSchema: Schema<GeneratorRecipe> = s.object<GeneratorRecipe>(
  generatorRecipeProperties,
  { additionalProperties: s.json() },
);

export const generatorRecipeSchema: Schema<GeneratorRecipe> = s.lazySchema(() =>
  s.object<GeneratorRecipe>(
    {
      ...generatorRecipeProperties,
      length: s.optional(s.int().check(s.gte(1), s.lte(64))),
    },
    { additionalProperties: s.json() },
  ),
);
