<!-- Generated file — do not edit; regenerated with the SDK. -->

# Teams — operations

Accessor: `client.teams` · Source: `src/resources/teams.ts` · 5 operations · Request and error types: namespace `Teams`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `1password`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteApiPeopleV1TeamsById

- **Server**: `defaultSaaSManagerApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteApiPeopleV1TeamsById(request: Teams.DeleteApiPeopleV1TeamsByIdRequest, options?: RequestOptions): ApiPromise<undefined, Teams.DeleteApiPeopleV1TeamsByIdError>`
- **Wire**: `DELETE /api/people/v1/teams/{id}`
- **Auth**: any of `oauth2AuthorizationCode`, `oauth2ClientCredentials` (scopes: `People.Write`) — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `Password1Error` with `kind: "api"`, an instance of `Teams.DeleteApiPeopleV1TeamsByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorSaaSManagerApplicationsApi"` [400] `ErrorSaaSManagerApplicationsApi` · `"errorSaaSManagerApplicationsApi2"` [404] `ErrorSaaSManagerApplicationsApi` · `"error401"` [401] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Teams.DeleteApiPeopleV1TeamsByIdRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ErrorSaaSManagerApplicationsApi` | `errorSaaSManagerApplicationsApiSchema` | `src/models/error-saa-smanager-applications-api.ts` |

### getApiPeopleV1TeamsById

- **Server**: `defaultSaaSManagerApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getApiPeopleV1TeamsById(request: Teams.GetApiPeopleV1TeamsByIdRequest, options?: RequestOptions): ApiPromise<TeamListItem, Teams.GetApiPeopleV1TeamsByIdError>`
- **Wire**: `GET /api/people/v1/teams/{id}`
- **Auth**: any of `oauth2AuthorizationCode`, `oauth2ClientCredentials` (scopes: `People.Read`) — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `TeamListItem`
- **Error**: `Password1Error` with `kind: "api"`, an instance of `Teams.GetApiPeopleV1TeamsByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorSaaSManagerApplicationsApi"` [400] `ErrorSaaSManagerApplicationsApi` · `"errorSaaSManagerApplicationsApi2"` [404] `ErrorSaaSManagerApplicationsApi` · `"error401"` [401] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Teams.GetApiPeopleV1TeamsByIdRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TeamListItem` | `teamListItemSchema` | `src/models/team-list-item.ts` |
| `ErrorSaaSManagerApplicationsApi` | `errorSaaSManagerApplicationsApiSchema` | `src/models/error-saa-smanager-applications-api.ts` |

### getApiPeopleV1TeamsList

- **Server**: `defaultSaaSManagerApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getApiPeopleV1TeamsList(options?: RequestOptions): ApiPromise<TeamListItem[], Teams.GetApiPeopleV1TeamsListError>`
- **Wire**: `GET /api/people/v1/teams/list`
- **Auth**: any of `oauth2AuthorizationCode`, `oauth2ClientCredentials` (scopes: `People.Read`) — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `TeamListItem[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `Password1Error` with `kind: "api"`, an instance of `Teams.GetApiPeopleV1TeamsListError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `TeamListItem` | `teamListItemSchema` | `src/models/team-list-item.ts` |

### getApiPeopleV1TeamsTree

- **Server**: `defaultSaaSManagerApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getApiPeopleV1TeamsTree(options?: RequestOptions): ApiPromise<TeamTree[], Teams.GetApiPeopleV1TeamsTreeError>`
- **Wire**: `GET /api/people/v1/teams/tree`
- **Auth**: any of `oauth2AuthorizationCode`, `oauth2ClientCredentials` (scopes: `People.Read`) — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `TeamTree[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `Password1Error` with `kind: "api"`, an instance of `Teams.GetApiPeopleV1TeamsTreeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `TeamTree` | `teamTreeSchema` | `src/models/team-tree.ts` |

### putApiPeopleV1Teams

- **Server**: `defaultSaaSManagerApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putApiPeopleV1Teams(request?: Teams.PutApiPeopleV1TeamsRequest, options?: RequestOptions): ApiPromise<TeamListItem, Teams.PutApiPeopleV1TeamsError>`
- **Wire**: `PUT /api/people/v1/teams`
- **Auth**: any of `oauth2AuthorizationCode`, `oauth2ClientCredentials` (scopes: `People.Write`) — the first one configured is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `TeamListItem`
- **Error**: `Password1Error` with `kind: "api"`, an instance of `Teams.PutApiPeopleV1TeamsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorSaaSManagerApplicationsApi"` [400] `ErrorSaaSManagerApplicationsApi` · `"errorSaaSManagerApplicationsApi2"` [404] `ErrorSaaSManagerApplicationsApi` · `"error401"` [401] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Teams.PutApiPeopleV1TeamsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `TeamListItem` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TeamListItem` | `teamListItemSchema` | `src/models/team-list-item.ts` |
| `ErrorSaaSManagerApplicationsApi` | `errorSaaSManagerApplicationsApiSchema` | `src/models/error-saa-smanager-applications-api.ts` |

