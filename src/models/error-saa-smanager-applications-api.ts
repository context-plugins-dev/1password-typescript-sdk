import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** An error response (RFC 7807 problem details). */
export type ErrorSaaSManagerApplicationsApi = {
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
};

export const errorSaaSManagerApplicationsApiSchema: Schema<ErrorSaaSManagerApplicationsApi> =
  s.object<ErrorSaaSManagerApplicationsApi>({
    type: s.optional(s.string()),
    title: s.optional(s.string()),
    status: s.optional(s.int()),
    detail: s.optional(s.string()),
    errors: s.optional(s.record(s.string(), s.unknown())),
    traceId: s.optional(s.string()),
  });
