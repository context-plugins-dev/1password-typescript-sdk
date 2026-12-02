<!-- Generated file — do not edit; regenerated with the SDK. -->

# SignInAttempts — operations

Accessor: `client.signInAttempts` · Source: `src/resources/sign-in-attempts.ts` · 1 operation · Request and error types: namespace `SignInAttempts`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `1password`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listSignInAttemptsV2

- **Server**: `default1PasswordEventsAuditEventsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listSignInAttemptsV2(request: SignInAttempts.ListSignInAttemptsV2Request, options?: RequestOptions): ApiPromise<SignInAttemptResponse, SignInAttempts.ListSignInAttemptsV2Error>`
- **Wire**: `POST /api/v2/signinattempts`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SignInAttemptResponse`
- **Error**: `Password1Error` with `kind: "api"`, an instance of `SignInAttempts.ListSignInAttemptsV2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error1PasswordEventsAuditEventsApi"` [401] `Error1PasswordEventsAuditEventsApi` · `"error1PasswordEventsAuditEventsApi2"` [429] `Error1PasswordEventsAuditEventsApi` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SignInAttempts.ListSignInAttemptsV2Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `EventRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `EventRequest` | `eventRequestSchema` | `src/models/event-request.ts` |
| `SignInAttemptResponse` | `signInAttemptResponseSchema` | `src/models/sign-in-attempt-response.ts` |
| `Error1PasswordEventsAuditEventsApi` | `error1PasswordEventsAuditEventsApiSchema` | `src/models/error1-password-events-audit-events-api.ts` |

