import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  status1PasswordConnectServerHealthApiSchema,
  type Status1PasswordConnectServerHealthApi,
} from "./status1-password-connect-server-health-api.js";

export type Dependency = {
  /** The name of the dependency service. */
  service?: string;
  /** The status of the dependency. */
  status?: Status1PasswordConnectServerHealthApi;
  /** Additional information about the dependency status. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dependencySchema: Schema<Dependency> = s.object<Dependency>(
  {
    service: s.optional(s.string()),
    status: s.optional(s.lazy(() => status1PasswordConnectServerHealthApiSchema)),
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
