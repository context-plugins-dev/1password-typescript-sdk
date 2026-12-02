import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type PersonLinkValue = {
  href?: string | null;
  description?: string | null;
};

export const personLinkValueSchema: Schema<PersonLinkValue> = s.object<PersonLinkValue>({
  href: s.optionalNullable(s.string()),
  description: s.optionalNullable(s.string()),
});
