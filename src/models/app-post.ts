import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { roleSchema, type Role } from "./role.js";
import { statusAppPostSchema, type StatusAppPost } from "./status-app-post.js";

/** The details used to create an application */
export type AppPost = {
  /**
   * The ID of the application in the global application catalog. Provide this or globalAppName
   * (exactly one).
   */
  globalAppId?: string | null;
  /**
   * The name of the application in the global application catalog. Provide this or globalAppId
   * (exactly one).
   */
  globalAppName?: string | null;
  /** Not used; supply vendorName instead. */
  vendorId?: string | null;
  /**
   * The vendor name. Required when globalAppName does not match a global application; a local
   * vendor is created.
   */
  vendorName?: string | null;
  /** The instance name, used to distinguish multiple instances of the same application */
  instanceName?: string | null;
  /** The application's status. Defaults to New. */
  status?: StatusAppPost | null;
  /** The application's owner roles and their members. Members are matched by ID, email or name. */
  roles?: Role[] | null;
  /** Custom field values, keyed by the field's lookup key */
  customFields?: Record<string, unknown> | null;
};

export const appPostSchema: Schema<AppPost> = s.object<AppPost>({
  globalAppId: s.optionalNullable(s.string()),
  globalAppName: s.optionalNullable(s.string()),
  vendorId: s.optionalNullable(s.string()),
  vendorName: s.optionalNullable(s.string()),
  instanceName: s.optionalNullable(s.string()),
  status: s.optionalNullable(s.lazy(() => statusAppPostSchema)),
  roles: s.optionalNullable(s.array(s.lazy(() => roleSchema))),
  customFields: s.optionalNullable(s.record(s.string(), s.unknown())),
});
