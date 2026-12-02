<!-- Generated file — do not edit; regenerated with the SDK. -->

# Vaults — operations

Accessor: `client.vaults` · Source: `src/resources/vaults.ts` · 2 operations · Request and error types: namespace `Vaults`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `1password`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getVaultById

- **Server**: `default1PasswordConnectServerActivityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getVaultById(request: Vaults.GetVaultByIdRequest, options?: RequestOptions): ApiPromise<Vault, Vaults.GetVaultByIdError>`
- **Wire**: `GET /v1/vaults/{vaultUuid}`
- **Auth**: `bearerAuth1PasswordConnectServerActivityApi`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Vault`
- **Error**: `Password1Error` with `kind: "api"`, an instance of `Vaults.GetVaultByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error1PasswordConnectServerActivityApi"` [401] `Error1PasswordConnectServerActivityApi` · `"error1PasswordConnectServerActivityApi2"` [404] `Error1PasswordConnectServerActivityApi` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Vaults.GetVaultByIdRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `vaultUuid` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Vault` | `vaultSchema` | `src/models/vault.ts` |
| `Error1PasswordConnectServerActivityApi` | `error1PasswordConnectServerActivityApiSchema` | `src/models/error1-password-connect-server-activity-api.ts` |

### listVaults

- **Server**: `default1PasswordConnectServerActivityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listVaults(request?: Vaults.ListVaultsRequest, options?: RequestOptions): ApiPromise<Vault[], Vaults.ListVaultsError>`
- **Wire**: `GET /v1/vaults`
- **Auth**: `bearerAuth1PasswordConnectServerActivityApi`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Vault[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `Password1Error` with `kind: "api"`, an instance of `Vaults.ListVaultsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error1PasswordConnectServerActivityApi"` [401] `Error1PasswordConnectServerActivityApi` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Vaults.ListVaultsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `filter` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Vault` | `vaultSchema` | `src/models/vault.ts` |
| `Error1PasswordConnectServerActivityApi` | `error1PasswordConnectServerActivityApiSchema` | `src/models/error1-password-connect-server-activity-api.ts` |

