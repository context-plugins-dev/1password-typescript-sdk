<!-- Generated file — do not edit; regenerated with the SDK. -->

# ItemUsages — operations

Accessor: `client.itemUsages` · Source: `src/resources/item-usages.ts` · 1 operation · Request and error types: namespace `ItemUsages`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `1password`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listItemUsagesV2

- **Server**: `default1PasswordEventsAuditEventsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listItemUsagesV2(request: ItemUsages.ListItemUsagesV2Request, options?: RequestOptions): ApiPromise<ItemUsageResponse, ItemUsages.ListItemUsagesV2Error>`
- **Wire**: `POST /api/v2/itemusages`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ItemUsageResponse`
- **Error**: `Password1Error` with `kind: "api"`, an instance of `ItemUsages.ListItemUsagesV2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error1PasswordEventsAuditEventsApi"` [401] `Error1PasswordEventsAuditEventsApi` · `"error1PasswordEventsAuditEventsApi2"` [429] `Error1PasswordEventsAuditEventsApi` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ItemUsages.ListItemUsagesV2Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `EventRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `EventRequest` | `eventRequestSchema` | `src/models/event-request.ts` |
| `ItemUsageResponse` | `itemUsageResponseSchema` | `src/models/item-usage-response.ts` |
| `Error1PasswordEventsAuditEventsApi` | `error1PasswordEventsAuditEventsApiSchema` | `src/models/error1-password-events-audit-events-api.ts` |

