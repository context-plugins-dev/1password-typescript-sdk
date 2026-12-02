<!-- Generated file — do not edit; regenerated with the SDK. -->

# Scim — operations

Accessor: `client.scim` · Source: `src/resources/scim.ts` · 8 operations · Request and error types: namespace `Scim`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `1password`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteApiScimV2UsersByUserId

- **Server**: `defaultSaaSManagerApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteApiScimV2UsersByUserId(request: Scim.DeleteApiScimV2UsersByUserIdRequest, options?: RequestOptions): ApiPromise<undefined, Scim.DeleteApiScimV2UsersByUserIdError>`
- **Wire**: `DELETE /api/scim/v2/Users/{userId}`
- **Auth**: any of `oauth2AuthorizationCode`, `oauth2ClientCredentials` (scopes: `Users.Write`) — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `Password1Error` with `kind: "api"`, an instance of `Scim.DeleteApiScimV2UsersByUserIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorSaaSManagerApplicationsApi"` [400] `ErrorSaaSManagerApplicationsApi` · `"errorSaaSManagerApplicationsApi2"` [404] `ErrorSaaSManagerApplicationsApi` · `"error401"` [401] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Scim.DeleteApiScimV2UsersByUserIdRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `userId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ErrorSaaSManagerApplicationsApi` | `errorSaaSManagerApplicationsApiSchema` | `src/models/error-saa-smanager-applications-api.ts` |

### getApiScimV2ResourceTypes

- **Server**: `defaultSaaSManagerApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getApiScimV2ResourceTypes(request?: Scim.GetApiScimV2ResourceTypesRequest, options?: RequestOptions): ApiPromise<ScimResourceTypeScimListResponse, ApiError>`
- **Wire**: `GET /api/scim/v2/ResourceTypes`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ScimResourceTypeScimListResponse`
- **Error**: `Password1Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Scim.GetApiScimV2ResourceTypesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `filter` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ScimResourceTypeScimListResponse` | `scimResourceTypeScimListResponseSchema` | `src/models/scim-resource-type-scim-list-response.ts` |

### getApiScimV2ResourceTypesUser

- **Server**: `defaultSaaSManagerApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getApiScimV2ResourceTypesUser(options?: RequestOptions): ApiPromise<ScimResourceType, ApiError>`
- **Wire**: `GET /api/scim/v2/ResourceTypes/User`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ScimResourceType`
- **Error**: `Password1Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

| Type | Schema value | Source |
| --- | --- | --- |
| `ScimResourceType` | `scimResourceTypeSchema` | `src/models/scim-resource-type.ts` |

### getApiScimV2Users

- **Server**: `defaultSaaSManagerApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getApiScimV2Users(request?: Scim.GetApiScimV2UsersRequest, options?: RequestOptions): ApiPromise<ScimUserScimListResponse, Scim.GetApiScimV2UsersError>`
- **Wire**: `GET /api/scim/v2/Users`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ScimUserScimListResponse`
- **Error**: `Password1Error` with `kind: "api"`, an instance of `Scim.GetApiScimV2UsersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorSaaSManagerApplicationsApi"` [400] `ErrorSaaSManagerApplicationsApi` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Scim.GetApiScimV2UsersRequest` (3):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `startIndex` | `query` | `number` | no | `0` |
| `count` | `query` | `number` | no | — |
| `filter` | `query` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `ScimUserScimListResponse` | `scimUserScimListResponseSchema` | `src/models/scim-user-scim-list-response.ts` |
| `ErrorSaaSManagerApplicationsApi` | `errorSaaSManagerApplicationsApiSchema` | `src/models/error-saa-smanager-applications-api.ts` |

### getApiScimV2UsersByUserId

- **Server**: `defaultSaaSManagerApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getApiScimV2UsersByUserId(request: Scim.GetApiScimV2UsersByUserIdRequest, options?: RequestOptions): ApiPromise<ScimUser, Scim.GetApiScimV2UsersByUserIdError>`
- **Wire**: `GET /api/scim/v2/Users/{userId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ScimUser`
- **Error**: `Password1Error` with `kind: "api"`, an instance of `Scim.GetApiScimV2UsersByUserIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorSaaSManagerApplicationsApi"` [404] `ErrorSaaSManagerApplicationsApi` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Scim.GetApiScimV2UsersByUserIdRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `userId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ScimUser` | `scimUserSchema` | `src/models/scim-user.ts` |
| `ErrorSaaSManagerApplicationsApi` | `errorSaaSManagerApplicationsApiSchema` | `src/models/error-saa-smanager-applications-api.ts` |

### patchApiScimV2UsersByUserId

- **Server**: `defaultSaaSManagerApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `patchApiScimV2UsersByUserId(request: Scim.PatchApiScimV2UsersByUserIdRequest, options?: RequestOptions): ApiPromise<ScimUser, Scim.PatchApiScimV2UsersByUserIdError>`
- **Wire**: `PATCH /api/scim/v2/Users/{userId}`
- **Auth**: any of `oauth2AuthorizationCode`, `oauth2ClientCredentials` (scopes: `Users.Write`) — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ScimUser`
- **Error**: `Password1Error` with `kind: "api"`, an instance of `Scim.PatchApiScimV2UsersByUserIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorSaaSManagerApplicationsApi"` [400] `ErrorSaaSManagerApplicationsApi` · `"errorSaaSManagerApplicationsApi2"` [404] `ErrorSaaSManagerApplicationsApi` · `"error401"` [401] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Scim.PatchApiScimV2UsersByUserIdRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `userId` | `path` | `string` | yes |
| `body` | `body` | `ScimPatch` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ScimPatch` | `scimPatchSchema` | `src/models/scim-patch.ts` |
| `ScimUser` | `scimUserSchema` | `src/models/scim-user.ts` |
| `ErrorSaaSManagerApplicationsApi` | `errorSaaSManagerApplicationsApiSchema` | `src/models/error-saa-smanager-applications-api.ts` |

### postApiScimV2Users

- **Server**: `defaultSaaSManagerApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `postApiScimV2Users(request: Scim.PostApiScimV2UsersRequest, options?: RequestOptions): ApiPromise<ScimUser, Scim.PostApiScimV2UsersError>`
- **Wire**: `POST /api/scim/v2/Users`
- **Auth**: any of `oauth2AuthorizationCode`, `oauth2ClientCredentials` (scopes: `Users.Write`) — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ScimUser`
- **Error**: `Password1Error` with `kind: "api"`, an instance of `Scim.PostApiScimV2UsersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorSaaSManagerApplicationsApi"` [400] `ErrorSaaSManagerApplicationsApi` · `"errorSaaSManagerApplicationsApi2"` [409] `ErrorSaaSManagerApplicationsApi` · `"error401"` [401] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Scim.PostApiScimV2UsersRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ScimUser` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ScimUser` | `scimUserSchema` | `src/models/scim-user.ts` |
| `ErrorSaaSManagerApplicationsApi` | `errorSaaSManagerApplicationsApiSchema` | `src/models/error-saa-smanager-applications-api.ts` |

### putApiScimV2UsersByUserId

- **Server**: `defaultSaaSManagerApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putApiScimV2UsersByUserId(request: Scim.PutApiScimV2UsersByUserIdRequest, options?: RequestOptions): ApiPromise<ScimUser, Scim.PutApiScimV2UsersByUserIdError>`
- **Wire**: `PUT /api/scim/v2/Users/{userId}`
- **Auth**: any of `oauth2AuthorizationCode`, `oauth2ClientCredentials` (scopes: `Users.Write`) — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ScimUser`
- **Error**: `Password1Error` with `kind: "api"`, an instance of `Scim.PutApiScimV2UsersByUserIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorSaaSManagerApplicationsApi"` [400] `ErrorSaaSManagerApplicationsApi` · `"errorSaaSManagerApplicationsApi2"` [404] `ErrorSaaSManagerApplicationsApi` · `"errorSaaSManagerApplicationsApi3"` [409] `ErrorSaaSManagerApplicationsApi` · `"error401"` [401] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Scim.PutApiScimV2UsersByUserIdRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `userId` | `path` | `string` | yes |
| `body` | `body` | `ScimUser` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ScimUser` | `scimUserSchema` | `src/models/scim-user.ts` |
| `ErrorSaaSManagerApplicationsApi` | `errorSaaSManagerApplicationsApiSchema` | `src/models/error-saa-smanager-applications-api.ts` |

