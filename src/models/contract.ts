import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { appLicensePaymentMethodSchema, type AppLicensePaymentMethod } from "./app-license-payment-method.js";
import { contractDocumentSchema, type ContractDocument } from "./contract-document.js";
import { contractLineItemSchema, type ContractLineItem } from "./contract-line-item.js";
import { contractTypeSchema, type ContractType } from "./contract-type.js";
import { userInfoSchema, type UserInfo } from "./user-info.js";

/** A contract */
export type Contract = {
  /** The contract's SaaS Manager ID. Supply to update an existing contract. */
  id?: string | null;
  /** Your own external ID for the contract. Supply to match an existing contract on update. */
  externalId?: string | null;
  /** A reference for the contract, e.g. a PO number */
  ref?: string | null;
  /** The contract type */
  type?: ContractType;
  /** The vendor name */
  vendorName?: string | null;
  /** (ISO format) The contract's start date */
  startDate?: Date | null;
  /** (ISO format) The agreement date. Defaults to now on creation. */
  agreementDate?: Date | null;
  /** (ISO format) The renewal date */
  renewalDate?: Date | null;
  /** Whether the contract is a rolling contract */
  isRolling?: boolean | null;
  /** The number of days' notice required to terminate the contract */
  terminationNoticeDays?: number | null;
  /** Whether the contract renews automatically */
  isAutomaticRenewal?: boolean | null;
  /** Notes about the contract */
  notes?: string | null;
  /** The payment method */
  paymentMethod?: AppLicensePaymentMethod;
  /** The email address of the contract's business owner */
  businessOwnerEmail?: string | null;
  /** The contract's line items */
  lineItems?: ContractLineItem[] | null;
  /** Documents linked to the contract */
  documents?: ContractDocument[] | null;
  /** The user that created the contract record */
  createdBy?: UserInfo;
  /** The timestamp for when the contract record was created */
  createdDtm?: Date | null;
  /** The user that last modified the contract record */
  lastModifiedBy?: UserInfo;
  /** The timestamp for when the contract record was last modified */
  lastModifiedDtm?: Date | null;
};

export const contractSchema: Schema<Contract> = s.object<Contract>({
  id: s.optionalNullable(s.string()),
  externalId: s.optionalNullable(s.string()),
  ref: s.optionalNullable(s.string()),
  type: s.optional(s.lazy(() => contractTypeSchema)),
  vendorName: s.optionalNullable(s.string()),
  startDate: s.optionalNullable(s.dateTime()),
  agreementDate: s.optionalNullable(s.dateTime()),
  renewalDate: s.optionalNullable(s.dateTime()),
  isRolling: s.optionalNullable(s.boolean()),
  terminationNoticeDays: s.optionalNullable(s.int()),
  isAutomaticRenewal: s.optionalNullable(s.boolean()),
  notes: s.optionalNullable(s.string()),
  paymentMethod: s.optional(s.lazy(() => appLicensePaymentMethodSchema)),
  businessOwnerEmail: s.optionalNullable(s.string()),
  lineItems: s.optionalNullable(s.array(s.lazy(() => contractLineItemSchema))),
  documents: s.optionalNullable(s.array(s.lazy(() => contractDocumentSchema))),
  createdBy: s.optional(s.lazy(() => userInfoSchema)),
  createdDtm: s.optionalNullable(s.dateTime()),
  lastModifiedBy: s.optional(s.lazy(() => userInfoSchema)),
  lastModifiedDtm: s.optionalNullable(s.dateTime()),
});
