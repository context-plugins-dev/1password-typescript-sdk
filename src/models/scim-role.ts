import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type ScimRole = {
  /** The role's value: the name of an existing SaaS Manager role. */
  value?: string | null;
  /** A human-readable name for the role, for display purposes. */
  display?: string | null;
  /** Accepted for SCIM compatibility but ignored (not stored or returned). */
  type?: string | null;
  /** Whether this is the primary role. The primary value `true` must appear at most once. */
  primary?: boolean;
};

export const scimRoleSchema: Schema<ScimRole> = s.object<ScimRole>({
  value: s.optionalNullable(s.string()),
  display: s.optionalNullable(s.string()),
  type: s.optionalNullable(s.string()),
  primary: s.optional(s.boolean()),
});
