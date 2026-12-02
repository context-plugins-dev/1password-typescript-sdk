import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const CharacterSet = {
  Letters: "LETTERS",
  Digits: "DIGITS",
  Symbols: "SYMBOLS",
} as const;
export type CharacterSet = (typeof CharacterSet)[keyof typeof CharacterSet] | (string & {});

export const characterSetSchema: EnumSchema<CharacterSet> = s.enumOf<CharacterSet>(CharacterSet);
