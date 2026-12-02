<!-- Generated file — do not edit; regenerated with the SDK. -->

# Devices — operations

Accessor: `client.devices` · Source: `src/resources/devices.ts` · 6 operations · Request and error types: namespace `Devices`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `1password`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteApiAssetsV1ById

- **Server**: `defaultSaaSManagerApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteApiAssetsV1ById(request: Devices.DeleteApiAssetsV1ByIdRequest, options?: RequestOptions): ApiPromise<undefined, Devices.DeleteApiAssetsV1ByIdError>`
- **Wire**: `DELETE /api/assets/v1/{id}`
- **Auth**: any of `oauth2AuthorizationCode`, `oauth2ClientCredentials` (scopes: `Assets.Write`) — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `Password1Error` with `kind: "api"`, an instance of `Devices.DeleteApiAssetsV1ByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorSaaSManagerApplicationsApi"` [404] `ErrorSaaSManagerApplicationsApi` · `"error401"` [401] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Devices.DeleteApiAssetsV1ByIdRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ErrorSaaSManagerApplicationsApi` | `errorSaaSManagerApplicationsApiSchema` | `src/models/error-saa-smanager-applications-api.ts` |

### getApiAssetsV1

- **Server**: `defaultSaaSManagerApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getApiAssetsV1(request?: Devices.GetApiAssetsV1Request, options?: RequestOptions): ApiPromise<DevicePage, Devices.GetApiAssetsV1Error>`
- **Wire**: `GET /api/assets/v1`
- **Auth**: any of `oauth2AuthorizationCode`, `oauth2ClientCredentials` (scopes: `Assets.Read`) — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DevicePage`
- **Error**: `Password1Error` with `kind: "api"`, an instance of `Devices.GetApiAssetsV1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorSaaSManagerApplicationsApi"` [400] `ErrorSaaSManagerApplicationsApi` · `"error401"` [401] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Devices.GetApiAssetsV1Request` (6):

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
| `DevicePage` | `devicePageSchema` | `src/models/device-page.ts` |
| `ErrorSaaSManagerApplicationsApi` | `errorSaaSManagerApplicationsApiSchema` | `src/models/error-saa-smanager-applications-api.ts` |

### getApiAssetsV1ById

- **Server**: `defaultSaaSManagerApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getApiAssetsV1ById(request: Devices.GetApiAssetsV1ByIdRequest, options?: RequestOptions): ApiPromise<Device, Devices.GetApiAssetsV1ByIdError>`
- **Wire**: `GET /api/assets/v1/{id}`
- **Auth**: any of `oauth2AuthorizationCode`, `oauth2ClientCredentials` (scopes: `Assets.Read`) — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Device`
- **Error**: `Password1Error` with `kind: "api"`, an instance of `Devices.GetApiAssetsV1ByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorSaaSManagerApplicationsApi"` [404] `ErrorSaaSManagerApplicationsApi` · `"error401"` [401] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Devices.GetApiAssetsV1ByIdRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Device` | `deviceSchema` | `src/models/device.ts` |
| `ErrorSaaSManagerApplicationsApi` | `errorSaaSManagerApplicationsApiSchema` | `src/models/error-saa-smanager-applications-api.ts` |

### getApiAssetsV1Customfields

- **Server**: `defaultSaaSManagerApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getApiAssetsV1Customfields(request?: Devices.GetApiAssetsV1CustomfieldsRequest, options?: RequestOptions): ApiPromise<DeviceCustomFieldPage, Devices.GetApiAssetsV1CustomfieldsError>`
- **Wire**: `GET /api/assets/v1/customfields`
- **Auth**: any of `oauth2AuthorizationCode`, `oauth2ClientCredentials` (scopes: `Assets.Read`) — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DeviceCustomFieldPage`
- **Error**: `Password1Error` with `kind: "api"`, an instance of `Devices.GetApiAssetsV1CustomfieldsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Devices.GetApiAssetsV1CustomfieldsRequest` (6):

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
| `DeviceCustomFieldPage` | `deviceCustomFieldPageSchema` | `src/models/device-custom-field-page.ts` |

### patchApiAssetsV1ById

- **Server**: `defaultSaaSManagerApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `patchApiAssetsV1ById(request: Devices.PatchApiAssetsV1ByIdRequest, options?: RequestOptions): ApiPromise<Device, Devices.PatchApiAssetsV1ByIdError>`
- **Wire**: `PATCH /api/assets/v1/{id}`
- **Auth**: any of `oauth2AuthorizationCode`, `oauth2ClientCredentials` (scopes: `Assets.Write`) — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Device`
- **Error**: `Password1Error` with `kind: "api"`, an instance of `Devices.PatchApiAssetsV1ByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorSaaSManagerApplicationsApi"` [400] `ErrorSaaSManagerApplicationsApi` · `"errorSaaSManagerApplicationsApi2"` [404] `ErrorSaaSManagerApplicationsApi` · `"error401"` [401] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Devices.PatchApiAssetsV1ByIdRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `DevicePatch` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DevicePatch` | `devicePatchSchema` | `src/models/device-patch.ts` |
| `Device` | `deviceSchema` | `src/models/device.ts` |
| `ErrorSaaSManagerApplicationsApi` | `errorSaaSManagerApplicationsApiSchema` | `src/models/error-saa-smanager-applications-api.ts` |

### putApiAssetsV1ById

- **Server**: `defaultSaaSManagerApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putApiAssetsV1ById(request: Devices.PutApiAssetsV1ByIdRequest, options?: RequestOptions): ApiPromise<Device, Devices.PutApiAssetsV1ByIdError>`
- **Wire**: `PUT /api/assets/v1/{id}`
- **Auth**: any of `oauth2AuthorizationCode`, `oauth2ClientCredentials` (scopes: `Assets.Write`) — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Device`
- **Error**: `Password1Error` with `kind: "api"`, an instance of `Devices.PutApiAssetsV1ByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorSaaSManagerApplicationsApi"` [400] `ErrorSaaSManagerApplicationsApi` · `"errorSaaSManagerApplicationsApi2"` [404] `ErrorSaaSManagerApplicationsApi` · `"error401"` [401] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Devices.PutApiAssetsV1ByIdRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `Device` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Device` | `deviceSchema` | `src/models/device.ts` |
| `ErrorSaaSManagerApplicationsApi` | `errorSaaSManagerApplicationsApiSchema` | `src/models/error-saa-smanager-applications-api.ts` |

