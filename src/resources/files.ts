import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { BinaryContent } from "../core/binary.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import {
  error1PasswordConnectServerActivityApiSchema,
  type Error1PasswordConnectServerActivityApi,
} from "../models/error1-password-connect-server-activity-api.js";
import { fileSchema, type File } from "../models/file.js";
import type { Servers } from "../servers.js";

/**
 * Operations for listing and retrieving files attached to items.
 */
export class Files {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * 1Password Get File Details
   *
   * @remarks
   * Returns the metadata for a specific file attached to an item within the specified vault.
   *
   * @returns Successfully retrieved file details
   *
   * @throws {@link Files.GetFileByIdError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getFileById(
    request: Files.GetFileByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<File, Files.GetFileByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default1PasswordConnectServerActivityApi(
          "/v1/vaults/{vaultUuid}/items/{itemUuid}/files/{fileUuid}",
        ),
        auth: this.#auth.bearerAuth1PasswordConnectServerActivityApi,
        pathParams: [
          { name: "vaultUuid", value: request.vaultUuid, schema: s.string() },
          { name: "itemUuid", value: request.itemUuid, schema: s.string() },
          { name: "fileUuid", value: request.fileUuid, schema: s.string() },
        ],
        query: [
          { name: "inline_files", value: request.inlineFiles, schema: s.defaulted(s.boolean(), false) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: fileSchema },
        errorFactory: Files.GetFileByIdError,
      },
      options,
    );
  }

  /**
   * 1Password Get File Content
   *
   * @remarks
   * Returns the raw content of a specific file attached to an item within the specified vault. The
   * response is the binary file content.
   *
   * @returns Successfully retrieved file content
   *
   * @throws {@link Files.GetFileContentError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getFileContent(
    request: Files.GetFileContentRequest,
    options?: RequestOptions,
  ): ApiPromise<BinaryContent, Files.GetFileContentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default1PasswordConnectServerActivityApi(
          "/v1/vaults/{vaultUuid}/items/{itemUuid}/files/{fileUuid}/content",
        ),
        auth: this.#auth.bearerAuth1PasswordConnectServerActivityApi,
        pathParams: [
          { name: "vaultUuid", value: request.vaultUuid, schema: s.string() },
          { name: "itemUuid", value: request.itemUuid, schema: s.string() },
          { name: "fileUuid", value: request.fileUuid, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "binary", contentType: "application/octet-stream" },
        errorFactory: Files.GetFileContentError,
      },
      options,
    );
  }

  /**
   * 1Password List Files Attached to an Item
   *
   * @remarks
   * Returns a list of all files attached to the specified item within the given vault. Each file
   * entry includes its unique identifier, name, size, and content path.
   *
   * @returns Successfully retrieved files
   *
   * @throws {@link Files.ListFilesError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link Password1Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listFiles(
    request: Files.ListFilesRequest,
    options?: RequestOptions,
  ): ApiPromise<File[], Files.ListFilesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default1PasswordConnectServerActivityApi(
          "/v1/vaults/{vaultUuid}/items/{itemUuid}/files",
        ),
        auth: this.#auth.bearerAuth1PasswordConnectServerActivityApi,
        pathParams: [
          { name: "vaultUuid", value: request.vaultUuid, schema: s.string() },
          { name: "itemUuid", value: request.itemUuid, schema: s.string() },
        ],
        query: [
          { name: "inline_files", value: request.inlineFiles, schema: s.defaulted(s.boolean(), false) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => fileSchema)) },
        errorFactory: Files.ListFilesError,
      },
      options,
    );
  }
}

export namespace Files {
  export type GetFileByIdRequest = {
    /** The UUID of the vault. */
    vaultUuid: string;
    /** The UUID of the item. */
    itemUuid: string;
    /** The UUID of the file. */
    fileUuid: string;
    /** When set to true, file content is included inline in the response. @default false */
    inlineFiles?: boolean;
  };

  export class GetFileByIdError extends ApiError {
    declare readonly payload:
      | Declared<"error1PasswordConnectServerActivityApi", Error1PasswordConnectServerActivityApi>
      | Declared<"error1PasswordConnectServerActivityApi2", Error1PasswordConnectServerActivityApi>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetFileByIdError> = [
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

  export type GetFileContentRequest = {
    /** The UUID of the vault. */
    vaultUuid: string;
    /** The UUID of the item. */
    itemUuid: string;
    /** The UUID of the file. */
    fileUuid: string;
  };

  export class GetFileContentError extends ApiError {
    declare readonly payload:
      | Declared<"error1PasswordConnectServerActivityApi", Error1PasswordConnectServerActivityApi>
      | Declared<"error1PasswordConnectServerActivityApi2", Error1PasswordConnectServerActivityApi>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetFileContentError> = [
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

  export type ListFilesRequest = {
    /** The UUID of the vault. */
    vaultUuid: string;
    /** The UUID of the item. */
    itemUuid: string;
    /** When set to true, file content is included inline in the response. @default false */
    inlineFiles?: boolean;
  };

  export class ListFilesError extends ApiError {
    declare readonly payload:
      | Declared<"error1PasswordConnectServerActivityApi", Error1PasswordConnectServerActivityApi>
      | Declared<"error1PasswordConnectServerActivityApi2", Error1PasswordConnectServerActivityApi>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListFilesError> = [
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
}
