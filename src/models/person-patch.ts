import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { personTypeSchema, type PersonType } from "./person-type.js";
import { teamSchema, type Team } from "./team.js";

/**
 * Selected person fields to update. Omitted fields are left unchanged; fields set to null are
 * cleared.
 */
export type PersonPatch = {
  /** First name */
  firstName?: string | null;
  /** Last name */
  lastName?: string | null;
  /** Primary email address */
  email?: string | null;
  /** Additional email addresses linked to this person */
  aliases?: string[] | null;
  /** Employee ID */
  employeeId?: string | null;
  /** A free-text employee type (e.g. full-time, part-time). Distinct from personType. */
  employeeType?: string | null;
  /**
   * Classifies the person: Employee, Contractor, ServiceAccount or External. Distinct from the
   * free-text employeeType.
   */
  personType?: PersonType;
  /** Job title */
  jobTitle?: string | null;
  /** A description of the person's location. A matching location is found or created. */
  location?: string | null;
  /** Cost center. A matching cost center is found or created. */
  costCenter?: string | null;
  /** (ISO format) Date the person joined the organization. Pass null to clear. */
  startDate?: Date | null;
  /**
   * (ISO format) Date the person left, or is due to leave, the organization. Pass null to clear.
   */
  leavingDate?: Date | null;
  /** The person's login name on the local domain, used by the Browser Extension Helper. */
  loginName?: string | null;
  /** Replace the person's team memberships by team ID. Mutually exclusive with teams. */
  teamIds?: string[] | null;
  /**
   * Replace the person's team memberships by team (ID or name). Mutually exclusive with teamIds.
   */
  teams?: Team[] | null;
  /** Set the line manager by email address. Mutually exclusive with lineManagerId. */
  lineManagerEmail?: string | null;
  /** Set the line manager by SaaS Manager person ID. Mutually exclusive with lineManagerEmail. */
  lineManagerId?: string | null;
};

export const personPatchSchema: Schema<PersonPatch> = s.object<PersonPatch>({
  firstName: s.optionalNullable(s.string()),
  lastName: s.optionalNullable(s.string()),
  email: s.optionalNullable(s.string()),
  aliases: s.optionalNullable(s.array(s.string())),
  employeeId: s.optionalNullable(s.string()),
  employeeType: s.optionalNullable(s.string()),
  personType: s.optional(s.lazy(() => personTypeSchema)),
  jobTitle: s.optionalNullable(s.string()),
  location: s.optionalNullable(s.string()),
  costCenter: s.optionalNullable(s.string()),
  startDate: s.optionalNullable(s.dateTime()),
  leavingDate: s.optionalNullable(s.dateTime()),
  loginName: s.optionalNullable(s.string()),
  teamIds: s.optionalNullable(s.array(s.string())),
  teams: s.optionalNullable(s.array(s.lazy(() => teamSchema))),
  lineManagerEmail: s.optionalNullable(s.string()),
  lineManagerId: s.optionalNullable(s.string()),
});
