import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dependencySchema, type Dependency } from "./dependency.js";

/** Represents the health status of the Connect server and its dependencies. */
export type ServerHealth = {
  /** The name of the Connect server. */
  name?: string;
  /** The version of the Connect server. */
  version?: string;
  /** The health status of server dependencies. */
  dependencies?: Dependency[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serverHealthSchema: Schema<ServerHealth> = s.object<ServerHealth>(
  {
    name: s.optional(s.string()),
    version: s.optional(s.string()),
    dependencies: s.optional(s.array(s.lazy(() => dependencySchema))),
  },
  { additionalProperties: s.json() },
);
