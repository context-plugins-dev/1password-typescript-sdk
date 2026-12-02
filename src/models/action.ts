import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of action performed on the item. */
export const Action = {
  Fill: "fill",
  Copy: "copy",
  Reveal: "reveal",
  SsoFill: "sso-fill",
  SecureCopy: "secure-copy",
} as const;
export type Action = (typeof Action)[keyof typeof Action] | (string & {});

export const actionSchema: EnumSchema<Action> = s.enumOf<Action>(Action);
