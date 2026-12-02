import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the dependency. */
export const Status1PasswordConnectServerHealthApi = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
  Error: "ERROR",
} as const;
export type Status1PasswordConnectServerHealthApi =
  | (typeof Status1PasswordConnectServerHealthApi)[keyof typeof Status1PasswordConnectServerHealthApi]
  | (string & {});

export const status1PasswordConnectServerHealthApiSchema: EnumSchema<Status1PasswordConnectServerHealthApi> =
  s.enumOf<Status1PasswordConnectServerHealthApi>(Status1PasswordConnectServerHealthApi);
