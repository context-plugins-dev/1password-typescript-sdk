import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type UserInfoFlow = {
  userId?: string;
  name?: string;
  email?: string;
};

export const userInfoFlowSchema: Schema<UserInfoFlow> = s.object<UserInfoFlow>({
  userId: s.optional(s.string()),
  name: s.optional(s.string()),
  email: s.optional(s.string()),
});
