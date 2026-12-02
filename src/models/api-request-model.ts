import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actorSchema, type Actor } from "./actor.js";
import { resourceSchema, type Resource } from "./resource.js";
import { resultSchema, type Result } from "./result.js";

/** Represents a record of an API request made to the Connect server. */
export type ApiRequestModel = {
  /** The unique identifier for the API request. */
  requestId?: string;
  /** When the request was made. */
  timestamp?: Date;
  /** The HTTP method of the request. */
  action?: string;
  /** The result status of the request. */
  result?: Result;
  /** The actor who made the request. */
  actor?: Actor;
  /** The resource that was accessed. */
  resource?: Resource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiRequestModelSchema: Schema<ApiRequestModel> = s.object<ApiRequestModel>(
  {
    requestId: s.optional(s.string()),
    timestamp: s.optional(s.dateTime()),
    action: s.optional(s.string()),
    result: s.optional(s.lazy(() => resultSchema)),
    actor: s.optional(s.lazy(() => actorSchema)),
    resource: s.optional(s.lazy(() => resourceSchema)),
  },
  { additionalProperties: s.json() },
);
