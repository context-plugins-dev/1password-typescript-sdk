<!-- Generated file — do not edit; regenerated with the SDK. -->

# AuditEvents — operations

Accessor: `client.auditEvents` · Source: `src/resources/audit-events.ts` · 1 operation · Request and error types: namespace `AuditEvents`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `1password`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listAuditEventsV2

- **Server**: `default1PasswordEventsAuditEventsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listAuditEventsV2(request: AuditEvents.ListAuditEventsV2Request, options?: RequestOptions): ApiPromise<AuditEventResponse, AuditEvents.ListAuditEventsV2Error>`
- **Wire**: `POST /api/v2/auditevents`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AuditEventResponse`
- **Error**: `Password1Error` with `kind: "api"`, an instance of `AuditEvents.ListAuditEventsV2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error1PasswordEventsAuditEventsApi"` [401] `Error1PasswordEventsAuditEventsApi` · `"error1PasswordEventsAuditEventsApi2"` [429] `Error1PasswordEventsAuditEventsApi` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AuditEvents.ListAuditEventsV2Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `EventRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `EventRequest` | `eventRequestSchema` | `src/models/event-request.ts` |
| `AuditEventResponse` | `auditEventResponseSchema` | `src/models/audit-event-response.ts` |
| `Error1PasswordEventsAuditEventsApi` | `error1PasswordEventsAuditEventsApiSchema` | `src/models/error1-password-events-audit-events-api.ts` |

