import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountTypeAccountSchema, type AccountTypeAccount } from "./account-type-account.js";
import { statusSchema, type Status } from "./status.js";

/** Represents a partner billing account for a 1Password customer. */
export type Account = {
  /** The unique identifier for the customer's billing account. */
  accountUid?: string;
  /** The 1Password account type. I for individual, F for family. */
  accountType?: AccountTypeAccount;
  /** The domain associated with the customer's 1Password account. */
  domain?: string;
  /** The current status of the partner billing account. */
  status?: Status;
  /**
   * The unique activation token used to link the customer's 1Password account with their partner
   * billing account. Append this to a 1Password partnership redemption link.
   */
  activationToken?: string;
  /**
   * The date and time the customer's account is scheduled to be removed from the partner billing
   * service.
   */
  endsAt?: Date;
  /** The date and time the billing account was created. */
  createdAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountSchema: Schema<Account> = s.object<Account>(
  {
    accountUid: s.optional(s.string()),
    accountType: s.optional(s.lazy(() => accountTypeAccountSchema)),
    domain: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusSchema)),
    activationToken: s.optional(s.string()),
    endsAt: s.optional(s.dateTime()),
    createdAt: s.optional(s.dateTime()),
    _keysMap: {
      accountUid: "account_uid",
      accountType: "account_type",
      activationToken: "activation_token",
      endsAt: "ends_at",
      createdAt: "created_at",
    },
  },
  { additionalProperties: s.json() },
);
