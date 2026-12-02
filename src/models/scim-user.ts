import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { scimAddressSchema, type ScimAddress } from "./scim-address.js";
import { scimEmailSchema, type ScimEmail } from "./scim-email.js";
import { scimEntitlementSchema, type ScimEntitlement } from "./scim-entitlement.js";
import { scimNameSchema, type ScimName } from "./scim-name.js";
import { scimPhoneNumberSchema, type ScimPhoneNumber } from "./scim-phone-number.js";
import { scimPhotoSchema, type ScimPhoto } from "./scim-photo.js";
import { scimRefSchema, type ScimRef } from "./scim-ref.js";
import { scimRoleSchema, type ScimRole } from "./scim-role.js";
import { scimUserMetadataSchema, type ScimUserMetadata } from "./scim-user-metadata.js";
import { scimx509CertificateSchema, type Scimx509Certificate } from "./scimx509-certificate.js";

export type ScimUser = {
  schemas?: string[];
  /**
   * Unique identifier for the user, typically their email address. Required; must belong to a
   * domain verified for your organization. Immutable once set.
   */
  userName?: string | null;
  /** The components of the user's name. */
  name?: ScimName;
  /** The user's display name (derived from their name on output). Server-controlled. */
  displayName?: string | null;
  /** Accepted for SCIM compatibility but ignored (not stored or returned). */
  nickName?: string | null;
  /** Accepted for SCIM compatibility but ignored (not stored or returned). */
  profileUrl?: string | null;
  /** The user's job title, e.g. "Vice President". */
  title?: string | null;
  /** Accepted for SCIM compatibility but ignored (not stored or returned). */
  userType?: string | null;
  /** The user's preferred language; mirrors locale on output. Set locale instead. */
  preferredLanguage?: string | null;
  /** The user's default locale, e.g. "en-US", used for localizing currency, dates and numbers. */
  locale?: string | null;
  /** The user's time zone in IANA ("Olson") format, e.g. "America/Los_Angeles". */
  timezone?: string | null;
  /** Whether the user is active. `false` suspends the user's SaaS Manager access. */
  active?: boolean;
  /** A password for the user. Write-only; accepted for SCIM compatibility but never returned. */
  password?: string | null;
  /** Email addresses for the user. */
  emails?: ScimEmail[] | null;
  /** Phone numbers for the user. Only the first value is stored. */
  phoneNumbers?: ScimPhoneNumber[] | null;
  /** Accepted for SCIM compatibility but ignored (not stored or returned). */
  photos?: ScimPhoto[] | null;
  /**
   * A physical mailing address. Accepted for SCIM compatibility but ignored (not stored or
   * returned).
   */
  addresses?: ScimAddress[] | null;
  /**
   * Groups the user belongs to. Accepted for SCIM compatibility but ignored (not stored or
   * returned).
   */
  groups?: ScimRef[] | null;
  /**
   * Entitlements held by the user. Accepted for SCIM compatibility but ignored (not stored or
   * returned).
   */
  entitlements?: ScimEntitlement[] | null;
  /**
   * The SaaS Manager roles assigned to the user. Each role's `value` must match an existing role
   * name.
   */
  roles?: ScimRole[] | null;
  /** Accepted for SCIM compatibility but ignored (not stored or returned). */
  x509Certificates?: Scimx509Certificate[] | null;
  /** The service-provider-assigned SCIM resource ID. Server-controlled; ignored on requests. */
  id?: string | null;
  /** An identifier for the resource as defined by the provisioning client. */
  externalId?: string | null;
  /**
   * Resource metadata (created/last-modified timestamps, resource type, location).
   * Server-controlled; ignored on requests.
   */
  meta?: ScimUserMetadata;
};

export const scimUserSchema: Schema<ScimUser> = s.object<ScimUser>({
  schemas: s.optional(s.array(s.string())),
  userName: s.optionalNullable(s.string()),
  name: s.optional(s.lazy(() => scimNameSchema)),
  displayName: s.optionalNullable(s.string()),
  nickName: s.optionalNullable(s.string()),
  profileUrl: s.optionalNullable(s.string()),
  title: s.optionalNullable(s.string()),
  userType: s.optionalNullable(s.string()),
  preferredLanguage: s.optionalNullable(s.string()),
  locale: s.optionalNullable(s.string()),
  timezone: s.optionalNullable(s.string()),
  active: s.optional(s.boolean()),
  password: s.optionalNullable(s.string()),
  emails: s.optionalNullable(s.array(s.lazy(() => scimEmailSchema))),
  phoneNumbers: s.optionalNullable(s.array(s.lazy(() => scimPhoneNumberSchema))),
  photos: s.optionalNullable(s.array(s.lazy(() => scimPhotoSchema))),
  addresses: s.optionalNullable(s.array(s.lazy(() => scimAddressSchema))),
  groups: s.optionalNullable(s.array(s.lazy(() => scimRefSchema))),
  entitlements: s.optionalNullable(s.array(s.lazy(() => scimEntitlementSchema))),
  roles: s.optionalNullable(s.array(s.lazy(() => scimRoleSchema))),
  x509Certificates: s.optionalNullable(s.array(s.lazy(() => scimx509CertificateSchema))),
  id: s.optionalNullable(s.string()),
  externalId: s.optionalNullable(s.string()),
  meta: s.optional(s.lazy(() => scimUserMetadataSchema)),
});
