import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type FlowAppUser = {
  /** The application account's unique ID. */
  id?: string;
  /** The ID of the application the account belongs to. */
  appId?: string;
  /** The name of the application the account belongs to. */
  appName?: string;
  /** The instance name of the application, if it has one. */
  appInstanceName?: string;
  /** The ID of the SaaS Manager user the account is matched to. */
  userId?: string;
  /** The account's user name. */
  userName?: string;
  /** The account's email address. */
  userEmail?: string;
  /** The account's primary external ID, as held by the application. */
  primaryExternalId?: string;
  /** The account's primary external email address, as held by the application. */
  primaryExternalEmail?: string;
};

export const flowAppUserSchema: Schema<FlowAppUser> = s.object<FlowAppUser>({
  id: s.optional(s.string()),
  appId: s.optional(s.string()),
  appName: s.optional(s.string()),
  appInstanceName: s.optional(s.string()),
  userId: s.optional(s.string()),
  userName: s.optional(s.string()),
  userEmail: s.optional(s.string()),
  primaryExternalId: s.optional(s.string()),
  primaryExternalEmail: s.optional(s.string()),
});
