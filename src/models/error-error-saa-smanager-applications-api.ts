import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** An error response (RFC 7807 problem details). */
export type ErrorErrorSaaSManagerApplicationsApi = {
  /** A URI reference identifying the problem type. */
  type?: string;
  /** A short, human-readable summary of the problem. */
  title?: string;
  /** The HTTP status code. */
  status?: number;
  /** A human-readable explanation specific to this occurrence of the problem. */
  detail?: string;
  /** Validation errors keyed by field name. Present on 400 responses. */
  errors?: Record<string, unknown>;
  /** A trace identifier for correlating the error with SaaS Manager support. */
  traceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorErrorSaaSManagerApplicationsApiSchema: Schema<ErrorErrorSaaSManagerApplicationsApi> =
  s.object<ErrorErrorSaaSManagerApplicationsApi>(
    {
      type: s.optional(s.string()),
      title: s.optional(s.string()),
      status: s.optional(s.int()),
      detail: s.optional(s.string()),
      errors: s.optional(s.record(s.string(), s.unknown())),
      traceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
