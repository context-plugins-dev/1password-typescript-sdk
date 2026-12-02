import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { accountSchema, type Account } from "../models/account.js";
import {
  createAccountRequestInternalSchema,
  type CreateAccountRequest,
} from "../models/create-account-request.js";
import { errorSchema, type Error } from "../models/error.js";
import { updateAccountRequestSchema, type UpdateAccountRequest } from "../models/update-account-request.js";
import type { Servers } from "../servers.js";

/**
 * Operations for managing partner billing accounts for customers, including creating, retrieving,
 * updating, and deleting billing accounts.
 */
export class Accounts {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * 1Password Create a Partner Billing Account
   *
   * @remarks
   * Creates a new third-party partner billing account for a customer through the partner billing
   * service. Returns the activation token used to create a partner billing link for the customer to
   * complete provisioning. Append the activation token to a 1Password partnership redemption link
   * to create the customer's partner billing link.
   *
   * @returns Successfully created partner billing account
   *
   * @throws {@link Accounts.CreatePartnerAccountError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createPartnerAccount(
    request: Accounts.CreatePartnerAccountRequest,
    options?: RequestOptions,
  ): ApiPromise<Account, Accounts.CreatePartnerAccountError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/partners/accounts"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: createAccountRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: accountSchema },
        errorFactory: Accounts.CreatePartnerAccountError,
      },
      options,
    );
  }

  /**
   * 1Password Delete a Partner Billing Account
   *
   * @remarks
   * Deactivates and removes a customer's third-party billing account from the partner billing
   * service. After deletion, GET requests will no longer return account information for the
   * customer account UID.
   *
   * @returns Successfully deleted the partner billing account
   *
   * @throws {@link Accounts.DeletePartnerAccountError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deletePartnerAccount(
    request: Accounts.DeletePartnerAccountRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Accounts.DeletePartnerAccountError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/partners/accounts/{accountUid}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "accountUid", value: request.accountUid, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Accounts.DeletePartnerAccountError,
      },
      options,
    );
  }

  /**
   * 1Password Get Partner Billing Account Details
   *
   * @remarks
   * Returns details about a customer's partner billing account, including the account type, domain,
   * status, activation token, and scheduled end date if applicable.
   *
   * @returns Successfully retrieved account details
   *
   * @throws {@link Accounts.GetPartnerAccountError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPartnerAccount(
    request: Accounts.GetPartnerAccountRequest,
    options?: RequestOptions,
  ): ApiPromise<Account, Accounts.GetPartnerAccountError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/partners/accounts/{accountUid}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "accountUid", value: request.accountUid, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: accountSchema },
        errorFactory: Accounts.GetPartnerAccountError,
      },
      options,
    );
  }

  /**
   * 1Password Update a Partner Billing Account
   *
   * @remarks
   * Updates the date and time a customer's billing account is scheduled to be removed from the
   * partner billing service. Use this endpoint to extend or shorten the billing period for a
   * customer.
   *
   * @returns Successfully updated account
   *
   * @throws {@link Accounts.UpdatePartnerAccountError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updatePartnerAccount(
    request: Accounts.UpdatePartnerAccountRequest,
    options?: RequestOptions,
  ): ApiPromise<Account, Accounts.UpdatePartnerAccountError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/partners/accounts/{accountUid}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "accountUid", value: request.accountUid, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: updateAccountRequestSchema },
      },
      {
        success: { kind: "json", schema: accountSchema },
        errorFactory: Accounts.UpdatePartnerAccountError,
      },
      options,
    );
  }
}

export namespace Accounts {
  export type CreatePartnerAccountRequest = {
    body: CreateAccountRequest;
  };

  export class CreatePartnerAccountError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreatePartnerAccountError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 409, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type DeletePartnerAccountRequest = {
    /**
     * The unique identifier for the customer's billing account, supplied by the partner. Can be up
     * to 200 characters long with alphanumeric characters (A-Z, a-z, 0-9), hyphens, and periods.
     */
    accountUid: string;
  };

  export const deletePartnerAccountRequestSchema: Schema<DeletePartnerAccountRequest> = s.lazySchema(() =>
    s.object<DeletePartnerAccountRequest>({
      accountUid: s.string().check(s.maxLength(200), s.pattern("^[A-Za-z0-9.\\-]+$")),
    }),
  );

  export class DeletePartnerAccountError extends ApiError {
    declare readonly payload: Declared<"error", Error> | Declared<"error2", Error> | Undeclared;

    static readonly errors: ErrorDecoders<DeletePartnerAccountError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error2", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetPartnerAccountRequest = {
    /**
     * The unique identifier for the customer's billing account, supplied by the partner. Can be up
     * to 200 characters long with alphanumeric characters (A-Z, a-z, 0-9), hyphens, and periods.
     */
    accountUid: string;
  };

  export const getPartnerAccountRequestSchema: Schema<GetPartnerAccountRequest> = s.lazySchema(() =>
    s.object<GetPartnerAccountRequest>({
      accountUid: s.string().check(s.maxLength(200), s.pattern("^[A-Za-z0-9.\\-]+$")),
    }),
  );

  export class GetPartnerAccountError extends ApiError {
    declare readonly payload: Declared<"error", Error> | Declared<"error2", Error> | Undeclared;

    static readonly errors: ErrorDecoders<GetPartnerAccountError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error2", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type UpdatePartnerAccountRequest = {
    /**
     * The unique identifier for the customer's billing account, supplied by the partner. Can be up
     * to 200 characters long with alphanumeric characters (A-Z, a-z, 0-9), hyphens, and periods.
     */
    accountUid: string;
    body: UpdateAccountRequest;
  };

  export const updatePartnerAccountRequestSchema: Schema<UpdatePartnerAccountRequest> = s.lazySchema(() =>
    s.object<UpdatePartnerAccountRequest>({
      accountUid: s.string().check(s.maxLength(200), s.pattern("^[A-Za-z0-9.\\-]+$")),
      body: updateAccountRequestSchema,
    }),
  );

  export class UpdatePartnerAccountError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdatePartnerAccountError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
