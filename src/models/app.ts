import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { appLinksSchema, type AppLinks } from "./app-links.js";
import { compactVendorSchema, type CompactVendor } from "./compact-vendor.js";
import { licenseSchema, type License } from "./license.js";
import { roleSchema, type Role } from "./role.js";
import {
  statusSaaSManagerApplicationsApiSchema,
  type StatusSaaSManagerApplicationsApi,
} from "./status-saa-smanager-applications-api.js";
import { tagSchema, type Tag } from "./tag.js";
import { userInfoSchema, type UserInfo } from "./user-info.js";

/** An application */
export type App = {
  /** The application's unique ID */
  id?: string;
  /** The application name */
  name?: string;
  /** A description of the application */
  description?: string;
  /** The instance name, used to distinguish multiple instances of the same application */
  instanceName?: string;
  /** The application's status in SaaS Manager. */
  status?: StatusSaaSManagerApplicationsApi;
  /** Optional OAuth access risk level: Low, Medium or High */
  riskLevel?: string;
  /** The application's vendor */
  vendor?: CompactVendor;
  /** The application's license plans */
  licenses?: License[];
  /**
   * Custom field values, keyed by the field's lookup key. Each value is the field's value directly:
   * a string (text/single-select), a number, an ISO-8601 date, or an array of strings
   * (multi-select).
   */
  customFields?: Record<string, unknown>;
  /** The user that created the application record */
  createdBy?: UserInfo;
  /** The timestamp for when the application record was created */
  createdDtm?: Date;
  /** Whether the application has been deleted */
  deleted?: boolean;
  /** The timestamp for when the application record was last modified */
  lastModifiedDtm?: Date;
  /** The application's owner roles and their members */
  roles?: Role[];
  /** Whether the application is recognised in the global application catalog */
  isGlobal?: boolean;
  /** The application's primary category */
  mainCategory?: Tag;
  /** The application's additional categories */
  otherCategories?: Tag[];
  /** The application's domains */
  domains?: string[];
  /** A URL for the application's logo */
  logoUrl?: string;
  /** The application's single sign-on URL */
  signOnUrl?: string;
  /** Links to pages containing application details */
  links?: AppLinks;
};

export const appSchema: Schema<App> = s.object<App>({
  id: s.optional(s.string()),
  name: s.optional(s.string()),
  description: s.optional(s.string()),
  instanceName: s.optional(s.string()),
  status: s.optional(s.lazy(() => statusSaaSManagerApplicationsApiSchema)),
  riskLevel: s.optional(s.string()),
  vendor: s.optional(s.lazy(() => compactVendorSchema)),
  licenses: s.optional(s.array(s.lazy(() => licenseSchema))),
  customFields: s.optional(s.record(s.string(), s.unknown())),
  createdBy: s.optional(s.lazy(() => userInfoSchema)),
  createdDtm: s.optional(s.dateTime()),
  deleted: s.optional(s.boolean()),
  lastModifiedDtm: s.optional(s.dateTime()),
  roles: s.optional(s.array(s.lazy(() => roleSchema))),
  isGlobal: s.optional(s.boolean()),
  mainCategory: s.optional(s.lazy(() => tagSchema)),
  otherCategories: s.optional(s.array(s.lazy(() => tagSchema))),
  domains: s.optional(s.array(s.string())),
  logoUrl: s.optional(s.string()),
  signOnUrl: s.optional(s.string()),
  links: s.optional(s.lazy(() => appLinksSchema)),
});
