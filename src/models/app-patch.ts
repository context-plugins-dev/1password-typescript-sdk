import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { compactVendorSchema, type CompactVendor } from "./compact-vendor.js";
import { licenseSchema, type License } from "./license.js";
import { roleSchema, type Role } from "./role.js";
import { statusAppPatchSchema, type StatusAppPatch } from "./status-app-patch.js";
import { userInfoSchema, type UserInfo } from "./user-info.js";

/**
 * Selected application fields to update. Omitted fields are left unchanged; fields set to null are
 * cleared.
 */
export type AppPatch = {
  /** The application's unique ID */
  id?: string | null;
  /** The application name (read-only; derived from the underlying global application) */
  name?: string | null;
  /** The instance name, used to distinguish multiple instances of the same application */
  instanceName?: string | null;
  /**
   * The application's status, e.g. New, InReview, Managed, Accepted, Ignored, PlanToClose, Closed
   */
  status?: StatusAppPatch | null;
  /** Replace the application's owner roles. Members are matched by ID, email or name. */
  roles?: Role[] | null;
  /** Optional OAuth access risk level: Low, Medium or High */
  riskLevel?: string | null;
  /** The application's vendor */
  vendor?: CompactVendor;
  /** The application's license plans */
  licenses?: License[] | null;
  /** Custom field values to set, keyed by the field's lookup key */
  customFields?: Record<string, unknown> | null;
  /** The user that created the application record */
  createdBy?: UserInfo;
  /** The timestamp for when the application record was created */
  createdDtm?: Date | null;
  /** The user that last modified the application record */
  lastModifiedBy?: UserInfo;
  /** The timestamp for when the application record was last modified */
  lastModifiedDtm?: Date | null;
};

export const appPatchSchema: Schema<AppPatch> = s.object<AppPatch>({
  id: s.optionalNullable(s.string()),
  name: s.optionalNullable(s.string()),
  instanceName: s.optionalNullable(s.string()),
  status: s.optionalNullable(s.lazy(() => statusAppPatchSchema)),
  roles: s.optionalNullable(s.array(s.lazy(() => roleSchema))),
  riskLevel: s.optionalNullable(s.string()),
  vendor: s.optional(s.lazy(() => compactVendorSchema)),
  licenses: s.optionalNullable(s.array(s.lazy(() => licenseSchema))),
  customFields: s.optionalNullable(s.record(s.string(), s.unknown())),
  createdBy: s.optional(s.lazy(() => userInfoSchema)),
  createdDtm: s.optionalNullable(s.dateTime()),
  lastModifiedBy: s.optional(s.lazy(() => userInfoSchema)),
  lastModifiedDtm: s.optionalNullable(s.dateTime()),
});
