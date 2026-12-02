import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { addressDetailsSchema, type AddressDetails } from "./address-details.js";
import { personCustomFieldValueSchema, type PersonCustomFieldValue } from "./person-custom-field-value.js";
import { personInfoSchema, type PersonInfo } from "./person-info.js";
import { personStatusSchema, type PersonStatus } from "./person-status.js";
import { personTypeSchema, type PersonType } from "./person-type.js";
import { teamSchema, type Team } from "./team.js";
import { userInfoSchema, type UserInfo } from "./user-info.js";

/** A SaaS Manager person */
export type Person = {
  /** The person's unique ID */
  id?: string;
  /** A free-text employee type (e.g. full-time, part-time). Distinct from personType. */
  employeeType?: string;
  /**
   * Classifies the person: Employee, Contractor, ServiceAccount or External. Distinct from the
   * free-text employeeType.
   */
  personType?: PersonType;
  /** Email addresses linked to this person */
  aliases?: string[];
  /** The user's logon name (from integrations) */
  userName?: string;
  /** First name */
  firstName?: string;
  /** Last name */
  lastName?: string;
  /** Primary email address */
  email?: string;
  /** Job title */
  jobTitle?: string;
  /** The location's unique identifier (derived from location) */
  locationId?: string;
  /** A description of the user's location. A matching location is found or created when set. */
  location?: string;
  /** The user's country (derived from location) */
  locationCountryCode?: string;
  /**
   * The IANA time zone name of the user's location, e.g. `America/New_York` (derived from location)
   */
  locationTimezone?: string;
  /** The ID of the cost center (derived from costCenter) */
  costCenterId?: string;
  /** Cost center. A matching cost center is found or created when set. */
  costCenter?: string;
  /**
   * The organizational unit, sourced from directory integrations (e.g. Google Workspace, Active
   * Directory).
   */
  organizationalUnit?: string;
  /**
   * The person's login name on the local domain. Used in conjunction with the SaaS Manager Browser
   * Extension Helper to determine the identity of the logged in user.
   */
  loginName?: string;
  /** The person's IANA time zone name, e.g. `America/New_York` */
  timezone?: string;
  /** Employee ID */
  employeeId?: string;
  /** Phone number */
  phoneNumber?: string;
  /** Status (new, terminated, etc) */
  status?: PersonStatus;
  /** Home address */
  personalAddress?: AddressDetails;
  /**
   * The person's line manager. On input, set it by the line manager's id or email (other fields are
   * ignored); alternatively use lineManagerId or lineManagerEmail. These three forms are mutually
   * exclusive.
   */
  lineManager?: PersonInfo;
  /**
   * The teams the person belongs to. When creating or replacing, supply teams by ID, or by name (a
   * team is created if the name is not found); mutually exclusive with teamIds.
   */
  teams?: Team[];
  /** Custom field values */
  customFields?: Record<string, PersonCustomFieldValue>;
  /** (ISO format) Date that the person joined the organization. Passing null clears the date. */
  startDate?: Date;
  /**
   * (ISO format) Date that the person left the organization or is due to lave. Passing null clears
   * the date.
   */
  leavingDate?: Date;
  /** The user that created the person record */
  createdBy?: UserInfo;
  /** The timestamp for when the person record was created */
  createdDtm?: Date;
  /** The user that last modified the person record */
  lastModifiedBy?: UserInfo;
  /** The timestamp for when the person record was last modified */
  lastModifiedDtm?: Date;
};

export const personSchema: Schema<Person> = s.object<Person>({
  id: s.optional(s.string()),
  employeeType: s.optional(s.string()),
  personType: s.optional(s.lazy(() => personTypeSchema)),
  aliases: s.optional(s.array(s.string())),
  userName: s.optional(s.string()),
  firstName: s.optional(s.string()),
  lastName: s.optional(s.string()),
  email: s.optional(s.string()),
  jobTitle: s.optional(s.string()),
  locationId: s.optional(s.string()),
  location: s.optional(s.string()),
  locationCountryCode: s.optional(s.string()),
  locationTimezone: s.optional(s.string()),
  costCenterId: s.optional(s.string()),
  costCenter: s.optional(s.string()),
  organizationalUnit: s.optional(s.string()),
  loginName: s.optional(s.string()),
  timezone: s.optional(s.string()),
  employeeId: s.optional(s.string()),
  phoneNumber: s.optional(s.string()),
  status: s.optional(s.lazy(() => personStatusSchema)),
  personalAddress: s.optional(s.lazy(() => addressDetailsSchema)),
  lineManager: s.optional(s.lazy(() => personInfoSchema)),
  teams: s.optional(s.array(s.lazy(() => teamSchema))),
  customFields: s.optional(
    s.record(
      s.string(),
      s.lazy(() => personCustomFieldValueSchema),
    ),
  ),
  startDate: s.optional(s.dateTime()),
  leavingDate: s.optional(s.dateTime()),
  createdBy: s.optional(s.lazy(() => userInfoSchema)),
  createdDtm: s.optional(s.dateTime()),
  lastModifiedBy: s.optional(s.lazy(() => userInfoSchema)),
  lastModifiedDtm: s.optional(s.dateTime()),
});
