<!-- Generated file — do not edit; regenerated with the SDK. -->

# Activity — operations

Accessor: `client.activity` · Source: `src/resources/activity.ts` · 1 operation · Request and error types: namespace `Activity`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `1password`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listActivity

- **Server**: `default1PasswordConnectServerActivityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listActivity(request?: Activity.ListActivityRequest, options?: RequestOptions): ApiPromise<ApiRequestModel[], Activity.ListActivityError>`
- **Wire**: `GET /v1/activity`
- **Auth**: `bearerAuth1PasswordConnectServerActivityApi`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiRequestModel[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `Password1Error` with `kind: "api"`, an instance of `Activity.ListActivityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error1PasswordConnectServerActivityApi"` [401] `Error1PasswordConnectServerActivityApi` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Activity.ListActivityRequest` (2):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `limit` | `query` | `number` | no | `50` |
| `offset` | `query` | `number` | no | `0` |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiRequestModel` | `apiRequestModelSchema` | `src/models/api-request-model.ts` |
| `Error1PasswordConnectServerActivityApi` | `error1PasswordConnectServerActivityApiSchema` | `src/models/error1-password-connect-server-activity-api.ts` |

