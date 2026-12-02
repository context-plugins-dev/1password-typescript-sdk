import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { personValueTypeSchema, type PersonValueType } from "./person-value-type.js";

export type PersonInfoFlow = {
  id?: string;
  personType?: PersonValueType;
  name?: string;
  email?: string;
};

export const personInfoFlowSchema: Schema<PersonInfoFlow> = s.object<PersonInfoFlow>({
  id: s.optional(s.string()),
  personType: s.optional(s.lazy(() => personValueTypeSchema)),
  name: s.optional(s.string()),
  email: s.optional(s.string()),
});
