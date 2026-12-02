<!-- Generated file — do not edit; regenerated with the SDK. -->

# Applications — operations

Accessor: `client.applications` · Source: `src/resources/applications.ts` · 7 operations · Request and error types: namespace `Applications`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `1password`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getApiAppsV1

- **Server**: `defaultSaaSManagerApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getApiAppsV1(request?: Applications.GetApiAppsV1Request, options?: RequestOptions): ApiPromise<CustomerAppPage, Applications.GetApiAppsV1Error>`
- **Wire**: `GET /api/apps/v1`
- **Auth**: any of `oauth2AuthorizationCode`, `oauth2ClientCredentials` (scopes: `Apps.Read`) — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CustomerAppPage`
- **Error**: `Password1Error` with `kind: "api"`, an instance of `Applications.GetApiAppsV1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorSaaSManagerApplicationsApi"` [400] `ErrorSaaSManagerApplicationsApi` · `"error401"` [401] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.GetApiAppsV1Request` (6):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `filter` | `query` | `string` | no | — |
| `q` | `query` | `string` | no | — |
| `since` | `query` | `Date` (date-time) | no | — |
| `until` | `query` | `Date` (date-time) | no | — |
| `after` | `query` | `string` | no | — |
| `limit` | `query` | `number` | no | `100` |

| Type | Schema value | Source |
| --- | --- | --- |
| `CustomerAppPage` | `customerAppPageSchema` | `src/models/customer-app-page.ts` |
| `ErrorSaaSManagerApplicationsApi` | `errorSaaSManagerApplicationsApiSchema` | `src/models/error-saa-smanager-applications-api.ts` |

### getApiAppsV1ByAppId

- **Server**: `defaultSaaSManagerApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getApiAppsV1ByAppId(request: Applications.GetApiAppsV1ByAppIdRequest, options?: RequestOptions): ApiPromise<App, Applications.GetApiAppsV1ByAppIdError>`
- **Wire**: `GET /api/apps/v1/{appId}`
- **Auth**: any of `oauth2AuthorizationCode`, `oauth2ClientCredentials` (scopes: `Apps.Read`) — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `App`
- **Error**: `Password1Error` with `kind: "api"`, an instance of `Applications.GetApiAppsV1ByAppIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorSaaSManagerApplicationsApi"` [400] `ErrorSaaSManagerApplicationsApi` · `"errorSaaSManagerApplicationsApi2"` [404] `ErrorSaaSManagerApplicationsApi` · `"error401"` [401] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.GetApiAppsV1ByAppIdRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `appId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `App` | `appSchema` | `src/models/app.ts` |
| `ErrorSaaSManagerApplicationsApi` | `errorSaaSManagerApplicationsApiSchema` | `src/models/error-saa-smanager-applications-api.ts` |

### getApiAppsV1ByAppIdUsers

- **Server**: `defaultSaaSManagerApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getApiAppsV1ByAppIdUsers(request: Applications.GetApiAppsV1ByAppIdUsersRequest, options?: RequestOptions): ApiPromise<CustomerAppUserPage, Applications.GetApiAppsV1ByAppIdUsersError>`
- **Wire**: `GET /api/apps/v1/{appId}/users`
- **Auth**: any of `oauth2AuthorizationCode`, `oauth2ClientCredentials` (scopes: `Apps.Users.Read`) — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CustomerAppUserPage`
- **Error**: `Password1Error` with `kind: "api"`, an instance of `Applications.GetApiAppsV1ByAppIdUsersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorSaaSManagerApplicationsApi"` [400] `ErrorSaaSManagerApplicationsApi` · `"error401"` [401] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.GetApiAppsV1ByAppIdUsersRequest` (7):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `appId` | `path` | `string` | yes | — |
| `filter` | `query` | `string` | no | — |
| `q` | `query` | `string` | no | — |
| `since` | `query` | `Date` (date-time) | no | — |
| `until` | `query` | `Date` (date-time) | no | — |
| `after` | `query` | `string` | no | — |
| `limit` | `query` | `number` | no | `100` |

| Type | Schema value | Source |
| --- | --- | --- |
| `CustomerAppUserPage` | `customerAppUserPageSchema` | `src/models/customer-app-user-page.ts` |
| `ErrorSaaSManagerApplicationsApi` | `errorSaaSManagerApplicationsApiSchema` | `src/models/error-saa-smanager-applications-api.ts` |

### getApiAppsV1Categories

- **Server**: `defaultSaaSManagerApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getApiAppsV1Categories(options?: RequestOptions): ApiPromise<HierarchicalTag, Applications.GetApiAppsV1CategoriesError>`
- **Wire**: `GET /api/apps/v1/categories`
- **Auth**: any of `oauth2AuthorizationCode`, `oauth2ClientCredentials` (scopes: `Apps.Read`) — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `HierarchicalTag`
- **Error**: `Password1Error` with `kind: "api"`, an instance of `Applications.GetApiAppsV1CategoriesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `HierarchicalTag` | `hierarchicalTagSchema` | `src/models/hierarchical-tag.ts` |

### getApiAppsV1Customfields

- **Server**: `defaultSaaSManagerApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getApiAppsV1Customfields(request?: Applications.GetApiAppsV1CustomfieldsRequest, options?: RequestOptions): ApiPromise<CustomerAppFieldPage, Applications.GetApiAppsV1CustomfieldsError>`
- **Wire**: `GET /api/apps/v1/customfields`
- **Auth**: any of `oauth2AuthorizationCode`, `oauth2ClientCredentials` (scopes: `Apps.Read`) — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CustomerAppFieldPage`
- **Error**: `Password1Error` with `kind: "api"`, an instance of `Applications.GetApiAppsV1CustomfieldsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.GetApiAppsV1CustomfieldsRequest` (6):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `filter` | `query` | `string` | no | — |
| `q` | `query` | `string` | no | — |
| `since` | `query` | `Date` (date-time) | no | — |
| `until` | `query` | `Date` (date-time) | no | — |
| `after` | `query` | `string` | no | — |
| `limit` | `query` | `number` | no | `100` |

| Type | Schema value | Source |
| --- | --- | --- |
| `CustomerAppFieldPage` | `customerAppFieldPageSchema` | `src/models/customer-app-field-page.ts` |

### patchApiAppsV1ById

- **Server**: `defaultSaaSManagerApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `patchApiAppsV1ById(request: Applications.PatchApiAppsV1ByIdRequest, options?: RequestOptions): ApiPromise<App, Applications.PatchApiAppsV1ByIdError>`
- **Wire**: `PATCH /api/apps/v1/{id}`
- **Auth**: any of `oauth2AuthorizationCode`, `oauth2ClientCredentials` (scopes: `Apps.Write`) — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `App`
- **Error**: `Password1Error` with `kind: "api"`, an instance of `Applications.PatchApiAppsV1ByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorSaaSManagerApplicationsApi"` [400] `ErrorSaaSManagerApplicationsApi` · `"errorSaaSManagerApplicationsApi2"` [404] `ErrorSaaSManagerApplicationsApi` · `"error401"` [401] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.PatchApiAppsV1ByIdRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `AppPatch` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AppPatch` | `appPatchSchema` | `src/models/app-patch.ts` |
| `App` | `appSchema` | `src/models/app.ts` |
| `ErrorSaaSManagerApplicationsApi` | `errorSaaSManagerApplicationsApiSchema` | `src/models/error-saa-smanager-applications-api.ts` |

### postApiAppsV1

- **Server**: `defaultSaaSManagerApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `postApiAppsV1(request: Applications.PostApiAppsV1Request, options?: RequestOptions): ApiPromise<App, Applications.PostApiAppsV1Error>`
- **Wire**: `POST /api/apps/v1`
- **Auth**: any of `oauth2AuthorizationCode`, `oauth2ClientCredentials` (scopes: `Apps.Write`) — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `App`
- **Error**: `Password1Error` with `kind: "api"`, an instance of `Applications.PostApiAppsV1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorSaaSManagerApplicationsApi"` [400] `ErrorSaaSManagerApplicationsApi` · `"errorSaaSManagerApplicationsApi2"` [409] `ErrorSaaSManagerApplicationsApi` · `"error401"` [401] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.PostApiAppsV1Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AppPost` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AppPost` | `appPostSchema` | `src/models/app-post.ts` |
| `App` | `appSchema` | `src/models/app.ts` |
| `ErrorSaaSManagerApplicationsApi` | `errorSaaSManagerApplicationsApiSchema` | `src/models/error-saa-smanager-applications-api.ts` |

