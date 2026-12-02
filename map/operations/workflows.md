<!-- Generated file — do not edit; regenerated with the SDK. -->

# Workflows — operations

Accessor: `client.workflows` · Source: `src/resources/workflows.ts` · 5 operations · Request and error types: namespace `Workflows`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `1password`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getApiWorkflowsV1

- **Server**: `defaultSaaSManagerApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getApiWorkflowsV1(request?: Workflows.GetApiWorkflowsV1Request, options?: RequestOptions): ApiPromise<WorkflowPage, Workflows.GetApiWorkflowsV1Error>`
- **Wire**: `GET /api/workflows/v1`
- **Auth**: any of `oauth2AuthorizationCode`, `oauth2ClientCredentials` (scopes: `Workflows.Read`) — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `WorkflowPage`
- **Error**: `Password1Error` with `kind: "api"`, an instance of `Workflows.GetApiWorkflowsV1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorSaaSManagerApplicationsApi"` [400] `ErrorSaaSManagerApplicationsApi` · `"error401"` [401] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workflows.GetApiWorkflowsV1Request` (6):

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
| `WorkflowPage` | `workflowPageSchema` | `src/models/workflow-page.ts` |
| `ErrorSaaSManagerApplicationsApi` | `errorSaaSManagerApplicationsApiSchema` | `src/models/error-saa-smanager-applications-api.ts` |

### getApiWorkflowsV1ByWorkflowId

- **Server**: `defaultSaaSManagerApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getApiWorkflowsV1ByWorkflowId(request: Workflows.GetApiWorkflowsV1ByWorkflowIdRequest, options?: RequestOptions): ApiPromise<WorkflowPage, Workflows.GetApiWorkflowsV1ByWorkflowIdError>`
- **Wire**: `GET /api/workflows/v1/{workflowId}`
- **Auth**: any of `oauth2AuthorizationCode`, `oauth2ClientCredentials` (scopes: `Workflows.Read`) — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `WorkflowPage`
- **Error**: `Password1Error` with `kind: "api"`, an instance of `Workflows.GetApiWorkflowsV1ByWorkflowIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorSaaSManagerApplicationsApi"` [400] `ErrorSaaSManagerApplicationsApi` · `"error401"` [401] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workflows.GetApiWorkflowsV1ByWorkflowIdRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workflowId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkflowPage` | `workflowPageSchema` | `src/models/workflow-page.ts` |
| `ErrorSaaSManagerApplicationsApi` | `errorSaaSManagerApplicationsApiSchema` | `src/models/error-saa-smanager-applications-api.ts` |

### getApiWorkflowsV1ByWorkflowIdRuns

- **Server**: `defaultSaaSManagerApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getApiWorkflowsV1ByWorkflowIdRuns(request: Workflows.GetApiWorkflowsV1ByWorkflowIdRunsRequest, options?: RequestOptions): ApiPromise<WorkflowRunPage, Workflows.GetApiWorkflowsV1ByWorkflowIdRunsError>`
- **Wire**: `GET /api/workflows/v1/{workflowId}/runs`
- **Auth**: any of `oauth2AuthorizationCode`, `oauth2ClientCredentials` (scopes: `Workflows.Runs.Read`) — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `WorkflowRunPage`
- **Error**: `Password1Error` with `kind: "api"`, an instance of `Workflows.GetApiWorkflowsV1ByWorkflowIdRunsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorSaaSManagerApplicationsApi"` [400] `ErrorSaaSManagerApplicationsApi` · `"errorSaaSManagerApplicationsApi2"` [404] `ErrorSaaSManagerApplicationsApi` · `"error401"` [401] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workflows.GetApiWorkflowsV1ByWorkflowIdRunsRequest` (8):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `workflowId` | `path` | `string` | yes | — |
| `filter` | `query` | `string` | no | — |
| `q` | `query` | `string` | no | — |
| `since` | `query` | `Date` (date-time) | no | — |
| `until` | `query` | `Date` (date-time) | no | — |
| `after` | `query` | `string` | no | — |
| `limit` | `query` | `number` | no | `100` |
| `variables` | `query` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkflowRunPage` | `workflowRunPageSchema` | `src/models/workflow-run-page.ts` |
| `ErrorSaaSManagerApplicationsApi` | `errorSaaSManagerApplicationsApiSchema` | `src/models/error-saa-smanager-applications-api.ts` |

### getApiWorkflowsV1ByWorkflowIdRunsByRunId

- **Server**: `defaultSaaSManagerApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getApiWorkflowsV1ByWorkflowIdRunsByRunId(request: Workflows.GetApiWorkflowsV1ByWorkflowIdRunsByRunIdRequest, options?: RequestOptions): ApiPromise<WorkflowRunPage, Workflows.GetApiWorkflowsV1ByWorkflowIdRunsByRunIdError>`
- **Wire**: `GET /api/workflows/v1/{workflowId}/runs/{runId}`
- **Auth**: any of `oauth2AuthorizationCode`, `oauth2ClientCredentials` (scopes: `Workflows.Runs.Read`) — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `WorkflowRunPage`
- **Error**: `Password1Error` with `kind: "api"`, an instance of `Workflows.GetApiWorkflowsV1ByWorkflowIdRunsByRunIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorSaaSManagerApplicationsApi"` [400] `ErrorSaaSManagerApplicationsApi` · `"errorSaaSManagerApplicationsApi2"` [404] `ErrorSaaSManagerApplicationsApi` · `"error401"` [401] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workflows.GetApiWorkflowsV1ByWorkflowIdRunsByRunIdRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workflowId` | `path` | `string` | yes |
| `runId` | `path` | `string` | yes |
| `variables` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkflowRunPage` | `workflowRunPageSchema` | `src/models/workflow-run-page.ts` |
| `ErrorSaaSManagerApplicationsApi` | `errorSaaSManagerApplicationsApiSchema` | `src/models/error-saa-smanager-applications-api.ts` |

### postApiWorkflowsV1ByWorkflowIdRunsByRunIdFiredSignalsByActivityIdBySignalName

- **Server**: `defaultSaaSManagerApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `postApiWorkflowsV1ByWorkflowIdRunsByRunIdFiredSignalsByActivityIdBySignalName(request: Workflows.PostApiWorkflowsV1ByWorkflowIdRunsByRunIdFiredSignalsByActivityIdBySignalNameRequest, options?: RequestOptions): ApiPromise<undefined, Workflows.PostApiWorkflowsV1ByWorkflowIdRunsByRunIdFiredSignalsByActivityIdBySignalNameError>`
- **Wire**: `POST /api/workflows/v1/{workflowId}/runs/{runId}/firedSignals/{activityId}/{signalName}`
- **Auth**: any of `oauth2AuthorizationCode`, `oauth2ClientCredentials` (scopes: `Workflows.Runs.Execute`) — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `Password1Error` with `kind: "api"`, an instance of `Workflows.PostApiWorkflowsV1ByWorkflowIdRunsByRunIdFiredSignalsByActivityIdBySignalNameError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorSaaSManagerApplicationsApi"` [400] `ErrorSaaSManagerApplicationsApi` · `"errorSaaSManagerApplicationsApi2"` [404] `ErrorSaaSManagerApplicationsApi` · `"errorSaaSManagerApplicationsApi3"` [409] `ErrorSaaSManagerApplicationsApi` · `"error401"` [401] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workflows.PostApiWorkflowsV1ByWorkflowIdRunsByRunIdFiredSignalsByActivityIdBySignalNameRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workflowId` | `path` | `string` | yes |
| `runId` | `path` | `string` | yes |
| `activityId` | `path` | `string` | yes |
| `signalName` | `path` | `string` | yes |
| `iterationId` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ErrorSaaSManagerApplicationsApi` | `errorSaaSManagerApplicationsApiSchema` | `src/models/error-saa-smanager-applications-api.ts` |

