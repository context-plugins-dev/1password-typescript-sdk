<!-- Generated file — do not edit; regenerated with the SDK. -->

# Introspection — operations

Accessor: `client.introspection` · Source: `src/resources/introspection.ts` · 1 operation · Request and error types: namespace `Introspection`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `1password`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### introspectToken

- **Server**: `default1PasswordEventsAuditEventsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `introspectToken(options?: RequestOptions): ApiPromise<TokenIntrospection, Introspection.IntrospectTokenError>`
- **Wire**: `GET /api/v1/introspect`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `TokenIntrospection`
- **Error**: `Password1Error` with `kind: "api"`, an instance of `Introspection.IntrospectTokenError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error1PasswordEventsAuditEventsApi"` [401] `Error1PasswordEventsAuditEventsApi` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `TokenIntrospection` | `tokenIntrospectionSchema` | `src/models/token-introspection.ts` |
| `Error1PasswordEventsAuditEventsApi` | `error1PasswordEventsAuditEventsApiSchema` | `src/models/error1-password-events-audit-events-api.ts` |

