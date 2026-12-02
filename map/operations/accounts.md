<!-- Generated file — do not edit; regenerated with the SDK. -->

# Accounts — operations

Accessor: `client.accounts` · Source: `src/resources/accounts.ts` · 4 operations · Request and error types: namespace `Accounts`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `1password`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createPartnerAccount

- **Signature**: `createPartnerAccount(request: Accounts.CreatePartnerAccountRequest, options?: RequestOptions): ApiPromise<Account, Accounts.CreatePartnerAccountError>`
- **Wire**: `POST /partners/accounts`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Account`
- **Error**: `Password1Error` with `kind: "api"`, an instance of `Accounts.CreatePartnerAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [409] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Accounts.CreatePartnerAccountRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateAccountRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateAccountRequest` | `createAccountRequestSchema` | `src/models/create-account-request.ts` |
| `Account` | `accountSchema` | `src/models/account.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### deletePartnerAccount

- **Signature**: `deletePartnerAccount(request: Accounts.DeletePartnerAccountRequest, options?: RequestOptions): ApiPromise<undefined, Accounts.DeletePartnerAccountError>`
- **Wire**: `DELETE /partners/accounts/{accountUid}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `Password1Error` with `kind: "api"`, an instance of `Accounts.DeletePartnerAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [404] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Accounts.DeletePartnerAccountRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountUid` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getPartnerAccount

- **Signature**: `getPartnerAccount(request: Accounts.GetPartnerAccountRequest, options?: RequestOptions): ApiPromise<Account, Accounts.GetPartnerAccountError>`
- **Wire**: `GET /partners/accounts/{accountUid}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Account`
- **Error**: `Password1Error` with `kind: "api"`, an instance of `Accounts.GetPartnerAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [404] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Accounts.GetPartnerAccountRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountUid` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Account` | `accountSchema` | `src/models/account.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### updatePartnerAccount

- **Signature**: `updatePartnerAccount(request: Accounts.UpdatePartnerAccountRequest, options?: RequestOptions): ApiPromise<Account, Accounts.UpdatePartnerAccountError>`
- **Wire**: `PATCH /partners/accounts/{accountUid}`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Account`
- **Error**: `Password1Error` with `kind: "api"`, an instance of `Accounts.UpdatePartnerAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [404] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Accounts.UpdatePartnerAccountRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountUid` | `path` | `string` | yes |
| `body` | `body` | `UpdateAccountRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateAccountRequest` | `updateAccountRequestSchema` | `src/models/update-account-request.ts` |
| `Account` | `accountSchema` | `src/models/account.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

