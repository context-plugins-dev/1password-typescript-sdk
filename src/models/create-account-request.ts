import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountTypeSchema, type AccountType } from "./account-type.js";

/** The request body for creating a new partner billing account. */
export type CreateAccountRequest = {
  /**
   * The unique identifier for the customer's billing account, supplied by the partner. Can be up to
   * 200 characters with alphanumeric characters, hyphens, and periods.
   */
  accountUid: string;
  /**
   * The 1Password account type for the customer. Individual (I) or Family (F). Team and business
   * accounts are not supported.
   */
  accountType: AccountType;
  /** The domain the customer can use for their new or existing 1Password account. */
  domain: string;
  /**
   * The optional date and time to remove the customer's account from the partner billing service.
   * ISO 8601 format.
   */
  endsAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createAccountRequestProperties: s.Shape<CreateAccountRequest> = {
  accountUid: s.string(),
  accountType: accountTypeSchema,
  domain: s.string(),
  endsAt: s.optional(s.dateTime()),
  _keysMap: {
    accountUid: "account_uid",
    accountType: "account_type",
    endsAt: "ends_at",
  },
};

export const createAccountRequestInternalSchema: Schema<CreateAccountRequest> =
  s.object<CreateAccountRequest>(createAccountRequestProperties, { additionalProperties: s.json() });

export const createAccountRequestSchema: Schema<CreateAccountRequest> = s.lazySchema(() =>
  s.object<CreateAccountRequest>(
    {
      ...createAccountRequestProperties,
      accountUid: s.string().check(s.maxLength(200), s.pattern("^[A-Za-z0-9.\\-]+$")),
    },
    { additionalProperties: s.json() },
  ),
);
