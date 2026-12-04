<!-- Generated file — do not edit; regenerated with the SDK. -->

# Authentication — operations

Accessor: `client.authentication` · Source: `src/resources/authentication.ts` · 2 operations · Request and error types: namespace `Authentication`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `1password`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getConnectAuthorize

- **Server**: `defaultSaaSManagerApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getConnectAuthorize(request: Authentication.GetConnectAuthorizeRequest, options?: RequestOptions): ApiPromise<undefined, Authentication.GetConnectAuthorizeError>`
- **Wire**: `GET /connect/authorize`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `Password1Error` with `kind: "api"`, an instance of `Authentication.GetConnectAuthorizeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error302"` [302] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Authentication.GetConnectAuthorizeRequest` (6):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `responseType` | `query` | `response_type` | `string` | yes |
| `clientId` | `query` | `client_id` | `string` | yes |
| `redirectUri` | `query` | `redirect_uri` | `string` | yes |
| `scope` | `query` | — | `string` | yes |
| `state` | `query` | — | `string` | no |
| `prompt` | `query` | — | `string` | no |

### postConnectToken

- **Server**: `defaultSaaSManagerApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `postConnectToken(request: Authentication.PostConnectTokenRequest, options?: RequestOptions): ApiPromise<TokenResponse, Authentication.PostConnectTokenError>`
- **Wire**: `POST /connect/token`
- **Auth**: `clientBasicAuth`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `TokenResponse`
- **Error**: `Password1Error` with `kind: "api"`, an instance of `Authentication.PostConnectTokenError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"connectToken400ErrorPostConnectToken"` [400] `ConnectToken400ErrorPostConnectToken` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Authentication.PostConnectTokenRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `grantType` | `form` | `grant_type` | `GrantType` | yes |
| `scope` | `form` | — | `string` | no |
| `code` | `form` | — | `string` | no |
| `redirectUri` | `form` | `redirect_uri` | `string` | no |
| `refreshToken` | `form` | `refresh_token` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GrantType` | `grantTypeSchema` | `src/models/grant-type.ts` |
| `TokenResponse` | `tokenResponseSchema` | `src/models/token-response.ts` |
| `ConnectToken400ErrorPostConnectToken` | `connectToken400ErrorPostConnectTokenSchema` | `src/models/connect-token400-error-post-connect-token.ts` |

