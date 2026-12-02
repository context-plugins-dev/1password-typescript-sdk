import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** A member of a role */
export type RoleMember = {
  /** The user's id */
  userId?: string | null;
  /** The user's name */
  name?: string | null;
  /** The user's e-mail address */
  email?: string | null;
};

export const roleMemberSchema: Schema<RoleMember> = s.object<RoleMember>({
  userId: s.optionalNullable(s.string()),
  name: s.optionalNullable(s.string()),
  email: s.optionalNullable(s.string()),
});
