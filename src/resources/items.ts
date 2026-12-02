import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  error1PasswordConnectServerActivityApiSchema,
  type Error1PasswordConnectServerActivityApi,
} from "../models/error1-password-connect-server-activity-api.js";
import { fullItemInternalSchema, type FullItem } from "../models/full-item.js";
import {
  item1PasswordConnectServerItemsApiInternalSchema,
  type Item1PasswordConnectServerItemsApi,
} from "../models/item1-password-connect-server-items-api.js";
import { jsonPatchSchema, type JsonPatch } from "../models/json-patch.js";
import type { Servers } from "../servers.js";

/**
 * Operations for creating, reading, updating, and deleting items within vaults.
 */
export class Items {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * 1Password Create a New Item
   *
   * @remarks
   * Creates a new item in the specified vault. The request body must include a FullItem object
   * containing the information needed to create the item, including the vault reference, category,
   * title, and fields.
   *
   * @returns Successfully created item
   *
   * @throws {@link Items.CreateItemError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createItem(
    request: Items.CreateItemRequest,
    options?: RequestOptions,
  ): ApiPromise<FullItem, Items.CreateItemError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default1PasswordConnectServerActivityApi("/v1/vaults/{vaultUuid}/items"),
        auth: this.#auth.bearerAuth1PasswordConnectServerActivityApi,
        pathParams: [{ name: "vaultUuid", value: request.vaultUuid, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: fullItemInternalSchema },
      },
      {
        success: { kind: "json", schema: fullItemInternalSchema },
        errorFactory: Items.CreateItemError,
      },
      options,
    );
  }

  /**
   * 1Password Delete an Item
   *
   * @remarks
   * Permanently deletes an item identified by its UUID from the specified vault. This action cannot
   * be undone.
   *
   * @returns Successfully deleted item
   *
   * @throws {@link Items.DeleteItemError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteItem(
    request: Items.DeleteItemRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Items.DeleteItemError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default1PasswordConnectServerActivityApi(
          "/v1/vaults/{vaultUuid}/items/{itemUuid}",
        ),
        auth: this.#auth.bearerAuth1PasswordConnectServerActivityApi,
        pathParams: [
          { name: "vaultUuid", value: request.vaultUuid, schema: s.string() },
          { name: "itemUuid", value: request.itemUuid, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Items.DeleteItemError,
      },
      options,
    );
  }

  /**
   * 1Password Get Item Details
   *
   * @remarks
   * Returns the full details of an item identified by its UUID within the specified vault. This
   * includes all fields, sections, URLs, and associated metadata.
   *
   * @returns Successfully retrieved item details
   *
   * @throws {@link Items.GetItemByIdError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getItemById(
    request: Items.GetItemByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<FullItem, Items.GetItemByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default1PasswordConnectServerActivityApi(
          "/v1/vaults/{vaultUuid}/items/{itemUuid}",
        ),
        auth: this.#auth.bearerAuth1PasswordConnectServerActivityApi,
        pathParams: [
          { name: "vaultUuid", value: request.vaultUuid, schema: s.string() },
          { name: "itemUuid", value: request.itemUuid, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: fullItemInternalSchema },
        errorFactory: Items.GetItemByIdError,
      },
      options,
    );
  }

  /**
   * 1Password List Items in a Vault
   *
   * @remarks
   * Returns a list of items stored in the specified vault. Results can be filtered by title using
   * the filter query parameter. Each returned item includes basic metadata but not the full item
   * details or field values.
   *
   * @returns Successfully retrieved items
   *
   * @throws {@link Items.ListItemsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listItems(
    request: Items.ListItemsRequest,
    options?: RequestOptions,
  ): ApiPromise<Item1PasswordConnectServerItemsApi[], Items.ListItemsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default1PasswordConnectServerActivityApi("/v1/vaults/{vaultUuid}/items"),
        auth: this.#auth.bearerAuth1PasswordConnectServerActivityApi,
        pathParams: [{ name: "vaultUuid", value: request.vaultUuid, schema: s.string() }],
        query: [{ name: "filter", value: request.filter, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => item1PasswordConnectServerItemsApiInternalSchema)),
        },
        errorFactory: Items.ListItemsError,
      },
      options,
    );
  }

  /**
   * 1Password Update an Item
   *
   * @remarks
   * Applies an add, remove, or replace operation on an item or the fields of an item using the
   * RFC6902 JSON Patch document standard. This allows partial updates to items without replacing
   * the entire object.
   *
   * @returns Successfully updated item
   *
   * @throws {@link Items.PatchItemError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  patchItem(
    request: Items.PatchItemRequest,
    options?: RequestOptions,
  ): ApiPromise<FullItem, Items.PatchItemError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default1PasswordConnectServerActivityApi(
          "/v1/vaults/{vaultUuid}/items/{itemUuid}",
        ),
        auth: this.#auth.bearerAuth1PasswordConnectServerActivityApi,
        pathParams: [
          { name: "vaultUuid", value: request.vaultUuid, schema: s.string() },
          { name: "itemUuid", value: request.itemUuid, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.array(s.lazy(() => jsonPatchSchema)) },
      },
      {
        success: { kind: "json", schema: fullItemInternalSchema },
        errorFactory: Items.PatchItemError,
      },
      options,
    );
  }

  /**
   * 1Password Replace an Item
   *
   * @remarks
   * Replaces an entire item with new fields and values in the specified vault. The request body
   * must include a complete FullItem object that will replace the existing item.
   *
   * @returns Successfully replaced item
   *
   * @throws {@link Items.ReplaceItemError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  replaceItem(
    request: Items.ReplaceItemRequest,
    options?: RequestOptions,
  ): ApiPromise<FullItem, Items.ReplaceItemError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default1PasswordConnectServerActivityApi(
          "/v1/vaults/{vaultUuid}/items/{itemUuid}",
        ),
        auth: this.#auth.bearerAuth1PasswordConnectServerActivityApi,
        pathParams: [
          { name: "vaultUuid", value: request.vaultUuid, schema: s.string() },
          { name: "itemUuid", value: request.itemUuid, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: fullItemInternalSchema },
      },
      {
        success: { kind: "json", schema: fullItemInternalSchema },
        errorFactory: Items.ReplaceItemError,
      },
      options,
    );
  }
}

export namespace Items {
  export type CreateItemRequest = {
    /** The UUID of the vault. */
    vaultUuid: string;
    body: FullItem;
  };

  export class CreateItemError extends ApiError {
    declare readonly payload:
      | Declared<"error1PasswordConnectServerActivityApi", Error1PasswordConnectServerActivityApi>
      | Declared<"error1PasswordConnectServerActivityApi2", Error1PasswordConnectServerActivityApi>
      | Declared<"error1PasswordConnectServerActivityApi3", Error1PasswordConnectServerActivityApi>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateItemError> = [
      {
        on: 400,
        kind: "error1PasswordConnectServerActivityApi",
        decode: { kind: "json", schema: error1PasswordConnectServerActivityApiSchema },
      },
      {
        on: 401,
        kind: "error1PasswordConnectServerActivityApi2",
        decode: { kind: "json", schema: error1PasswordConnectServerActivityApiSchema },
      },
      {
        on: 404,
        kind: "error1PasswordConnectServerActivityApi3",
        decode: { kind: "json", schema: error1PasswordConnectServerActivityApiSchema },
      },
    ];
  }

  export type DeleteItemRequest = {
    /** The UUID of the vault. */
    vaultUuid: string;
    /** The UUID of the item. */
    itemUuid: string;
  };

  export class DeleteItemError extends ApiError {
    declare readonly payload:
      | Declared<"error1PasswordConnectServerActivityApi", Error1PasswordConnectServerActivityApi>
      | Declared<"error1PasswordConnectServerActivityApi2", Error1PasswordConnectServerActivityApi>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteItemError> = [
      {
        on: 401,
        kind: "error1PasswordConnectServerActivityApi",
        decode: { kind: "json", schema: error1PasswordConnectServerActivityApiSchema },
      },
      {
        on: 404,
        kind: "error1PasswordConnectServerActivityApi2",
        decode: { kind: "json", schema: error1PasswordConnectServerActivityApiSchema },
      },
    ];
  }

  export type GetItemByIdRequest = {
    /** The UUID of the vault. */
    vaultUuid: string;
    /** The UUID of the item. */
    itemUuid: string;
  };

  export class GetItemByIdError extends ApiError {
    declare readonly payload:
      | Declared<"error1PasswordConnectServerActivityApi", Error1PasswordConnectServerActivityApi>
      | Declared<"error1PasswordConnectServerActivityApi2", Error1PasswordConnectServerActivityApi>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetItemByIdError> = [
      {
        on: 401,
        kind: "error1PasswordConnectServerActivityApi",
        decode: { kind: "json", schema: error1PasswordConnectServerActivityApiSchema },
      },
      {
        on: 404,
        kind: "error1PasswordConnectServerActivityApi2",
        decode: { kind: "json", schema: error1PasswordConnectServerActivityApiSchema },
      },
    ];
  }

  export type ListItemsRequest = {
    /** The UUID of the vault. */
    vaultUuid: string;
    /**
     * A SCIM-style filter to narrow results. For example, use title eq "Example" to filter items by
     * title.
     */
    filter?: string;
  };

  export class ListItemsError extends ApiError {
    declare readonly payload:
      | Declared<"error1PasswordConnectServerActivityApi", Error1PasswordConnectServerActivityApi>
      | Declared<"error1PasswordConnectServerActivityApi2", Error1PasswordConnectServerActivityApi>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListItemsError> = [
      {
        on: 401,
        kind: "error1PasswordConnectServerActivityApi",
        decode: { kind: "json", schema: error1PasswordConnectServerActivityApiSchema },
      },
      {
        on: 404,
        kind: "error1PasswordConnectServerActivityApi2",
        decode: { kind: "json", schema: error1PasswordConnectServerActivityApiSchema },
      },
    ];
  }

  export type PatchItemRequest = {
    /** The UUID of the vault. */
    vaultUuid: string;
    /** The UUID of the item. */
    itemUuid: string;
    body: JsonPatch[];
  };

  export class PatchItemError extends ApiError {
    declare readonly payload:
      | Declared<"error1PasswordConnectServerActivityApi", Error1PasswordConnectServerActivityApi>
      | Declared<"error1PasswordConnectServerActivityApi2", Error1PasswordConnectServerActivityApi>
      | Declared<"error1PasswordConnectServerActivityApi3", Error1PasswordConnectServerActivityApi>
      | Undeclared;

    static readonly errors: ErrorDecoders<PatchItemError> = [
      {
        on: 400,
        kind: "error1PasswordConnectServerActivityApi",
        decode: { kind: "json", schema: error1PasswordConnectServerActivityApiSchema },
      },
      {
        on: 401,
        kind: "error1PasswordConnectServerActivityApi2",
        decode: { kind: "json", schema: error1PasswordConnectServerActivityApiSchema },
      },
      {
        on: 404,
        kind: "error1PasswordConnectServerActivityApi3",
        decode: { kind: "json", schema: error1PasswordConnectServerActivityApiSchema },
      },
    ];
  }

  export type ReplaceItemRequest = {
    /** The UUID of the vault. */
    vaultUuid: string;
    /** The UUID of the item. */
    itemUuid: string;
    body: FullItem;
  };

  export class ReplaceItemError extends ApiError {
    declare readonly payload:
      | Declared<"error1PasswordConnectServerActivityApi", Error1PasswordConnectServerActivityApi>
      | Declared<"error1PasswordConnectServerActivityApi2", Error1PasswordConnectServerActivityApi>
      | Declared<"error1PasswordConnectServerActivityApi3", Error1PasswordConnectServerActivityApi>
      | Undeclared;

    static readonly errors: ErrorDecoders<ReplaceItemError> = [
      {
        on: 400,
        kind: "error1PasswordConnectServerActivityApi",
        decode: { kind: "json", schema: error1PasswordConnectServerActivityApiSchema },
      },
      {
        on: 401,
        kind: "error1PasswordConnectServerActivityApi2",
        decode: { kind: "json", schema: error1PasswordConnectServerActivityApiSchema },
      },
      {
        on: 404,
        kind: "error1PasswordConnectServerActivityApi3",
        decode: { kind: "json", schema: error1PasswordConnectServerActivityApiSchema },
      },
    ];
  }
}
