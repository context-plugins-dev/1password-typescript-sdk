import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type UserInfo = {
  userId?: string | null;
  name?: string | null;
  email?: string | null;
};

export const userInfoSchema: Schema<UserInfo> = s.object<UserInfo>({
  userId: s.optionalNullable(s.string()),
  name: s.optionalNullable(s.string()),
  email: s.optionalNullable(s.string()),
});
