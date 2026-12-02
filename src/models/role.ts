import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { roleMemberSchema, type RoleMember } from "./role-member.js";

/** A role */
export type Role = {
  /** The role name */
  name?: string;
  /** Users who possess this role */
  members?: RoleMember[];
};

export const roleSchema: Schema<Role> = s.object<Role>({
  name: s.optional(s.string()),
  members: s.optional(s.array(s.lazy(() => roleMemberSchema))),
});
