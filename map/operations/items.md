<!-- Generated file — do not edit; regenerated with the SDK. -->

# Items — operations

Accessor: `client.items` · Source: `src/resources/items.ts` · 6 operations · Request and error types: namespace `Items`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `1password`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createItem

- **Server**: `default1PasswordConnectServerActivityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createItem(request: Items.CreateItemRequest, options?: RequestOptions): ApiPromise<FullItem, Items.CreateItemError>`
- **Wire**: `POST /v1/vaults/{vaultUuid}/items`
- **Auth**: `bearerAuth1PasswordConnectServerActivityApi`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FullItem`
- **Error**: `Password1Error` with `kind: "api"`, an instance of `Items.CreateItemError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error1PasswordConnectServerActivityApi"` [400] `Error1PasswordConnectServerActivityApi` · `"error1PasswordConnectServerActivityApi2"` [401] `Error1PasswordConnectServerActivityApi` · `"error1PasswordConnectServerActivityApi3"` [404] `Error1PasswordConnectServerActivityApi` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Items.CreateItemRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `vaultUuid` | `path` | `string` | yes |
| `body` | `body` | `FullItem` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FullItem` | `fullItemSchema` | `src/models/full-item.ts` |
| `Error1PasswordConnectServerActivityApi` | `error1PasswordConnectServerActivityApiSchema` | `src/models/error1-password-connect-server-activity-api.ts` |

### deleteItem

- **Server**: `default1PasswordConnectServerActivityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteItem(request: Items.DeleteItemRequest, options?: RequestOptions): ApiPromise<undefined, Items.DeleteItemError>`
- **Wire**: `DELETE /v1/vaults/{vaultUuid}/items/{itemUuid}`
- **Auth**: `bearerAuth1PasswordConnectServerActivityApi`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `Password1Error` with `kind: "api"`, an instance of `Items.DeleteItemError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error1PasswordConnectServerActivityApi"` [401] `Error1PasswordConnectServerActivityApi` · `"error1PasswordConnectServerActivityApi2"` [404] `Error1PasswordConnectServerActivityApi` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Items.DeleteItemRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `vaultUuid` | `path` | `string` | yes |
| `itemUuid` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Error1PasswordConnectServerActivityApi` | `error1PasswordConnectServerActivityApiSchema` | `src/models/error1-password-connect-server-activity-api.ts` |

### getItemById

- **Server**: `default1PasswordConnectServerActivityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getItemById(request: Items.GetItemByIdRequest, options?: RequestOptions): ApiPromise<FullItem, Items.GetItemByIdError>`
- **Wire**: `GET /v1/vaults/{vaultUuid}/items/{itemUuid}`
- **Auth**: `bearerAuth1PasswordConnectServerActivityApi`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `FullItem`
- **Error**: `Password1Error` with `kind: "api"`, an instance of `Items.GetItemByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error1PasswordConnectServerActivityApi"` [401] `Error1PasswordConnectServerActivityApi` · `"error1PasswordConnectServerActivityApi2"` [404] `Error1PasswordConnectServerActivityApi` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Items.GetItemByIdRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `vaultUuid` | `path` | `string` | yes |
| `itemUuid` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FullItem` | `fullItemSchema` | `src/models/full-item.ts` |
| `Error1PasswordConnectServerActivityApi` | `error1PasswordConnectServerActivityApiSchema` | `src/models/error1-password-connect-server-activity-api.ts` |

### listItems

- **Server**: `default1PasswordConnectServerActivityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listItems(request: Items.ListItemsRequest, options?: RequestOptions): ApiPromise<Item1PasswordConnectServerItemsApi[], Items.ListItemsError>`
- **Wire**: `GET /v1/vaults/{vaultUuid}/items`
- **Auth**: `bearerAuth1PasswordConnectServerActivityApi`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Item1PasswordConnectServerItemsApi[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `Password1Error` with `kind: "api"`, an instance of `Items.ListItemsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error1PasswordConnectServerActivityApi"` [401] `Error1PasswordConnectServerActivityApi` · `"error1PasswordConnectServerActivityApi2"` [404] `Error1PasswordConnectServerActivityApi` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Items.ListItemsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `vaultUuid` | `path` | `string` | yes |
| `filter` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Item1PasswordConnectServerItemsApi` | `item1PasswordConnectServerItemsApiSchema` | `src/models/item1-password-connect-server-items-api.ts` |
| `Error1PasswordConnectServerActivityApi` | `error1PasswordConnectServerActivityApiSchema` | `src/models/error1-password-connect-server-activity-api.ts` |

### patchItem

- **Server**: `default1PasswordConnectServerActivityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `patchItem(request: Items.PatchItemRequest, options?: RequestOptions): ApiPromise<FullItem, Items.PatchItemError>`
- **Wire**: `PATCH /v1/vaults/{vaultUuid}/items/{itemUuid}`
- **Auth**: `bearerAuth1PasswordConnectServerActivityApi`
- **Request body**: `application/json` — the `body` field, a bare top-level JSON array
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FullItem`
- **Error**: `Password1Error` with `kind: "api"`, an instance of `Items.PatchItemError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error1PasswordConnectServerActivityApi"` [400] `Error1PasswordConnectServerActivityApi` · `"error1PasswordConnectServerActivityApi2"` [401] `Error1PasswordConnectServerActivityApi` · `"error1PasswordConnectServerActivityApi3"` [404] `Error1PasswordConnectServerActivityApi` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Items.PatchItemRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `vaultUuid` | `path` | `string` | yes |
| `itemUuid` | `path` | `string` | yes |
| `body` | `body` | `JsonPatch[]` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `JsonPatch` | `jsonPatchSchema` | `src/models/json-patch.ts` |
| `FullItem` | `fullItemSchema` | `src/models/full-item.ts` |
| `Error1PasswordConnectServerActivityApi` | `error1PasswordConnectServerActivityApiSchema` | `src/models/error1-password-connect-server-activity-api.ts` |

### replaceItem

- **Server**: `default1PasswordConnectServerActivityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `replaceItem(request: Items.ReplaceItemRequest, options?: RequestOptions): ApiPromise<FullItem, Items.ReplaceItemError>`
- **Wire**: `PUT /v1/vaults/{vaultUuid}/items/{itemUuid}`
- **Auth**: `bearerAuth1PasswordConnectServerActivityApi`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FullItem`
- **Error**: `Password1Error` with `kind: "api"`, an instance of `Items.ReplaceItemError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error1PasswordConnectServerActivityApi"` [400] `Error1PasswordConnectServerActivityApi` · `"error1PasswordConnectServerActivityApi2"` [401] `Error1PasswordConnectServerActivityApi` · `"error1PasswordConnectServerActivityApi3"` [404] `Error1PasswordConnectServerActivityApi` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Items.ReplaceItemRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `vaultUuid` | `path` | `string` | yes |
| `itemUuid` | `path` | `string` | yes |
| `body` | `body` | `FullItem` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FullItem` | `fullItemSchema` | `src/models/full-item.ts` |
| `Error1PasswordConnectServerActivityApi` | `error1PasswordConnectServerActivityApiSchema` | `src/models/error1-password-connect-server-activity-api.ts` |

