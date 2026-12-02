import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { personValueTypeSchema, type PersonValueType } from "./person-value-type.js";

export type PersonPersonValue = {
  id?: string | null;
  personType?: PersonValueType;
  name?: string | null;
  email?: string | null;
  externalId?: string | null;
};

export const personPersonValueSchema: Schema<PersonPersonValue> = s.object<PersonPersonValue>({
  id: s.optionalNullable(s.string()),
  personType: s.optional(s.lazy(() => personValueTypeSchema)),
  name: s.optionalNullable(s.string()),
  email: s.optionalNullable(s.string()),
  externalId: s.optionalNullable(s.string()),
});
