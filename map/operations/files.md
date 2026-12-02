<!-- Generated file — do not edit; regenerated with the SDK. -->

# Files — operations

Accessor: `client.files` · Source: `src/resources/files.ts` · 3 operations · Request and error types: namespace `Files`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `1password`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getFileById

- **Server**: `default1PasswordConnectServerActivityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getFileById(request: Files.GetFileByIdRequest, options?: RequestOptions): ApiPromise<File, Files.GetFileByIdError>`
- **Wire**: `GET /v1/vaults/{vaultUuid}/items/{itemUuid}/files/{fileUuid}`
- **Auth**: `bearerAuth1PasswordConnectServerActivityApi`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `File`
- **Error**: `Password1Error` with `kind: "api"`, an instance of `Files.GetFileByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error1PasswordConnectServerActivityApi"` [401] `Error1PasswordConnectServerActivityApi` · `"error1PasswordConnectServerActivityApi2"` [404] `Error1PasswordConnectServerActivityApi` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Files.GetFileByIdRequest` (4):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `vaultUuid` | `path` | — | `string` | yes | — |
| `itemUuid` | `path` | — | `string` | yes | — |
| `fileUuid` | `path` | — | `string` | yes | — |
| `inlineFiles` | `query` | `inline_files` | `boolean` | no | `false` |

| Type | Schema value | Source |
| --- | --- | --- |
| `File` | `fileSchema` | `src/models/file.ts` |
| `Error1PasswordConnectServerActivityApi` | `error1PasswordConnectServerActivityApiSchema` | `src/models/error1-password-connect-server-activity-api.ts` |

### getFileContent

- **Server**: `default1PasswordConnectServerActivityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getFileContent(request: Files.GetFileContentRequest, options?: RequestOptions): ApiPromise<BinaryContent, Files.GetFileContentError>`
- **Wire**: `GET /v1/vaults/{vaultUuid}/items/{itemUuid}/files/{fileUuid}/content`
- **Auth**: `bearerAuth1PasswordConnectServerActivityApi`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `BinaryContent` — an unread `stream` the caller owns: buffer it with `new Response(…)`, read it with a reader or `for await`, or release it with `stream.cancel()`
- **Error**: `Password1Error` with `kind: "api"`, an instance of `Files.GetFileContentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error1PasswordConnectServerActivityApi"` [401] `Error1PasswordConnectServerActivityApi` · `"error1PasswordConnectServerActivityApi2"` [404] `Error1PasswordConnectServerActivityApi` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Files.GetFileContentRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `vaultUuid` | `path` | `string` | yes |
| `itemUuid` | `path` | `string` | yes |
| `fileUuid` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Error1PasswordConnectServerActivityApi` | `error1PasswordConnectServerActivityApiSchema` | `src/models/error1-password-connect-server-activity-api.ts` |

### listFiles

- **Server**: `default1PasswordConnectServerActivityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listFiles(request: Files.ListFilesRequest, options?: RequestOptions): ApiPromise<File[], Files.ListFilesError>`
- **Wire**: `GET /v1/vaults/{vaultUuid}/items/{itemUuid}/files`
- **Auth**: `bearerAuth1PasswordConnectServerActivityApi`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `File[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `Password1Error` with `kind: "api"`, an instance of `Files.ListFilesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error1PasswordConnectServerActivityApi"` [401] `Error1PasswordConnectServerActivityApi` · `"error1PasswordConnectServerActivityApi2"` [404] `Error1PasswordConnectServerActivityApi` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Files.ListFilesRequest` (3):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `vaultUuid` | `path` | — | `string` | yes | — |
| `itemUuid` | `path` | — | `string` | yes | — |
| `inlineFiles` | `query` | `inline_files` | `boolean` | no | `false` |

| Type | Schema value | Source |
| --- | --- | --- |
| `File` | `fileSchema` | `src/models/file.ts` |
| `Error1PasswordConnectServerActivityApi` | `error1PasswordConnectServerActivityApiSchema` | `src/models/error1-password-connect-server-activity-api.ts` |

