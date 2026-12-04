import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { statusAppAccountSchema, type StatusAppAccount } from "./status-app-account.js";

/** An account (user) on an application */
export type AppAccount = {
  /** The account's unique ID */
  id?: string;
  /** The account holder's name */
  name?: string;
  /** The account's email address */
  email?: string;
  /** The account's status on the application */
  status?: StatusAppAccount;
  /** The timestamp of the account's last login */
  lastLoginDtm?: Date;
  /** Whether the account has been deleted */
  deleted?: boolean;
  /** The timestamp for when the account record was last modified */
  lastModifiedDtm?: Date;
};

export const appAccountSchema: Schema<AppAccount> = s.object<AppAccount>({
  id: s.optional(s.string()),
  name: s.optional(s.string()),
  email: s.optional(s.string()),
  status: s.optional(s.lazy(() => statusAppAccountSchema)),
  lastLoginDtm: s.optional(s.dateTime()),
  deleted: s.optional(s.boolean()),
  lastModifiedDtm: s.optional(s.dateTime()),
});
