<!-- Generated file — do not edit; regenerated with the SDK. -->

# AuditLog — operations

Accessor: `client.auditLog` · Source: `src/resources/audit-log.ts` · 1 operation · Request and error types: namespace `AuditLog`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `1password`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getApiAuditV1Logs

- **Server**: `defaultSaaSManagerApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getApiAuditV1Logs(request?: AuditLog.GetApiAuditV1LogsRequest, options?: RequestOptions): ApiPromise<LogEvents, AuditLog.GetApiAuditV1LogsError>`
- **Wire**: `GET /api/audit/v1/logs`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `LogEvents`
- **Error**: `Password1Error` with `kind: "api"`, an instance of `AuditLog.GetApiAuditV1LogsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorSaaSManagerApplicationsApi"` [400] `ErrorSaaSManagerApplicationsApi` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AuditLog.GetApiAuditV1LogsRequest` (6):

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
| `LogEvents` | `logEventsSchema` | `src/models/log-events.ts` |
| `ErrorSaaSManagerApplicationsApi` | `errorSaaSManagerApplicationsApiSchema` | `src/models/error-saa-smanager-applications-api.ts` |

