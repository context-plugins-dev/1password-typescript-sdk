import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { featureSchema, type Feature } from "./feature.js";

/** Information about the bearer token used for authentication. */
export type TokenIntrospection = {
  /** The unique identifier of the token. */
  uuid?: string;
  /** The features and permissions the token has access to. */
  features?: Feature[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tokenIntrospectionSchema: Schema<TokenIntrospection> = s.object<TokenIntrospection>(
  {
    uuid: s.optional(s.string()),
    features: s.optional(s.array(s.lazy(() => featureSchema))),
  },
  { additionalProperties: s.json() },
);
