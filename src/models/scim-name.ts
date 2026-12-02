import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type ScimName = {
  /** The full name formatted for display, e.g. "Ms. Barbara Jane Jensen, III". */
  formatted?: string | null;
  /** The family (last) name of the user. */
  familyName?: string | null;
  /** The given (first) name of the user. */
  givenName?: string | null;
  /** The middle name(s) of the user. Combined with the given name when stored. */
  middleName?: string | null;
  honorificPrefix?: string | null;
  honorificSuffix?: string | null;
};

export const scimNameSchema: Schema<ScimName> = s.object<ScimName>({
  formatted: s.optionalNullable(s.string()),
  familyName: s.optionalNullable(s.string()),
  givenName: s.optionalNullable(s.string()),
  middleName: s.optionalNullable(s.string()),
  honorificPrefix: s.optionalNullable(s.string()),
  honorificSuffix: s.optionalNullable(s.string()),
});
