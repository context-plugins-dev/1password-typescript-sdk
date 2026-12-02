import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Scimx509Certificate = {
  value?: string | null;
  display?: string | null;
  type?: string | null;
  primary?: boolean;
};

export const scimx509CertificateSchema: Schema<Scimx509Certificate> = s.object<Scimx509Certificate>({
  value: s.optionalNullable(s.string()),
  display: s.optionalNullable(s.string()),
  type: s.optionalNullable(s.string()),
  primary: s.optional(s.boolean()),
});
