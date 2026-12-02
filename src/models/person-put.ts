import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { addressDetailsSchema, type AddressDetails } from "./address-details.js";
import { personCustomFieldValueSchema, type PersonCustomFieldValue } from "./person-custom-field-value.js";
import { personInfoSchema, type PersonInfo } from "./person-info.js";
import { personStatusSchema, type PersonStatus } from "./person-status.js";
import { personTypeSchema, type PersonType } from "./person-type.js";
import { teamSchema, type Team } from "./team.js";
import { userInfoSchema, type UserInfo } from "./user-info.js";

/** The details used to create or replace a person */
export type PersonPut = {
  /**
   * The person's SaaS Manager ID. May be supplied here instead of in the route; must match the
   * route id if both are given.
   */
  id?: string | null;
  /** Team memberships by team ID. Mutually exclusive with teams. */
  teamIds?: string[] | null;
  /**
   * Set the line manager by email address. Mutually exclusive with lineManager and lineManagerId.
   */
  lineManagerEmail?: string | null;
  /**
   * Set the line manager by SaaS Manager person ID. Mutually exclusive with lineManager and
   * lineManagerEmail.
   */
  lineManagerId?: string | null;
  /** A free-text employee type (e.g. full-time, part-time). Distinct from personType. */
  employeeType?: string | null;
  /**
   * Classifies the person: Employee, Contractor, ServiceAccount or External. Distinct from the
   * free-text employeeType.
   */
  personType?: PersonType;
  /** Email addresses linked to this person */
  aliases?: string[] | null;
  /** The user's logon name (from integrations) */
  userName?: string | null;
  /** First name */
  firstName?: string | null;
  /** Last name */
  lastName?: string | null;
  /** Primary email address */
  email?: string | null;
  /** Job title */
  jobTitle?: string | null;
  /** The location's unique identifier (derived from location) */
  locationId?: string | null;
  /** A description of the user's location. A matching location is found or created when set. */
  location?: string | null;
  /** The user's country (derived from location) */
  locationCountryCode?: string | null;
  /**
   * The IANA time zone name of the user's location, e.g. `America/New_York` (derived from location)
   */
  locationTimezone?: string | null;
  /** The ID of the cost center (derived from costCenter) */
  costCenterId?: string | null;
  /** Cost center. A matching cost center is found or created when set. */
  costCenter?: string | null;
  /**
   * The organizational unit, sourced from directory integrations (e.g. Google Workspace, Active
   * Directory).
   */
  organizationalUnit?: string | null;
  /**
   * The person's login name on the local domain. Used in conjunction with the SaaS Manager Browser
   * Extension Helper to determine the identity of the logged in user.
   */
  loginName?: string | null;
  /** The person's IANA time zone name, e.g. `America/New_York` */
  timezone?: string | null;
  /** Employee ID */
  employeeId?: string | null;
  /** Phone number */
  phoneNumber?: string | null;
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
  teams?: Team[] | null;
  /** Custom field values */
  customFields?: Record<string, PersonCustomFieldValue> | null;
  /** (ISO format) Date that the person joined the organization. Passing null clears the date. */
  startDate?: Date | null;
  /**
   * (ISO format) Date that the person left the organization or is due to lave. Passing null clears
   * the date.
   */
  leavingDate?: Date | null;
  /** The user that created the person record */
  createdBy?: UserInfo;
  /** The timestamp for when the person record was created */
  createdDtm?: Date | null;
  /** The user that last modified the person record */
  lastModifiedBy?: UserInfo;
  /** The timestamp for when the person record was last modified */
  lastModifiedDtm?: Date | null;
};

export const personPutSchema: Schema<PersonPut> = s.object<PersonPut>({
  id: s.optionalNullable(s.string()),
  teamIds: s.optionalNullable(s.array(s.string())),
  lineManagerEmail: s.optionalNullable(s.string()),
  lineManagerId: s.optionalNullable(s.string()),
  employeeType: s.optionalNullable(s.string()),
  personType: s.optional(s.lazy(() => personTypeSchema)),
  aliases: s.optionalNullable(s.array(s.string())),
  userName: s.optionalNullable(s.string()),
  firstName: s.optionalNullable(s.string()),
  lastName: s.optionalNullable(s.string()),
  email: s.optionalNullable(s.string()),
  jobTitle: s.optionalNullable(s.string()),
  locationId: s.optionalNullable(s.string()),
  location: s.optionalNullable(s.string()),
  locationCountryCode: s.optionalNullable(s.string()),
  locationTimezone: s.optionalNullable(s.string()),
  costCenterId: s.optionalNullable(s.string()),
  costCenter: s.optionalNullable(s.string()),
  organizationalUnit: s.optionalNullable(s.string()),
  loginName: s.optionalNullable(s.string()),
  timezone: s.optionalNullable(s.string()),
  employeeId: s.optionalNullable(s.string()),
  phoneNumber: s.optionalNullable(s.string()),
  status: s.optional(s.lazy(() => personStatusSchema)),
  personalAddress: s.optional(s.lazy(() => addressDetailsSchema)),
  lineManager: s.optional(s.lazy(() => personInfoSchema)),
  teams: s.optionalNullable(s.array(s.lazy(() => teamSchema))),
  customFields: s.optionalNullable(
    s.record(
      s.string(),
      s.lazy(() => personCustomFieldValueSchema),
    ),
  ),
  startDate: s.optionalNullable(s.dateTime()),
  leavingDate: s.optionalNullable(s.dateTime()),
  createdBy: s.optional(s.lazy(() => userInfoSchema)),
  createdDtm: s.optionalNullable(s.dateTime()),
  lastModifiedBy: s.optional(s.lazy(() => userInfoSchema)),
  lastModifiedDtm: s.optionalNullable(s.dateTime()),
});
