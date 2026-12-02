<!-- Generated file — do not edit; regenerated with the SDK. -->

# People — operations

Accessor: `client.people` · Source: `src/resources/people.ts` · 5 operations · Request and error types: namespace `People`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `1password`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getApiPeopleV1

- **Server**: `defaultSaaSManagerApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getApiPeopleV1(request?: People.GetApiPeopleV1Request, options?: RequestOptions): ApiPromise<PersonPage, People.GetApiPeopleV1Error>`
- **Wire**: `GET /api/people/v1`
- **Auth**: any of `oauth2AuthorizationCode`, `oauth2ClientCredentials` (scopes: `People.Read`) — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PersonPage`
- **Error**: `Password1Error` with `kind: "api"`, an instance of `People.GetApiPeopleV1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorSaaSManagerApplicationsApi"` [400] `ErrorSaaSManagerApplicationsApi` · `"error401"` [401] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `People.GetApiPeopleV1Request` (6):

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
| `PersonPage` | `personPageSchema` | `src/models/person-page.ts` |
| `ErrorSaaSManagerApplicationsApi` | `errorSaaSManagerApplicationsApiSchema` | `src/models/error-saa-smanager-applications-api.ts` |

### getApiPeopleV1ById

- **Server**: `defaultSaaSManagerApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getApiPeopleV1ById(request: People.GetApiPeopleV1ByIdRequest, options?: RequestOptions): ApiPromise<Person, People.GetApiPeopleV1ByIdError>`
- **Wire**: `GET /api/people/v1/{id}`
- **Auth**: any of `oauth2AuthorizationCode`, `oauth2ClientCredentials` (scopes: `People.Read`) — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Person`
- **Error**: `Password1Error` with `kind: "api"`, an instance of `People.GetApiPeopleV1ByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorSaaSManagerApplicationsApi"` [404] `ErrorSaaSManagerApplicationsApi` · `"errorSaaSManagerApplicationsApi2"` [409] `ErrorSaaSManagerApplicationsApi` · `"error401"` [401] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `People.GetApiPeopleV1ByIdRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Person` | `personSchema` | `src/models/person.ts` |
| `ErrorSaaSManagerApplicationsApi` | `errorSaaSManagerApplicationsApiSchema` | `src/models/error-saa-smanager-applications-api.ts` |

### getApiPeopleV1ByIdApps

- **Server**: `defaultSaaSManagerApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getApiPeopleV1ByIdApps(request: People.GetApiPeopleV1ByIdAppsRequest, options?: RequestOptions): ApiPromise<PersonAppPage, People.GetApiPeopleV1ByIdAppsError>`
- **Wire**: `GET /api/people/v1/{id}/apps`
- **Auth**: any of `oauth2AuthorizationCode`, `oauth2ClientCredentials` (scopes: `People.Read`) — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PersonAppPage`
- **Error**: `Password1Error` with `kind: "api"`, an instance of `People.GetApiPeopleV1ByIdAppsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorSaaSManagerApplicationsApi"` [400] `ErrorSaaSManagerApplicationsApi` · `"errorSaaSManagerApplicationsApi2"` [404] `ErrorSaaSManagerApplicationsApi` · `"errorSaaSManagerApplicationsApi3"` [409] `ErrorSaaSManagerApplicationsApi` · `"error401"` [401] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `People.GetApiPeopleV1ByIdAppsRequest` (7):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `id` | `path` | `string` | yes | — |
| `filter` | `query` | `string` | no | — |
| `q` | `query` | `string` | no | — |
| `since` | `query` | `Date` (date-time) | no | — |
| `until` | `query` | `Date` (date-time) | no | — |
| `after` | `query` | `string` | no | — |
| `limit` | `query` | `number` | no | `100` |

| Type | Schema value | Source |
| --- | --- | --- |
| `PersonAppPage` | `personAppPageSchema` | `src/models/person-app-page.ts` |
| `ErrorSaaSManagerApplicationsApi` | `errorSaaSManagerApplicationsApiSchema` | `src/models/error-saa-smanager-applications-api.ts` |

### patchApiPeopleV1ById

- **Server**: `defaultSaaSManagerApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `patchApiPeopleV1ById(request: People.PatchApiPeopleV1ByIdRequest, options?: RequestOptions): ApiPromise<Person, People.PatchApiPeopleV1ByIdError>`
- **Wire**: `PATCH /api/people/v1/{id}`
- **Auth**: any of `oauth2AuthorizationCode`, `oauth2ClientCredentials` (scopes: `People.Write`) — the first one configured is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Person`
- **Error**: `Password1Error` with `kind: "api"`, an instance of `People.PatchApiPeopleV1ByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorSaaSManagerApplicationsApi"` [400] `ErrorSaaSManagerApplicationsApi` · `"errorSaaSManagerApplicationsApi2"` [404] `ErrorSaaSManagerApplicationsApi` · `"errorSaaSManagerApplicationsApi3"` [409] `ErrorSaaSManagerApplicationsApi` · `"error401"` [401] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `People.PatchApiPeopleV1ByIdRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `PersonPatch` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PersonPatch` | `personPatchSchema` | `src/models/person-patch.ts` |
| `Person` | `personSchema` | `src/models/person.ts` |
| `ErrorSaaSManagerApplicationsApi` | `errorSaaSManagerApplicationsApiSchema` | `src/models/error-saa-smanager-applications-api.ts` |

### putApiPeopleV1ById

- **Server**: `defaultSaaSManagerApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putApiPeopleV1ById(request: People.PutApiPeopleV1ByIdRequest, options?: RequestOptions): ApiPromise<Person, People.PutApiPeopleV1ByIdError>`
- **Wire**: `PUT /api/people/v1/{id}`
- **Auth**: any of `oauth2AuthorizationCode`, `oauth2ClientCredentials` (scopes: `People.Write`) — the first one configured is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Person`
- **Error**: `Password1Error` with `kind: "api"`, an instance of `People.PutApiPeopleV1ByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorSaaSManagerApplicationsApi"` [400] `ErrorSaaSManagerApplicationsApi` · `"errorSaaSManagerApplicationsApi2"` [404] `ErrorSaaSManagerApplicationsApi` · `"errorSaaSManagerApplicationsApi3"` [409] `ErrorSaaSManagerApplicationsApi` · `"error401"` [401] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `People.PutApiPeopleV1ByIdRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `PersonPut` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PersonPut` | `personPutSchema` | `src/models/person-put.ts` |
| `Person` | `personSchema` | `src/models/person.ts` |
| `ErrorSaaSManagerApplicationsApi` | `errorSaaSManagerApplicationsApiSchema` | `src/models/error-saa-smanager-applications-api.ts` |

