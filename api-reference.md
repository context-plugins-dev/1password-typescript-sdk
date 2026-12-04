# Reference

> Source: [Password1Client](src/client.ts)

## Accounts

> Source: [Accounts](src/resources/accounts.ts)

<details>
<summary><code>createPartnerAccount(request: Accounts.CreatePartnerAccountRequest, options?: RequestOptions): ApiPromise&lt;Account, Accounts.CreatePartnerAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new third-party partner billing account for a customer through the partner billing service. Returns the activation token used to create a partner billing link for the customer to complete provisioning. Append the activation token to a 1Password partnership redemption link to create the customer's partner billing link.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accounts.createPartnerAccount({
    body: { accountUid: "some example string", accountType: AccountType.I, domain: "some example string" },
  });
  // TODO: Handle 'response' of type Account
} catch (err) {
  // TODO: Handle 'err' of type Accounts.CreatePartnerAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accounts
  .createPartnerAccount({
    body: { accountUid: "some example string", accountType: AccountType.I, domain: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Account
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[CreateAccountRequest](src/models/create-account-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accounts.createPartnerAccount(request)`

- **OnSuccess**: <code>[Account](src/models/account.ts)</code>
- **OnError**: throws <code>[Accounts.CreatePartnerAccountError](src/resources/accounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accounts.createPartnerAccount(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Account, Accounts.CreatePartnerAccountError&gt;</code>, with `result.value` of type <code>[Account](src/models/account.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deletePartnerAccount(request: Accounts.DeletePartnerAccountRequest, options?: RequestOptions): ApiPromise&lt;undefined, Accounts.DeletePartnerAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deactivates and removes a customer's third-party billing account from the partner billing service. After deletion, GET requests will no longer return account information for the customer account UID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.accounts.deletePartnerAccount({ accountUid: "some example string" });
} catch (err) {
  // TODO: Handle 'err' of type Accounts.DeletePartnerAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accounts
  .deletePartnerAccount({ accountUid: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountUid</code> | <code>string</code> | The unique identifier for the customer's billing account, supplied by the partner. Can be up to 200 characters long with alphanumeric characters (A-Z, a-z, 0-9), hyphens, and periods. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accounts.deletePartnerAccount(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Accounts.DeletePartnerAccountError](src/resources/accounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accounts.deletePartnerAccount(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Accounts.DeletePartnerAccountError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPartnerAccount(request: Accounts.GetPartnerAccountRequest, options?: RequestOptions): ApiPromise&lt;Account, Accounts.GetPartnerAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns details about a customer's partner billing account, including the account type, domain, status, activation token, and scheduled end date if applicable.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accounts.getPartnerAccount({ accountUid: "some example string" });
  // TODO: Handle 'response' of type Account
} catch (err) {
  // TODO: Handle 'err' of type Accounts.GetPartnerAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accounts.getPartnerAccount({ accountUid: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Account
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountUid</code> | <code>string</code> | The unique identifier for the customer's billing account, supplied by the partner. Can be up to 200 characters long with alphanumeric characters (A-Z, a-z, 0-9), hyphens, and periods. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accounts.getPartnerAccount(request)`

- **OnSuccess**: <code>[Account](src/models/account.ts)</code>
- **OnError**: throws <code>[Accounts.GetPartnerAccountError](src/resources/accounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accounts.getPartnerAccount(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Account, Accounts.GetPartnerAccountError&gt;</code>, with `result.value` of type <code>[Account](src/models/account.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updatePartnerAccount(request: Accounts.UpdatePartnerAccountRequest, options?: RequestOptions): ApiPromise&lt;Account, Accounts.UpdatePartnerAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the date and time a customer's billing account is scheduled to be removed from the partner billing service. Use this endpoint to extend or shorten the billing period for a customer.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accounts.updatePartnerAccount({
    accountUid: "some example string",
    body: {},
  });
  // TODO: Handle 'response' of type Account
} catch (err) {
  // TODO: Handle 'err' of type Accounts.UpdatePartnerAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accounts
  .updatePartnerAccount({ accountUid: "some example string", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Account
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountUid</code> | <code>string</code> | The unique identifier for the customer's billing account, supplied by the partner. Can be up to 200 characters long with alphanumeric characters (A-Z, a-z, 0-9), hyphens, and periods. |
| <code>body</code> | <code>[UpdateAccountRequest](src/models/update-account-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accounts.updatePartnerAccount(request)`

- **OnSuccess**: <code>[Account](src/models/account.ts)</code>
- **OnError**: throws <code>[Accounts.UpdatePartnerAccountError](src/resources/accounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accounts.updatePartnerAccount(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Account, Accounts.UpdatePartnerAccountError&gt;</code>, with `result.value` of type <code>[Account](src/models/account.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Activity

> Source: [Activity](src/resources/activity.ts)

<details>
<summary><code>listActivity(request?: Activity.ListActivityRequest, options?: RequestOptions): ApiPromise&lt;ApiRequestModel[], Activity.ListActivityError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of API requests that have been made to the Connect server. Each activity entry includes the request method, path, timestamp, and result status.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.activity.listActivity();
  // TODO: Handle 'response' of type ApiRequestModel[]
} catch (err) {
  // TODO: Handle 'err' of type Activity.ListActivityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.activity.listActivity().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiRequestModel[]
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>limit?</code> | <code>number</code> | Maximum number of activity records to return.<br>**Default**: 50 |
| <code>offset?</code> | <code>number</code> | Number of activity records to skip before returning results.<br>**Default**: 0 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.activity.listActivity(request)`

- **OnSuccess**: <code>[ApiRequestModel](src/models/api-request-model.ts)[]</code>
- **OnError**: throws <code>[Activity.ListActivityError](src/resources/activity.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.activity.listActivity(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiRequestModel[], Activity.ListActivityError&gt;</code>, with `result.value` of type <code>[ApiRequestModel](src/models/api-request-model.ts)[]</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Applications

> Source: [Applications](src/resources/applications.ts)

<details>
<summary><code>getApiAppsV1(request?: Applications.GetApiAppsV1Request, options?: RequestOptions): ApiPromise&lt;CustomerAppPage, Applications.GetApiAppsV1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a paginated list of the applications in your organization. Use `filter` and
`q` to narrow the results, and follow the `next` link (also provided in the
`link` response header) to page through large result sets.

**Required scope:** `Apps.Read` (Read-only access to applications)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.getApiAppsV1();
  // TODO: Handle 'response' of type CustomerAppPage
} catch (err) {
  // TODO: Handle 'err' of type Applications.GetApiAppsV1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications.getApiAppsV1().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CustomerAppPage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>filter?</code> | <code>string</code> | A SCIM-style filter expression restricting the items returned. See the Filtering section of the introduction for the operators and syntax; the filterable fields are listed per resource.<br><br>**Filterable fields**<br><br>- **string:** `createdBy.email`, `createdBy.name`, `createdBy.userId`, `description`, `id`, `instanceName`, `licenses[name]`, `logoUrl`, `mainCategory.id`, `mainCategory.name`, `name`, `otherCategories[id]`, `otherCategories[name]`, `riskLevel`, `signOnUrl`, `status`, `vendor.id`, `vendor.name`<br>- **date:** `createdDtm`, `lastModifiedDtm`, `licenses[lastModifiedDtm]`, `licenses[renewalDate]`, `licenses[startDate]`, `licenses[terminatedDate]`<br>- **boolean:** `deleted`<br>- **custom fields:** `customFields.<name>`<br><br>**Filter examples**<br><br>- `name eq "Zoom"` — The application named Zoom<br>- `name sw "Bam"` — Applications whose name starts with "Bam", e.g. BambooHR<br>- `vendor.name eq "Microsoft"` — Applications whose vendor is Microsoft<br>- `licenses[renewalDate ge "2022-01-01"]` — Applications with a license that renews on or after 1 Jan 2022<br>- `not (licenses[name] pr)` — Applications with no license plans<br>- `lastModifiedDtm ge "2021-06-01"` — Applications modified on or after 1 Jun 2021<br>- `deleted eq true` — Show deleted applications (excluded by default) |
| <code>q?</code> | <code>string</code> | Free-text search across the resource's displayable fields. |
| <code>since?</code> | <code>Date</code> (date-time) | Only return items modified at or after this ISO-8601 timestamp. |
| <code>until?</code> | <code>Date</code> (date-time) | Only return items modified at or before this ISO-8601 timestamp. |
| <code>after?</code> | <code>string</code> | Opaque pagination cursor supplied by SaaS Manager via the `link` response header and the `next` field. |
| <code>limit?</code> | <code>number</code> | Maximum number of items to return per page (default 100, maximum 1000).<br>**Default**: 100 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.getApiAppsV1(request)`

- **OnSuccess**: <code>[CustomerAppPage](src/models/customer-app-page.ts)</code>
- **OnError**: throws <code>[Applications.GetApiAppsV1Error](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.getApiAppsV1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CustomerAppPage, Applications.GetApiAppsV1Error&gt;</code>, with `result.value` of type <code>[CustomerAppPage](src/models/customer-app-page.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getApiAppsV1ByAppId(request: Applications.GetApiAppsV1ByAppIdRequest, options?: RequestOptions): ApiPromise&lt;App, Applications.GetApiAppsV1ByAppIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Fetches a single application (a managed SaaS app in your organization) by its ID.

**Required scope:** `Apps.Read` (Read-only access to applications)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.getApiAppsV1ByAppId({ appId: "some example string" });
  // TODO: Handle 'response' of type App
} catch (err) {
  // TODO: Handle 'err' of type Applications.GetApiAppsV1ByAppIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications.getApiAppsV1ByAppId({ appId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type App
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>appId</code> | <code>string</code> | The application's SaaS Manager ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.getApiAppsV1ByAppId(request)`

- **OnSuccess**: <code>[App](src/models/app.ts)</code>
- **OnError**: throws <code>[Applications.GetApiAppsV1ByAppIdError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.getApiAppsV1ByAppId(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;App, Applications.GetApiAppsV1ByAppIdError&gt;</code>, with `result.value` of type <code>[App](src/models/app.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getApiAppsV1ByAppIdUsers(request: Applications.GetApiAppsV1ByAppIdUsersRequest, options?: RequestOptions): ApiPromise&lt;CustomerAppUserPage, Applications.GetApiAppsV1ByAppIdUsersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a paginated list of the accounts (users) on a given application. Follow the
`next` link to page through large result sets.

**Required scope:** `Apps.Users.Read` (Read-only access to application accounts)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.getApiAppsV1ByAppIdUsers({ appId: "some example string" });
  // TODO: Handle 'response' of type CustomerAppUserPage
} catch (err) {
  // TODO: Handle 'err' of type Applications.GetApiAppsV1ByAppIdUsersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications
  .getApiAppsV1ByAppIdUsers({ appId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CustomerAppUserPage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>appId</code> | <code>string</code> | - |
| <code>filter?</code> | <code>string</code> | A SCIM-style filter expression restricting the items returned. See the Filtering section of the introduction for the operators and syntax; the filterable fields are listed per resource.<br><br>**Filterable fields**<br><br>- **string:** `email`, `id`, `name`, `status`<br>- **date:** `lastLoginDtm`, `lastModifiedDtm`<br>- **boolean:** `deleted`<br><br><br>**Filter examples**<br><br>- `status eq "Active"` — Accounts that are currently active<br>- `email co "@example.com"` — Accounts with an example.com email address<br>- `lastLoginDtm ge "2024-01-01"` — Accounts that logged in on or after 1 Jan 2024<br>- `not (lastLoginDtm pr)` — Accounts that have never logged in<br>- `deleted eq true` — Show deleted accounts (excluded by default) |
| <code>q?</code> | <code>string</code> | Free-text search across the resource's displayable fields. |
| <code>since?</code> | <code>Date</code> (date-time) | Only return items modified at or after this ISO-8601 timestamp. |
| <code>until?</code> | <code>Date</code> (date-time) | Only return items modified at or before this ISO-8601 timestamp. |
| <code>after?</code> | <code>string</code> | Opaque pagination cursor supplied by SaaS Manager via the `link` response header and the `next` field. |
| <code>limit?</code> | <code>number</code> | Maximum number of items to return per page (default 100, maximum 1000).<br>**Default**: 100 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.getApiAppsV1ByAppIdUsers(request)`

- **OnSuccess**: <code>[CustomerAppUserPage](src/models/customer-app-user-page.ts)</code>
- **OnError**: throws <code>[Applications.GetApiAppsV1ByAppIdUsersError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.getApiAppsV1ByAppIdUsers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CustomerAppUserPage, Applications.GetApiAppsV1ByAppIdUsersError&gt;</code>, with `result.value` of type <code>[CustomerAppUserPage](src/models/customer-app-user-page.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getApiAppsV1Categories(options?: RequestOptions): ApiPromise&lt;HierarchicalTag, Applications.GetApiAppsV1CategoriesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the application category tags as a nested hierarchy.

**Required scope:** `Apps.Read` (Read-only access to applications)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.getApiAppsV1Categories();
  // TODO: Handle 'response' of type HierarchicalTag
} catch (err) {
  // TODO: Handle 'err' of type Applications.GetApiAppsV1CategoriesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications.getApiAppsV1Categories().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type HierarchicalTag
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.getApiAppsV1Categories()`

- **OnSuccess**: <code>[HierarchicalTag](src/models/hierarchical-tag.ts)</code>
- **OnError**: throws <code>[Applications.GetApiAppsV1CategoriesError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.getApiAppsV1Categories().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;HierarchicalTag, Applications.GetApiAppsV1CategoriesError&gt;</code>, with `result.value` of type <code>[HierarchicalTag](src/models/hierarchical-tag.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getApiAppsV1Customfields(request?: Applications.GetApiAppsV1CustomfieldsRequest, options?: RequestOptions): ApiPromise&lt;CustomerAppFieldPage, Applications.GetApiAppsV1CustomfieldsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the application custom fields defined for your organization. Use the field
`lookupKey` values as the keys of the `customFields` object when creating or
updating an application.

**Required scope:** `Apps.Read` (Read-only access to applications)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.getApiAppsV1Customfields();
  // TODO: Handle 'response' of type CustomerAppFieldPage
} catch (err) {
  // TODO: Handle 'err' of type Applications.GetApiAppsV1CustomfieldsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications.getApiAppsV1Customfields().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CustomerAppFieldPage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>filter?</code> | <code>string</code> | A SCIM-style filter expression restricting the items returned. See the Filtering section of the introduction for the operators and syntax; the filterable fields are listed per resource. |
| <code>q?</code> | <code>string</code> | Free-text search across the resource's displayable fields. |
| <code>since?</code> | <code>Date</code> (date-time) | Only return items modified at or after this ISO-8601 timestamp. |
| <code>until?</code> | <code>Date</code> (date-time) | Only return items modified at or before this ISO-8601 timestamp. |
| <code>after?</code> | <code>string</code> | Opaque pagination cursor supplied by SaaS Manager via the `link` response header and the `next` field. |
| <code>limit?</code> | <code>number</code> | Maximum number of items to return per page (default 100, maximum 1000).<br>**Default**: 100 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.getApiAppsV1Customfields(request)`

- **OnSuccess**: <code>[CustomerAppFieldPage](src/models/customer-app-field-page.ts)</code>
- **OnError**: throws <code>[Applications.GetApiAppsV1CustomfieldsError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.getApiAppsV1Customfields(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CustomerAppFieldPage, Applications.GetApiAppsV1CustomfieldsError&gt;</code>, with `result.value` of type <code>[CustomerAppFieldPage](src/models/customer-app-field-page.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>patchApiAppsV1ById(request: Applications.PatchApiAppsV1ByIdRequest, options?: RequestOptions): ApiPromise&lt;App, Applications.PatchApiAppsV1ByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Partially updates an application: only the fields present in the request body are changed.
Omitting a field leaves it untouched, whereas sending an explicit `null` clears it. At
least one field must be supplied.

**Required scope:** `Apps.Write` (Write access to applications)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.patchApiAppsV1ById({
    id: "some example string",
    body: { instanceName: "EMEA Sales", status: StatusAppPatch.Accepted },
  });
  // TODO: Handle 'response' of type App
} catch (err) {
  // TODO: Handle 'err' of type Applications.PatchApiAppsV1ByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications
  .patchApiAppsV1ById({
    id: "some example string",
    body: { instanceName: "EMEA Sales", status: StatusAppPatch.Accepted },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type App
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The application's SaaS Manager ID. |
| <code>body</code> | <code>[AppPatch](src/models/app-patch.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.patchApiAppsV1ById(request)`

- **OnSuccess**: <code>[App](src/models/app.ts)</code>
- **OnError**: throws <code>[Applications.PatchApiAppsV1ByIdError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.patchApiAppsV1ById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;App, Applications.PatchApiAppsV1ByIdError&gt;</code>, with `result.value` of type <code>[App](src/models/app.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postApiAppsV1(request: Applications.PostApiAppsV1Request, options?: RequestOptions): ApiPromise&lt;App, Applications.PostApiAppsV1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds a managed application to your organization. Identify the underlying app with either
`globalAppId` or `globalAppName` (exactly one is required). When supplying a name
that does not match an app in the global catalog, supply `vendorName` and a new local
vendor is created. Returns 409 if the application already exists.

**Required scope:** `Apps.Write` (Write access to applications)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.postApiAppsV1({
    body: { globalAppName: "Zoom", instanceName: "Sales", status: StatusAppPost.Managed },
  });
  // TODO: Handle 'response' of type App
} catch (err) {
  // TODO: Handle 'err' of type Applications.PostApiAppsV1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications
  .postApiAppsV1({ body: { globalAppName: "Zoom", instanceName: "Sales", status: StatusAppPost.Managed } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type App
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[AppPost](src/models/app-post.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.postApiAppsV1(request)`

- **OnSuccess**: <code>[App](src/models/app.ts)</code>
- **OnError**: throws <code>[Applications.PostApiAppsV1Error](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.postApiAppsV1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;App, Applications.PostApiAppsV1Error&gt;</code>, with `result.value` of type <code>[App](src/models/app.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## AuditEvents

> Source: [AuditEvents](src/resources/audit-events.ts)

<details>
<summary><code>listAuditEventsV2(request: AuditEvents.ListAuditEventsV2Request, options?: RequestOptions): ApiPromise&lt;AuditEventResponse, AuditEvents.ListAuditEventsV2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about actions performed by team members within a 1Password account. Each record includes when an action was performed and by whom, along with details about the type and object of the action. The request must include either a cursor from a previous response or a ResetCursor object with a start time.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.auditEvents.listAuditEventsV2({ body: {} });
  // TODO: Handle 'response' of type AuditEventResponse
} catch (err) {
  // TODO: Handle 'err' of type AuditEvents.ListAuditEventsV2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.auditEvents.listAuditEventsV2({ body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AuditEventResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[EventRequest](src/models/event-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.auditEvents.listAuditEventsV2(request)`

- **OnSuccess**: <code>[AuditEventResponse](src/models/audit-event-response.ts)</code>
- **OnError**: throws <code>[AuditEvents.ListAuditEventsV2Error](src/resources/audit-events.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.auditEvents.listAuditEventsV2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AuditEventResponse, AuditEvents.ListAuditEventsV2Error&gt;</code>, with `result.value` of type <code>[AuditEventResponse](src/models/audit-event-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## AuditLog

> Source: [AuditLog](src/resources/audit-log.ts)

<details>
<summary><code>getApiAuditV1Logs(request?: AuditLog.GetApiAuditV1LogsRequest, options?: RequestOptions): ApiPromise&lt;LogEvents, AuditLog.GetApiAuditV1LogsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns audit log events for your organization, oldest first.

The audit log is a continuous, append-only stream. Pagination is cursor-based but differs
from the rest of the SaaS Manager API: the response's `next` field (and the `link` response
header, `rel="next"`) always returns a cursor URL — even on the last page — so you can keep
following it to receive new events as they are written. Page until no further `results` are
returned, then poll the same `next` URL periodically to pick up new events.

Narrow results with `since`/`until` (a time window — by default the last 7 days),
a SCIM-style `filter` (all operators except `[ ]`), or a free-text `q` query (matches the
actor/target name, target email, and exactly matches event ID, event type, target ID and
target type). Use `sortOrder=DESCENDING` to return newest events first. `limit` defaults to
100 (maximum 1000).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.auditLog.getApiAuditV1Logs();
  // TODO: Handle 'response' of type LogEvents
} catch (err) {
  // TODO: Handle 'err' of type AuditLog.GetApiAuditV1LogsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.auditLog.getApiAuditV1Logs().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type LogEvents
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>filter?</code> | <code>string</code> | A SCIM-style filter expression restricting the items returned. See the Filtering section of the introduction for the operators and syntax; the filterable fields are listed per resource.<br><br>**Filterable fields**<br><br>- **string:** `actor.alternateId`, `actor.detail`, `actor.displayName`, `actor.id`, `actor.type`, `client.ipAddress`, `details`, `eventType`, `target.alternateId`, `target.displayName`, `target.id`, `target.type`<br>- **number:** `id`, `uuid`<br>- **date:** `published`<br><br><br>**Filter examples**<br><br>- `eventType eq "employee_login_success"` — Successful login events<br>- `eventType sw "integration_"` — All integration-related events<br>- `actor.alternateId eq "john.doe@example.com"` — Events performed by this user<br>- `target.type eq "CustomerApp"` — Events whose target is an application<br>- `client.ipAddress eq "142.214.38.15"` — Events originating from this IP address<br>- `published ge "2024-01-01"` — Events published on or after 1 Jan 2024 |
| <code>q?</code> | <code>string</code> | Free-text search across the resource's displayable fields. |
| <code>since?</code> | <code>Date</code> (date-time) | Only return items modified at or after this ISO-8601 timestamp. |
| <code>until?</code> | <code>Date</code> (date-time) | Only return items modified at or before this ISO-8601 timestamp. |
| <code>after?</code> | <code>string</code> | Opaque pagination cursor supplied by SaaS Manager via the `link` response header and the `next` field. |
| <code>limit?</code> | <code>number</code> | Maximum number of items to return per page (default 100, maximum 1000).<br>**Default**: 100 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.auditLog.getApiAuditV1Logs(request)`

- **OnSuccess**: <code>[LogEvents](src/models/log-events.ts)</code>
- **OnError**: throws <code>[AuditLog.GetApiAuditV1LogsError](src/resources/audit-log.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.auditLog.getApiAuditV1Logs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;LogEvents, AuditLog.GetApiAuditV1LogsError&gt;</code>, with `result.value` of type <code>[LogEvents](src/models/log-events.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Authentication

> Source: [Authentication](src/resources/authentication.ts)

<details>
<summary><code>getConnectAuthorize(request: Authentication.GetConnectAuthorizeRequest, options?: RequestOptions): ApiPromise&lt;undefined, Authentication.GetConnectAuthorizeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Redirects the user to the SaaS Manager consent screen. After the user consents, the browser is redirected back to `redirect_uri` with a `code` (and `state`) query parameter, which you then exchange for a token at `/connect/token`. This is a browser-redirect endpoint, not a JSON API call.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.authentication.getConnectAuthorize({
    responseType: "some example string",
    clientId: "some example string",
    redirectUri: "some example string",
    scope: "some example string",
  });
} catch (err) {
  // TODO: Handle 'err' of type Authentication.GetConnectAuthorizeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.authentication
  .getConnectAuthorize({
    responseType: "some example string",
    clientId: "some example string",
    redirectUri: "some example string",
    scope: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>responseType</code> | <code>string</code> | Must be `code`. |
| <code>clientId</code> | <code>string</code> | The app's client ID. |
| <code>redirectUri</code> | <code>string</code> | The URL to redirect back to; must match a redirect URI configured on the app. |
| <code>scope</code> | <code>string</code> | Space-separated scopes to request. |
| <code>state?</code> | <code>string</code> | An opaque value echoed back on the redirect; use it to maintain state and prevent CSRF. |
| <code>prompt?</code> | <code>string</code> | Force `login` (re-authenticate) or `consent` (re-consent). |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.authentication.getConnectAuthorize(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Authentication.GetConnectAuthorizeError](src/resources/authentication.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.authentication.getConnectAuthorize(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Authentication.GetConnectAuthorizeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postConnectToken(request: Authentication.PostConnectTokenRequest, options?: RequestOptions): ApiPromise&lt;TokenResponse, Authentication.PostConnectTokenError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Exchanges client credentials (or an authorization code / refresh token) for an access token. The client ID and secret are sent via HTTP Basic authentication. The body is `application/x-www-form-urlencoded`.

- **Client Credentials:** `grant_type=client_credentials` (optional `scope`).
- **Authorization Code:** `grant_type=authorization_code` with `code` and `redirect_uri`.
- **Refresh:** `grant_type=refresh_token` with `refresh_token` (requires the `offline_access` scope).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.authentication.postConnectToken({ grantType: GrantType.ClientCredentials });
  // TODO: Handle 'response' of type TokenResponse
} catch (err) {
  // TODO: Handle 'err' of type Authentication.PostConnectTokenError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.authentication
  .postConnectToken({ grantType: GrantType.ClientCredentials })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TokenResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>grantType</code> | <code>[GrantType](src/models/grant-type.ts)</code> | The OAuth 2.0 grant type. |
| <code>scope?</code> | <code>string</code> | Space-separated scopes to request. Defaults to all scopes configured for the app. |
| <code>code?</code> | <code>string</code> | The authorization code (Authorization Code flow). |
| <code>redirectUri?</code> | <code>string</code> | Must match the redirect URI from the authorization request (Authorization Code flow). |
| <code>refreshToken?</code> | <code>string</code> | The refresh token (Refresh flow). |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.authentication.postConnectToken(request)`

- **OnSuccess**: <code>[TokenResponse](src/models/token-response.ts)</code>
- **OnError**: throws <code>[Authentication.PostConnectTokenError](src/resources/authentication.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.authentication.postConnectToken(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TokenResponse, Authentication.PostConnectTokenError&gt;</code>, with `result.value` of type <code>[TokenResponse](src/models/token-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Contracts

> Source: [Contracts](src/resources/contracts.ts)

<details>
<summary><code>deleteApiContractsV1ById(request: Contracts.DeleteApiContractsV1ByIdRequest, options?: RequestOptions): ApiPromise&lt;undefined, Contracts.DeleteApiContractsV1ByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a contract by its SaaS Manager ID or by your own external ID.

**Required scope:** `Contracts.Write` (Write access to contracts)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.contracts.deleteApiContractsV1ById({ id: "some example string" });
} catch (err) {
  // TODO: Handle 'err' of type Contracts.DeleteApiContractsV1ByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contracts.deleteApiContractsV1ById({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The contract's SaaS Manager ID, or the external ID you assigned when importing it. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contracts.deleteApiContractsV1ById(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Contracts.DeleteApiContractsV1ByIdError](src/resources/contracts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contracts.deleteApiContractsV1ById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Contracts.DeleteApiContractsV1ByIdError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getApiContractsV1(request?: Contracts.GetApiContractsV1Request, options?: RequestOptions): ApiPromise&lt;ContractPage, Contracts.GetApiContractsV1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a paginated list of the contracts in your organization. Use `filter` and
`q` to narrow the results, and follow the `next` link (also provided in the
`link` response header) to page through large result sets.

**Required scope:** `Contracts.Read` (Read-only access to contracts)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contracts.getApiContractsV1();
  // TODO: Handle 'response' of type ContractPage
} catch (err) {
  // TODO: Handle 'err' of type Contracts.GetApiContractsV1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contracts.getApiContractsV1().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ContractPage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>filter?</code> | <code>string</code> | A SCIM-style filter expression restricting the items returned. See the Filtering section of the introduction for the operators and syntax; the filterable fields are listed per resource.<br><br>**Filterable fields**<br><br>- **string:** `createdBy.email`, `createdBy.name`, `createdBy.userId`, `documents[description]`, `documents[id]`, `documents[linkUrl]`, `externalId`, `id`, `lastModifiedBy.email`, `lastModifiedBy.name`, `lastModifiedBy.userId`, `lineItems[currency]`, `lineItems[description]`, `lineItems[externalId]`, `lineItems[id]`, `lineItems[notes]`, `notes`, `paymentMethod`, `type`, `vendorName`<br>- **number:** `lineItems[amount]`, `lineItems[unitCount]`, `terminationNoticeDays`<br>- **date:** `agreementDate`, `createdDtm`, `lastModifiedDtm`, `lineItems[endDate]`, `lineItems[startDate]`, `renewalDate`, `startDate`<br>- **boolean:** `deleted`, `isAutomaticRenewal`<br><br><br>**Filter examples**<br><br>- `vendorName eq "Agilebits Inc"` — Contracts whose vendor is "Agilebits Inc"<br>- `vendorName sw "Micros"` — Contracts with vendors starting with "Micros", e.g. "Microsoft"<br>- `lineItems[unitCount gt 100]` — Contracts with a line item of more than 100 units<br>- `isAutomaticRenewal eq true` — Contracts that automatically renew<br>- `agreementDate ge "2021-06-01"` — Contracts with agreement dates on or after 1 Jun 2021 |
| <code>q?</code> | <code>string</code> | Free-text search across the resource's displayable fields. |
| <code>since?</code> | <code>Date</code> (date-time) | Only return items modified at or after this ISO-8601 timestamp. |
| <code>until?</code> | <code>Date</code> (date-time) | Only return items modified at or before this ISO-8601 timestamp. |
| <code>after?</code> | <code>string</code> | Opaque pagination cursor supplied by SaaS Manager via the `link` response header and the `next` field. |
| <code>limit?</code> | <code>number</code> | Maximum number of items to return per page (default 100, maximum 1000).<br>**Default**: 100 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contracts.getApiContractsV1(request)`

- **OnSuccess**: <code>[ContractPage](src/models/contract-page.ts)</code>
- **OnError**: throws <code>[Contracts.GetApiContractsV1Error](src/resources/contracts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contracts.getApiContractsV1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ContractPage, Contracts.GetApiContractsV1Error&gt;</code>, with `result.value` of type <code>[ContractPage](src/models/contract-page.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getApiContractsV1ById(request: Contracts.GetApiContractsV1ByIdRequest, options?: RequestOptions): ApiPromise&lt;Contract, Contracts.GetApiContractsV1ByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Fetches a single contract by its SaaS Manager ID or by your own external ID.

**Required scope:** `Contracts.Read` (Read-only access to contracts)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contracts.getApiContractsV1ById({ id: "some example string" });
  // TODO: Handle 'response' of type Contract
} catch (err) {
  // TODO: Handle 'err' of type Contracts.GetApiContractsV1ByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contracts.getApiContractsV1ById({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Contract
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The contract's SaaS Manager ID, or the external ID you assigned when importing it. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contracts.getApiContractsV1ById(request)`

- **OnSuccess**: <code>[Contract](src/models/contract.ts)</code>
- **OnError**: throws <code>[Contracts.GetApiContractsV1ByIdError](src/resources/contracts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contracts.getApiContractsV1ById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Contract, Contracts.GetApiContractsV1ByIdError&gt;</code>, with `result.value` of type <code>[Contract](src/models/contract.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putApiContractsV1(request: Contracts.PutApiContractsV1Request, options?: RequestOptions): ApiPromise&lt;Contract, Contracts.PutApiContractsV1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a contract, or updates an existing one matched by its `id` or your own
`externalId`. Either all line items carry an `externalId` or none do. Set the
business owner with `businessOwnerEmail`.

**Required scope:** `Contracts.Write` (Write access to contracts)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contracts.putApiContractsV1({ body: {} });
  // TODO: Handle 'response' of type Contract
} catch (err) {
  // TODO: Handle 'err' of type Contracts.PutApiContractsV1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contracts.putApiContractsV1({ body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Contract
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[Contract](src/models/contract.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contracts.putApiContractsV1(request)`

- **OnSuccess**: <code>[Contract](src/models/contract.ts)</code>
- **OnError**: throws <code>[Contracts.PutApiContractsV1Error](src/resources/contracts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contracts.putApiContractsV1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Contract, Contracts.PutApiContractsV1Error&gt;</code>, with `result.value` of type <code>[Contract](src/models/contract.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Devices

> Source: [Devices](src/resources/devices.ts)

<details>
<summary><code>deleteApiAssetsV1ById(request: Devices.DeleteApiAssetsV1ByIdRequest, options?: RequestOptions): ApiPromise&lt;undefined, Devices.DeleteApiAssetsV1ByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the device with the given SaaS Manager ID.

**Required scope:** `Assets.Write` (Write access to devices)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.devices.deleteApiAssetsV1ById({ id: "some example string" });
} catch (err) {
  // TODO: Handle 'err' of type Devices.DeleteApiAssetsV1ByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.devices.deleteApiAssetsV1ById({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The device's SaaS Manager ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.devices.deleteApiAssetsV1ById(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Devices.DeleteApiAssetsV1ByIdError](src/resources/devices.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.devices.deleteApiAssetsV1ById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Devices.DeleteApiAssetsV1ByIdError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getApiAssetsV1(request?: Devices.GetApiAssetsV1Request, options?: RequestOptions): ApiPromise&lt;DevicePage, Devices.GetApiAssetsV1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a paginated list of the devices in your organization. Use `filter` and
`q` to narrow the results, and follow the `next` link (also provided in the
`link` response header) to page through large result sets.

**Required scope:** `Assets.Read` (Read-only access to devices)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.devices.getApiAssetsV1();
  // TODO: Handle 'response' of type DevicePage
} catch (err) {
  // TODO: Handle 'err' of type Devices.GetApiAssetsV1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.devices.getApiAssetsV1().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DevicePage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>filter?</code> | <code>string</code> | A SCIM-style filter expression restricting the items returned. See the Filtering section of the introduction for the operators and syntax; the filterable fields are listed per resource.<br><br>**Filterable fields**<br><br>- **string:** `assetTag`, `assignedTo.email`, `assignedTo.name`, `assignedTo.userId`, `assignedToEmail`, `createdBy.email`, `createdBy.name`, `createdBy.userId`, `description`, `deviceName`, `hardwareVendor`, `id`, `lastModifiedBy.email`, `lastModifiedBy.name`, `lastModifiedBy.userId`, `location.countryCode`, `location.id`, `location.name`, `locationName`, `modelName`, `netPriceCurrency`, `notes`, `osVersion`, `platform`, `serialNumber`, `status`, `supplier`<br>- **number:** `netPrice`<br>- **date:** `createdDtm`, `disposalDate`, `enrolledDtm`, `lastModifiedDtm`, `lastSyncDtm`, `lifespanExpirationDate`, `purchasedDate`, `warrantyExpirationDate`<br>- **boolean:** `deleted`, `isEncrypted`<br>- **custom fields:** `customFields.<name>`<br><br>**Filter examples**<br><br>- `hardwareVendor co "Dell"` — Devices whose vendor contains "Dell", e.g. "Dell Inc.", "Dell Boomi"<br>- `status eq "Deployed"` — Deployed devices<br>- `customFields.memoryGb gt 12` — Devices where the custom field "memoryGb" is greater than 12<br>- `not (lastSyncDtm pr)` — Devices with no last sync date |
| <code>q?</code> | <code>string</code> | Free-text search across the resource's displayable fields. |
| <code>since?</code> | <code>Date</code> (date-time) | Only return items modified at or after this ISO-8601 timestamp. |
| <code>until?</code> | <code>Date</code> (date-time) | Only return items modified at or before this ISO-8601 timestamp. |
| <code>after?</code> | <code>string</code> | Opaque pagination cursor supplied by SaaS Manager via the `link` response header and the `next` field. |
| <code>limit?</code> | <code>number</code> | Maximum number of items to return per page (default 100, maximum 1000).<br>**Default**: 100 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.devices.getApiAssetsV1(request)`

- **OnSuccess**: <code>[DevicePage](src/models/device-page.ts)</code>
- **OnError**: throws <code>[Devices.GetApiAssetsV1Error](src/resources/devices.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.devices.getApiAssetsV1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DevicePage, Devices.GetApiAssetsV1Error&gt;</code>, with `result.value` of type <code>[DevicePage](src/models/device-page.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getApiAssetsV1ById(request: Devices.GetApiAssetsV1ByIdRequest, options?: RequestOptions): ApiPromise&lt;Device, Devices.GetApiAssetsV1ByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Fetches a single device by its SaaS Manager ID.

**Required scope:** `Assets.Read` (Read-only access to devices)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.devices.getApiAssetsV1ById({ id: "some example string" });
  // TODO: Handle 'response' of type Device
} catch (err) {
  // TODO: Handle 'err' of type Devices.GetApiAssetsV1ByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.devices.getApiAssetsV1ById({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Device
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The device's SaaS Manager ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.devices.getApiAssetsV1ById(request)`

- **OnSuccess**: <code>[Device](src/models/device.ts)</code>
- **OnError**: throws <code>[Devices.GetApiAssetsV1ByIdError](src/resources/devices.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.devices.getApiAssetsV1ById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Device, Devices.GetApiAssetsV1ByIdError&gt;</code>, with `result.value` of type <code>[Device](src/models/device.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getApiAssetsV1Customfields(request?: Devices.GetApiAssetsV1CustomfieldsRequest, options?: RequestOptions): ApiPromise&lt;DeviceCustomFieldPage, Devices.GetApiAssetsV1CustomfieldsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the device custom fields defined for your organization. Use the field
`lookupKey` values as the keys of the `customFields` object when creating or
updating a device.

**Required scope:** `Assets.Read` (Read-only access to devices)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.devices.getApiAssetsV1Customfields();
  // TODO: Handle 'response' of type DeviceCustomFieldPage
} catch (err) {
  // TODO: Handle 'err' of type Devices.GetApiAssetsV1CustomfieldsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.devices.getApiAssetsV1Customfields().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeviceCustomFieldPage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>filter?</code> | <code>string</code> | A SCIM-style filter expression restricting the items returned. See the Filtering section of the introduction for the operators and syntax; the filterable fields are listed per resource. |
| <code>q?</code> | <code>string</code> | Free-text search across the resource's displayable fields. |
| <code>since?</code> | <code>Date</code> (date-time) | Only return items modified at or after this ISO-8601 timestamp. |
| <code>until?</code> | <code>Date</code> (date-time) | Only return items modified at or before this ISO-8601 timestamp. |
| <code>after?</code> | <code>string</code> | Opaque pagination cursor supplied by SaaS Manager via the `link` response header and the `next` field. |
| <code>limit?</code> | <code>number</code> | Maximum number of items to return per page (default 100, maximum 1000).<br>**Default**: 100 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.devices.getApiAssetsV1Customfields(request)`

- **OnSuccess**: <code>[DeviceCustomFieldPage](src/models/device-custom-field-page.ts)</code>
- **OnError**: throws <code>[Devices.GetApiAssetsV1CustomfieldsError](src/resources/devices.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.devices.getApiAssetsV1Customfields(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeviceCustomFieldPage, Devices.GetApiAssetsV1CustomfieldsError&gt;</code>, with `result.value` of type <code>[DeviceCustomFieldPage](src/models/device-custom-field-page.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>patchApiAssetsV1ById(request: Devices.PatchApiAssetsV1ByIdRequest, options?: RequestOptions): ApiPromise&lt;Device, Devices.PatchApiAssetsV1ByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Partially updates a device: only the fields present in the request body are changed. Omitting
a field leaves it untouched, whereas sending an explicit `null` clears it. At least one
field must be supplied.

**Required scope:** `Assets.Write` (Write access to devices)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.devices.patchApiAssetsV1ById({
    id: "some example string",
    body: {
      status: "Deployed",
      assignedToEmail: "john.doe@example.com",
      locationName: "London, UK",
      customFields: { user_department: "Engineering" },
    },
  });
  // TODO: Handle 'response' of type Device
} catch (err) {
  // TODO: Handle 'err' of type Devices.PatchApiAssetsV1ByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.devices
  .patchApiAssetsV1ById({
    id: "some example string",
    body: {
      status: "Deployed",
      assignedToEmail: "john.doe@example.com",
      locationName: "London, UK",
      customFields: { user_department: "Engineering" },
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Device
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The device's SaaS Manager ID. |
| <code>body</code> | <code>[DevicePatch](src/models/device-patch.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.devices.patchApiAssetsV1ById(request)`

- **OnSuccess**: <code>[Device](src/models/device.ts)</code>
- **OnError**: throws <code>[Devices.PatchApiAssetsV1ByIdError](src/resources/devices.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.devices.patchApiAssetsV1ById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Device, Devices.PatchApiAssetsV1ByIdError&gt;</code>, with `result.value` of type <code>[Device](src/models/device.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putApiAssetsV1ById(request: Devices.PutApiAssetsV1ByIdRequest, options?: RequestOptions): ApiPromise&lt;Device, Devices.PutApiAssetsV1ByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new device, or fully replaces an existing one when an ID is supplied (in the route
or in the body). When creating, `hardwareVendor` and `modelName` are required.
Assign the device to a person with `assignedToEmail` and to a location with
`locationName` (a location is created if needed). `netPrice` is converted to your
base currency.

**Required scope:** `Assets.Write` (Write access to devices)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.devices.putApiAssetsV1ById({ id: "some example string", body: {} });
  // TODO: Handle 'response' of type Device
} catch (err) {
  // TODO: Handle 'err' of type Devices.PutApiAssetsV1ByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.devices.putApiAssetsV1ById({ id: "some example string", body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Device
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Optional SaaS Manager device ID to replace. If omitted a new device is created. |
| <code>body</code> | <code>[Device](src/models/device.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.devices.putApiAssetsV1ById(request)`

- **OnSuccess**: <code>[Device](src/models/device.ts)</code>
- **OnError**: throws <code>[Devices.PutApiAssetsV1ByIdError](src/resources/devices.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.devices.putApiAssetsV1ById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Device, Devices.PutApiAssetsV1ByIdError&gt;</code>, with `result.value` of type <code>[Device](src/models/device.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Files

> Source: [Files](src/resources/files.ts)

<details>
<summary><code>getFileById(request: Files.GetFileByIdRequest, options?: RequestOptions): ApiPromise&lt;File, Files.GetFileByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the metadata for a specific file attached to an item within the specified vault.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.files.getFileById({
    vaultUuid: "00000000-0000-0000-0000-000000000000",
    itemUuid: "00000000-0000-0000-0000-000000000000",
    fileUuid: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type File
} catch (err) {
  // TODO: Handle 'err' of type Files.GetFileByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.files
  .getFileById({
    vaultUuid: "00000000-0000-0000-0000-000000000000",
    itemUuid: "00000000-0000-0000-0000-000000000000",
    fileUuid: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type File
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>vaultUuid</code> | <code>string</code> | The UUID of the vault. |
| <code>itemUuid</code> | <code>string</code> | The UUID of the item. |
| <code>fileUuid</code> | <code>string</code> | The UUID of the file. |
| <code>inlineFiles?</code> | <code>boolean</code> | When set to true, file content is included inline in the response.<br>**Default**: false |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.files.getFileById(request)`

- **OnSuccess**: <code>[File](src/models/file.ts)</code>
- **OnError**: throws <code>[Files.GetFileByIdError](src/resources/files.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.files.getFileById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;File, Files.GetFileByIdError&gt;</code>, with `result.value` of type <code>[File](src/models/file.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getFileContent(request: Files.GetFileContentRequest, options?: RequestOptions): ApiPromise&lt;BinaryContent, Files.GetFileContentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the raw content of a specific file attached to an item within the specified vault. The response is the binary file content.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.files.getFileContent({
    vaultUuid: "00000000-0000-0000-0000-000000000000",
    itemUuid: "00000000-0000-0000-0000-000000000000",
    fileUuid: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type BinaryContent
} catch (err) {
  // TODO: Handle 'err' of type Files.GetFileContentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.files
  .getFileContent({
    vaultUuid: "00000000-0000-0000-0000-000000000000",
    itemUuid: "00000000-0000-0000-0000-000000000000",
    fileUuid: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BinaryContent
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>vaultUuid</code> | <code>string</code> | The UUID of the vault. |
| <code>itemUuid</code> | <code>string</code> | The UUID of the item. |
| <code>fileUuid</code> | <code>string</code> | The UUID of the file. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.files.getFileContent(request)`

- **OnSuccess**: <code>BinaryContent</code>
- **OnError**: throws <code>[Files.GetFileContentError](src/resources/files.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.files.getFileContent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BinaryContent, Files.GetFileContentError&gt;</code>, with `result.value` of type <code>BinaryContent</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listFiles(request: Files.ListFilesRequest, options?: RequestOptions): ApiPromise&lt;File[], Files.ListFilesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of all files attached to the specified item within the given vault. Each file entry includes its unique identifier, name, size, and content path.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.files.listFiles({
    vaultUuid: "00000000-0000-0000-0000-000000000000",
    itemUuid: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type File[]
} catch (err) {
  // TODO: Handle 'err' of type Files.ListFilesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.files
  .listFiles({
    vaultUuid: "00000000-0000-0000-0000-000000000000",
    itemUuid: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type File[]
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>vaultUuid</code> | <code>string</code> | The UUID of the vault. |
| <code>itemUuid</code> | <code>string</code> | The UUID of the item. |
| <code>inlineFiles?</code> | <code>boolean</code> | When set to true, file content is included inline in the response.<br>**Default**: false |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.files.listFiles(request)`

- **OnSuccess**: <code>[File](src/models/file.ts)[]</code>
- **OnError**: throws <code>[Files.ListFilesError](src/resources/files.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.files.listFiles(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;File[], Files.ListFilesError&gt;</code>, with `result.value` of type <code>[File](src/models/file.ts)[]</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Health

> Source: [Health](src/resources/health.ts)

<details>
<summary><code>getHealth(options?: RequestOptions): ApiPromise&lt;ServerHealth, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns detailed information about the state of the Connect server and its service dependencies, including the 1Password service connectivity status.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.health.getHealth();
  // TODO: Handle 'response' of type ServerHealth
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.health.getHealth().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ServerHealth
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.health.getHealth()`

- **OnSuccess**: <code>[ServerHealth](src/models/server-health.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.health.getHealth().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ServerHealth, ApiError&gt;</code>, with `result.value` of type <code>[ServerHealth](src/models/server-health.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHeartbeat(options?: RequestOptions): ApiPromise&lt;string, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a simple response to indicate that the Connect server is active and responding to requests. This endpoint does not require authentication.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.health.getHeartbeat();
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.health.getHeartbeat().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.health.getHeartbeat()`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.health.getHeartbeat().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, ApiError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Introspection

> Source: [Introspection](src/resources/introspection.ts)

<details>
<summary><code>introspectToken(options?: RequestOptions): ApiPromise&lt;TokenIntrospection, Introspection.IntrospectTokenError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the token used for authentication, including its UUID, features, and the account it belongs to.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.introspection.introspectToken();
  // TODO: Handle 'response' of type TokenIntrospection
} catch (err) {
  // TODO: Handle 'err' of type Introspection.IntrospectTokenError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.introspection.introspectToken().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TokenIntrospection
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.introspection.introspectToken()`

- **OnSuccess**: <code>[TokenIntrospection](src/models/token-introspection.ts)</code>
- **OnError**: throws <code>[Introspection.IntrospectTokenError](src/resources/introspection.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.introspection.introspectToken().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TokenIntrospection, Introspection.IntrospectTokenError&gt;</code>, with `result.value` of type <code>[TokenIntrospection](src/models/token-introspection.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ItemUsages

> Source: [ItemUsages](src/resources/item-usages.ts)

<details>
<summary><code>listItemUsagesV2(request: ItemUsages.ListItemUsagesV2Request, options?: RequestOptions): ApiPromise&lt;ItemUsageResponse, ItemUsages.ListItemUsagesV2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about items in shared vaults that have been modified, accessed, or used. Each record includes the name and IP address of the user who accessed the item, when the item was accessed, the action performed, the vault where the item is stored, and item details. The request must include either a cursor from a previous response or a ResetCursor object with a start time.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.itemUsages.listItemUsagesV2({ body: {} });
  // TODO: Handle 'response' of type ItemUsageResponse
} catch (err) {
  // TODO: Handle 'err' of type ItemUsages.ListItemUsagesV2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.itemUsages.listItemUsagesV2({ body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ItemUsageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[EventRequest](src/models/event-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.itemUsages.listItemUsagesV2(request)`

- **OnSuccess**: <code>[ItemUsageResponse](src/models/item-usage-response.ts)</code>
- **OnError**: throws <code>[ItemUsages.ListItemUsagesV2Error](src/resources/item-usages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.itemUsages.listItemUsagesV2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ItemUsageResponse, ItemUsages.ListItemUsagesV2Error&gt;</code>, with `result.value` of type <code>[ItemUsageResponse](src/models/item-usage-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Items

> Source: [Items](src/resources/items.ts)

<details>
<summary><code>createItem(request: Items.CreateItemRequest, options?: RequestOptions): ApiPromise&lt;FullItem, Items.CreateItemError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new item in the specified vault. The request body must include a FullItem object containing the information needed to create the item, including the vault reference, category, title, and fields.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.items.createItem({
    vaultUuid: "00000000-0000-0000-0000-000000000000",
    body: {},
  });
  // TODO: Handle 'response' of type FullItem
} catch (err) {
  // TODO: Handle 'err' of type Items.CreateItemError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.items
  .createItem({ vaultUuid: "00000000-0000-0000-0000-000000000000", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FullItem
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>vaultUuid</code> | <code>string</code> | The UUID of the vault. |
| <code>body</code> | <code>[FullItem](src/models/full-item.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.items.createItem(request)`

- **OnSuccess**: <code>[FullItem](src/models/full-item.ts)</code>
- **OnError**: throws <code>[Items.CreateItemError](src/resources/items.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.items.createItem(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FullItem, Items.CreateItemError&gt;</code>, with `result.value` of type <code>[FullItem](src/models/full-item.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteItem(request: Items.DeleteItemRequest, options?: RequestOptions): ApiPromise&lt;undefined, Items.DeleteItemError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Permanently deletes an item identified by its UUID from the specified vault. This action cannot be undone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.items.deleteItem({
    vaultUuid: "00000000-0000-0000-0000-000000000000",
    itemUuid: "00000000-0000-0000-0000-000000000000",
  });
} catch (err) {
  // TODO: Handle 'err' of type Items.DeleteItemError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.items
  .deleteItem({
    vaultUuid: "00000000-0000-0000-0000-000000000000",
    itemUuid: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>vaultUuid</code> | <code>string</code> | The UUID of the vault. |
| <code>itemUuid</code> | <code>string</code> | The UUID of the item. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.items.deleteItem(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Items.DeleteItemError](src/resources/items.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.items.deleteItem(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Items.DeleteItemError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getItemById(request: Items.GetItemByIdRequest, options?: RequestOptions): ApiPromise&lt;FullItem, Items.GetItemByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the full details of an item identified by its UUID within the specified vault. This includes all fields, sections, URLs, and associated metadata.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.items.getItemById({
    vaultUuid: "00000000-0000-0000-0000-000000000000",
    itemUuid: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type FullItem
} catch (err) {
  // TODO: Handle 'err' of type Items.GetItemByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.items
  .getItemById({
    vaultUuid: "00000000-0000-0000-0000-000000000000",
    itemUuid: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FullItem
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>vaultUuid</code> | <code>string</code> | The UUID of the vault. |
| <code>itemUuid</code> | <code>string</code> | The UUID of the item. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.items.getItemById(request)`

- **OnSuccess**: <code>[FullItem](src/models/full-item.ts)</code>
- **OnError**: throws <code>[Items.GetItemByIdError](src/resources/items.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.items.getItemById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FullItem, Items.GetItemByIdError&gt;</code>, with `result.value` of type <code>[FullItem](src/models/full-item.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listItems(request: Items.ListItemsRequest, options?: RequestOptions): ApiPromise&lt;Item1PasswordConnectServerItemsApi[], Items.ListItemsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of items stored in the specified vault. Results can be filtered by title using the filter query parameter. Each returned item includes basic metadata but not the full item details or field values.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.items.listItems({ vaultUuid: "00000000-0000-0000-0000-000000000000" });
  // TODO: Handle 'response' of type Item1PasswordConnectServerItemsApi[]
} catch (err) {
  // TODO: Handle 'err' of type Items.ListItemsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.items
  .listItems({ vaultUuid: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Item1PasswordConnectServerItemsApi[]
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>vaultUuid</code> | <code>string</code> | The UUID of the vault. |
| <code>filter?</code> | <code>string</code> | A SCIM-style filter to narrow results. For example, use title eq "Example" to filter items by title. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.items.listItems(request)`

- **OnSuccess**: <code>[Item1PasswordConnectServerItemsApi](src/models/item1-password-connect-server-items-api.ts)[]</code>
- **OnError**: throws <code>[Items.ListItemsError](src/resources/items.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.items.listItems(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Item1PasswordConnectServerItemsApi[], Items.ListItemsError&gt;</code>, with `result.value` of type <code>[Item1PasswordConnectServerItemsApi](src/models/item1-password-connect-server-items-api.ts)[]</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>patchItem(request: Items.PatchItemRequest, options?: RequestOptions): ApiPromise&lt;FullItem, Items.PatchItemError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Applies an add, remove, or replace operation on an item or the fields of an item using the RFC6902 JSON Patch document standard. This allows partial updates to items without replacing the entire object.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.items.patchItem({
    vaultUuid: "00000000-0000-0000-0000-000000000000",
    itemUuid: "00000000-0000-0000-0000-000000000000",
    body: [{ op: Op.Add, path: "some example string" }],
  });
  // TODO: Handle 'response' of type FullItem
} catch (err) {
  // TODO: Handle 'err' of type Items.PatchItemError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.items
  .patchItem({
    vaultUuid: "00000000-0000-0000-0000-000000000000",
    itemUuid: "00000000-0000-0000-0000-000000000000",
    body: [{ op: Op.Add, path: "some example string" }],
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FullItem
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>vaultUuid</code> | <code>string</code> | The UUID of the vault. |
| <code>itemUuid</code> | <code>string</code> | The UUID of the item. |
| <code>body</code> | <code>[JsonPatch](src/models/json-patch.ts)[]</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.items.patchItem(request)`

- **OnSuccess**: <code>[FullItem](src/models/full-item.ts)</code>
- **OnError**: throws <code>[Items.PatchItemError](src/resources/items.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.items.patchItem(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FullItem, Items.PatchItemError&gt;</code>, with `result.value` of type <code>[FullItem](src/models/full-item.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>replaceItem(request: Items.ReplaceItemRequest, options?: RequestOptions): ApiPromise&lt;FullItem, Items.ReplaceItemError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Replaces an entire item with new fields and values in the specified vault. The request body must include a complete FullItem object that will replace the existing item.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.items.replaceItem({
    vaultUuid: "00000000-0000-0000-0000-000000000000",
    itemUuid: "00000000-0000-0000-0000-000000000000",
    body: {},
  });
  // TODO: Handle 'response' of type FullItem
} catch (err) {
  // TODO: Handle 'err' of type Items.ReplaceItemError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.items
  .replaceItem({
    vaultUuid: "00000000-0000-0000-0000-000000000000",
    itemUuid: "00000000-0000-0000-0000-000000000000",
    body: {},
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FullItem
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>vaultUuid</code> | <code>string</code> | The UUID of the vault. |
| <code>itemUuid</code> | <code>string</code> | The UUID of the item. |
| <code>body</code> | <code>[FullItem](src/models/full-item.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.items.replaceItem(request)`

- **OnSuccess**: <code>[FullItem](src/models/full-item.ts)</code>
- **OnError**: throws <code>[Items.ReplaceItemError](src/resources/items.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.items.replaceItem(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FullItem, Items.ReplaceItemError&gt;</code>, with `result.value` of type <code>[FullItem](src/models/full-item.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Metrics

> Source: [Metrics](src/resources/metrics.ts)

<details>
<summary><code>getMetrics(options?: RequestOptions): ApiPromise&lt;string, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns Prometheus-compatible metrics about the Connect server including request counts, latencies, and resource usage.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.metrics.getMetrics();
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.metrics.getMetrics().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.metrics.getMetrics()`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.metrics.getMetrics().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, ApiError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## People

> Source: [People](src/resources/people.ts)

<details>
<summary><code>getApiPeopleV1(request?: People.GetApiPeopleV1Request, options?: RequestOptions): ApiPromise&lt;PersonPage, People.GetApiPeopleV1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a paginated list of the people in your organization. Use `filter` and
`q` to narrow the results, and follow the `next` link (also provided in the
`link` response header) to page through large result sets.

**Required scope:** `People.Read` (Read-only access to people and teams)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.people.getApiPeopleV1();
  // TODO: Handle 'response' of type PersonPage
} catch (err) {
  // TODO: Handle 'err' of type People.GetApiPeopleV1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.people.getApiPeopleV1().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PersonPage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>filter?</code> | <code>string</code> | A SCIM-style filter expression restricting the items returned. See the Filtering section of the introduction for the operators and syntax; the filterable fields are listed per resource.<br><br>**Filterable fields**<br><br>- **string:** `aliases`, `costCenter`, `costCenterId`, `createdBy.email`, `createdBy.name`, `createdBy.userId`, `email`, `employeeId`, `firstName`, `id`, `jobTitle`, `lastModifiedBy.email`, `lastModifiedBy.name`, `lastModifiedBy.userId`, `lastName`, `location`, `locationCountryCode`, `locationId`, `locationTimezone`, `loginName`, `organizationalUnit`, `personType`, `personalAddress.city`, `personalAddress.countryCode`, `personalAddress.stateOrProvince`, `personalAddress.streetAddress1`, `personalAddress.streetAddress2`, `personalAddress.zipOrPostalCode`, `phoneNumber`, `status`, `teams[id]`, `teams[name]`, `timezone`<br>- **date:** `createdDtm`, `lastModifiedDtm`, `leavingDate`, `startDate`<br>- **custom fields:** `customFields.<name>`<br><br>**Filter examples**<br><br>- `email eq "john.doe@example.com"` — The person with this email address<br>- `firstName sw "Jan"` — People whose first name starts with "Jan"<br>- `teams[name eq "Developers"]` — People in the Developers team<br>- `not (leavingDate pr)` — People with no leaving date<br>- `status eq "Active" and lastModifiedDtm ge "2024-01-01"` — Active people modified on or after 1 Jan 2024 |
| <code>q?</code> | <code>string</code> | Free-text search across the resource's displayable fields. |
| <code>since?</code> | <code>Date</code> (date-time) | Only return items modified at or after this ISO-8601 timestamp. |
| <code>until?</code> | <code>Date</code> (date-time) | Only return items modified at or before this ISO-8601 timestamp. |
| <code>after?</code> | <code>string</code> | Opaque pagination cursor supplied by SaaS Manager via the `link` response header and the `next` field. |
| <code>limit?</code> | <code>number</code> | Maximum number of items to return per page (default 100, maximum 1000).<br>**Default**: 100 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.people.getApiPeopleV1(request)`

- **OnSuccess**: <code>[PersonPage](src/models/person-page.ts)</code>
- **OnError**: throws <code>[People.GetApiPeopleV1Error](src/resources/people.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.people.getApiPeopleV1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PersonPage, People.GetApiPeopleV1Error&gt;</code>, with `result.value` of type <code>[PersonPage](src/models/person-page.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getApiPeopleV1ById(request: People.GetApiPeopleV1ByIdRequest, options?: RequestOptions): ApiPromise&lt;Person, People.GetApiPeopleV1ByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Fetches a single person by their SaaS Manager ID (a UUID) or by email address. If an email
address matches more than one person a 409 Conflict is returned.

**Required scope:** `People.Read` (Read-only access to people and teams)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.people.getApiPeopleV1ById({ id: "some example string" });
  // TODO: Handle 'response' of type Person
} catch (err) {
  // TODO: Handle 'err' of type People.GetApiPeopleV1ByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.people.getApiPeopleV1ById({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Person
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The person's SaaS Manager ID (UUID) or an email address. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.people.getApiPeopleV1ById(request)`

- **OnSuccess**: <code>[Person](src/models/person.ts)</code>
- **OnError**: throws <code>[People.GetApiPeopleV1ByIdError](src/resources/people.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.people.getApiPeopleV1ById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Person, People.GetApiPeopleV1ByIdError&gt;</code>, with `result.value` of type <code>[Person](src/models/person.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getApiPeopleV1ByIdApps(request: People.GetApiPeopleV1ByIdAppsRequest, options?: RequestOptions): ApiPromise&lt;PersonAppPage, People.GetApiPeopleV1ByIdAppsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a paginated list of the applications a person has an account on, identified by their
SaaS Manager ID or email address. If an email address matches more than one person a 409
Conflict is returned.

**Required scope:** `People.Read` (Read-only access to people and teams)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.people.getApiPeopleV1ByIdApps({ id: "some example string" });
  // TODO: Handle 'response' of type PersonAppPage
} catch (err) {
  // TODO: Handle 'err' of type People.GetApiPeopleV1ByIdAppsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.people.getApiPeopleV1ByIdApps({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PersonAppPage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The person's SaaS Manager ID (UUID) or an email address. |
| <code>filter?</code> | <code>string</code> | A SCIM-style filter expression restricting the items returned. See the Filtering section of the introduction for the operators and syntax; the filterable fields are listed per resource.<br><br>**Filterable fields**<br><br>- **string:** `appUser.email`, `appUser.id`, `appUser.name`, `appUser.status`, `app[status]`, `id`, `name`, `status`<br>- **date:** `appUser.lastLoginDtm`, `appUser.lastModifiedDtm`<br>- **boolean:** `appUser.deleted`<br><br><br>**Filter examples**<br><br>- `name sw "Sales"` — Applications whose name starts with "Sales"<br>- `appUser.status eq "Active"` — Applications where the person's account is active<br>- `appUser.lastLoginDtm ge "2024-01-01"` — Applications the person logged in to on or after 1 Jan 2024 |
| <code>q?</code> | <code>string</code> | Free-text search across the resource's displayable fields. |
| <code>since?</code> | <code>Date</code> (date-time) | Only return items modified at or after this ISO-8601 timestamp. |
| <code>until?</code> | <code>Date</code> (date-time) | Only return items modified at or before this ISO-8601 timestamp. |
| <code>after?</code> | <code>string</code> | Opaque pagination cursor supplied by SaaS Manager via the `link` response header and the `next` field. |
| <code>limit?</code> | <code>number</code> | Maximum number of items to return per page (default 100, maximum 1000).<br>**Default**: 100 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.people.getApiPeopleV1ByIdApps(request)`

- **OnSuccess**: <code>[PersonAppPage](src/models/person-app-page.ts)</code>
- **OnError**: throws <code>[People.GetApiPeopleV1ByIdAppsError](src/resources/people.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.people.getApiPeopleV1ByIdApps(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PersonAppPage, People.GetApiPeopleV1ByIdAppsError&gt;</code>, with `result.value` of type <code>[PersonAppPage](src/models/person-app-page.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>patchApiPeopleV1ById(request: People.PatchApiPeopleV1ByIdRequest, options?: RequestOptions): ApiPromise&lt;Person, People.PatchApiPeopleV1ByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Partially updates a person: only the fields present in the request body are changed.
Omitting a field leaves it untouched, whereas sending an explicit `null` clears it.
At least one field must be supplied.

**Required scope:** `People.Write` (Write access to people and teams)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.people.patchApiPeopleV1ById({
    id: "some example string",
    body: {
      jobTitle: "Senior Customer Success Manager",
      costCenter: "Customer Success",
      lineManagerEmail: "jane.smith@example.com",
    },
  });
  // TODO: Handle 'response' of type Person
} catch (err) {
  // TODO: Handle 'err' of type People.PatchApiPeopleV1ByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.people
  .patchApiPeopleV1ById({
    id: "some example string",
    body: {
      jobTitle: "Senior Customer Success Manager",
      costCenter: "Customer Success",
      lineManagerEmail: "jane.smith@example.com",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Person
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The person's SaaS Manager ID (UUID) or an email address. |
| <code>body?</code> | <code>[PersonPatch](src/models/person-patch.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.people.patchApiPeopleV1ById(request)`

- **OnSuccess**: <code>[Person](src/models/person.ts)</code>
- **OnError**: throws <code>[People.PatchApiPeopleV1ByIdError](src/resources/people.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.people.patchApiPeopleV1ById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Person, People.PatchApiPeopleV1ByIdError&gt;</code>, with `result.value` of type <code>[Person](src/models/person.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putApiPeopleV1ById(request: People.PutApiPeopleV1ByIdRequest, options?: RequestOptions): ApiPromise&lt;Person, People.PutApiPeopleV1ByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new person, or fully replaces an existing one when an ID is supplied (in the
route or in the body). When creating, the email address must not already be in use.
Set the line manager with lineManagerId or lineManagerEmail. Team membership is replaced
wholesale: supply either teams (by ID or name) or teamIds (not both) — omitting both
removes the person's manually-assigned teams.

**Required scope:** `People.Write` (Write access to people and teams)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.people.putApiPeopleV1ById({ id: "some example string" });
  // TODO: Handle 'response' of type Person
} catch (err) {
  // TODO: Handle 'err' of type People.PutApiPeopleV1ByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.people.putApiPeopleV1ById({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Person
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Optional SaaS Manager person ID (UUID) to replace. If omitted a new person is created. |
| <code>body?</code> | <code>[PersonPut](src/models/person-put.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.people.putApiPeopleV1ById(request)`

- **OnSuccess**: <code>[Person](src/models/person.ts)</code>
- **OnError**: throws <code>[People.PutApiPeopleV1ByIdError](src/resources/people.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.people.putApiPeopleV1ById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Person, People.PutApiPeopleV1ByIdError&gt;</code>, with `result.value` of type <code>[Person](src/models/person.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Scim

> Source: [Scim](src/resources/scim.ts)

<details>
<summary><code>deleteApiScimV2UsersByUserId(request: Scim.DeleteApiScimV2UsersByUserIdRequest, options?: RequestOptions): ApiPromise&lt;undefined, Scim.DeleteApiScimV2UsersByUserIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes a user's SaaS Manager access, following the SCIM 2.0 protocol (RFC 7644). Returns
204 No Content on success. System-managed and EPM-managed users cannot be deleted (400).

**Required scope:** `Users.Write` (Write access to users with access to SaaS Manager)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.scim.deleteApiScimV2UsersByUserId({ userId: "00000000-0000-0000-0000-000000000000" });
} catch (err) {
  // TODO: Handle 'err' of type Scim.DeleteApiScimV2UsersByUserIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.scim
  .deleteApiScimV2UsersByUserId({ userId: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>userId</code> | <code>string</code> | The user's SCIM resource ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.scim.deleteApiScimV2UsersByUserId(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Scim.DeleteApiScimV2UsersByUserIdError](src/resources/scim.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.scim.deleteApiScimV2UsersByUserId(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Scim.DeleteApiScimV2UsersByUserIdError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getApiScimV2ResourceTypes(request?: Scim.GetApiScimV2ResourceTypesRequest, options?: RequestOptions): ApiPromise&lt;ScimResourceTypeScimListResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the SCIM 2.0 resource types this provider exposes (RFC 7643), in a SCIM `ListResponse`
envelope. SCIM clients read this during discovery. Per the SCIM standard, supplying a `filter`
is not permitted.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.scim.getApiScimV2ResourceTypes();
  // TODO: Handle 'response' of type ScimResourceTypeScimListResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.scim.getApiScimV2ResourceTypes().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ScimResourceTypeScimListResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>filter?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.scim.getApiScimV2ResourceTypes(request)`

- **OnSuccess**: <code>[ScimResourceTypeScimListResponse](src/models/scim-resource-type-scim-list-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.scim.getApiScimV2ResourceTypes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ScimResourceTypeScimListResponse, ApiError&gt;</code>, with `result.value` of type <code>[ScimResourceTypeScimListResponse](src/models/scim-resource-type-scim-list-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getApiScimV2ResourceTypesUser(options?: RequestOptions): ApiPromise&lt;ScimResourceType, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the SCIM 2.0 "User" resource type definition (RFC 7643).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.scim.getApiScimV2ResourceTypesUser();
  // TODO: Handle 'response' of type ScimResourceType
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.scim.getApiScimV2ResourceTypesUser().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ScimResourceType
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.scim.getApiScimV2ResourceTypesUser()`

- **OnSuccess**: <code>[ScimResourceType](src/models/scim-resource-type.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.scim.getApiScimV2ResourceTypesUser().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ScimResourceType, ApiError&gt;</code>, with `result.value` of type <code>[ScimResourceType](src/models/scim-resource-type.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getApiScimV2Users(request?: Scim.GetApiScimV2UsersRequest, options?: RequestOptions): ApiPromise&lt;ScimUserScimListResponse, Scim.GetApiScimV2UsersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists users with SaaS Manager access, following the SCIM 2.0 protocol (RFC 7644). Results
are returned in a SCIM `ListResponse` envelope (`totalResults`, `itemsPerPage`,
`startIndex`, `Resources`).

Paging is SCIM-style — 1-based `startIndex` plus `count` (default and maximum 100) — not
the cursor paging used elsewhere in the SaaS Manager API. An optional SCIM `filter`
expression (e.g. `userName eq "john.doe@example.com"`) narrows the results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.scim.getApiScimV2Users();
  // TODO: Handle 'response' of type ScimUserScimListResponse
} catch (err) {
  // TODO: Handle 'err' of type Scim.GetApiScimV2UsersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.scim.getApiScimV2Users().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ScimUserScimListResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>startIndex?</code> | <code>number</code> | The 1-based index of the first result to return.<br>**Default**: 0 |
| <code>count?</code> | <code>number</code> | The maximum number of results per page (default and maximum 100). |
| <code>filter?</code> | <code>string</code> | An optional SCIM filter expression ([RFC 7644 §3.4.2.2](https://tools.ietf.org/html/rfc7644#section-3.4.2.2)).<br>Examples: `userName eq "john.doe@example.com"` (a specific user); `active eq true`<br>(enabled users); `userName sw "john"` (user names starting with "john");<br>`name.familyName eq "Smith"`. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.scim.getApiScimV2Users(request)`

- **OnSuccess**: <code>[ScimUserScimListResponse](src/models/scim-user-scim-list-response.ts)</code>
- **OnError**: throws <code>[Scim.GetApiScimV2UsersError](src/resources/scim.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.scim.getApiScimV2Users(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ScimUserScimListResponse, Scim.GetApiScimV2UsersError&gt;</code>, with `result.value` of type <code>[ScimUserScimListResponse](src/models/scim-user-scim-list-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getApiScimV2UsersByUserId(request: Scim.GetApiScimV2UsersByUserIdRequest, options?: RequestOptions): ApiPromise&lt;ScimUser, Scim.GetApiScimV2UsersByUserIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Fetches a single user by SCIM resource ID, following the SCIM 2.0 protocol (RFC 7644).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.scim.getApiScimV2UsersByUserId({
    userId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type ScimUser
} catch (err) {
  // TODO: Handle 'err' of type Scim.GetApiScimV2UsersByUserIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.scim
  .getApiScimV2UsersByUserId({ userId: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ScimUser
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>userId</code> | <code>string</code> | The user's SCIM resource ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.scim.getApiScimV2UsersByUserId(request)`

- **OnSuccess**: <code>[ScimUser](src/models/scim-user.ts)</code>
- **OnError**: throws <code>[Scim.GetApiScimV2UsersByUserIdError](src/resources/scim.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.scim.getApiScimV2UsersByUserId(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ScimUser, Scim.GetApiScimV2UsersByUserIdError&gt;</code>, with `result.value` of type <code>[ScimUser](src/models/scim-user.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>patchApiScimV2UsersByUserId(request: Scim.PatchApiScimV2UsersByUserIdRequest, options?: RequestOptions): ApiPromise&lt;ScimUser, Scim.PatchApiScimV2UsersByUserIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Applies a SCIM PATCH operation set to a user, following the SCIM 2.0 protocol (RFC 7644).
The request body must use the SCIM PatchOp schema
(`urn:ietf:params:scim:api:messages:2.0:PatchOp`) and supply one or more `add`/`replace`/
`remove` operations, each with a `path`. `userName` is immutable. EPM-managed and
system-managed users cannot be modified (403).

**Required scope:** `Users.Write` (Write access to users with access to SaaS Manager)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.scim.patchApiScimV2UsersByUserId({
    userId: "00000000-0000-0000-0000-000000000000",
    body: {
      schemas: ["urn:ietf:params:scim:api:messages:2.0:PatchOp"],
      operations: [
        { op: OpSaaSManagerScimApi.Replace, path: "title", value: "Senior Customer Success Manager" },
        { op: OpSaaSManagerScimApi.Replace, path: "name.givenName", value: "Jonathan" },
        { op: OpSaaSManagerScimApi.Replace, path: "active", value: false },
      ],
    },
  });
  // TODO: Handle 'response' of type ScimUser
} catch (err) {
  // TODO: Handle 'err' of type Scim.PatchApiScimV2UsersByUserIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.scim
  .patchApiScimV2UsersByUserId({
    userId: "00000000-0000-0000-0000-000000000000",
    body: {
      schemas: ["urn:ietf:params:scim:api:messages:2.0:PatchOp"],
      operations: [
        { op: OpSaaSManagerScimApi.Replace, path: "title", value: "Senior Customer Success Manager" },
        { op: OpSaaSManagerScimApi.Replace, path: "name.givenName", value: "Jonathan" },
        { op: OpSaaSManagerScimApi.Replace, path: "active", value: false },
      ],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ScimUser
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>userId</code> | <code>string</code> | The user's SCIM resource ID. |
| <code>body</code> | <code>[ScimPatch](src/models/scim-patch.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.scim.patchApiScimV2UsersByUserId(request)`

- **OnSuccess**: <code>[ScimUser](src/models/scim-user.ts)</code>
- **OnError**: throws <code>[Scim.PatchApiScimV2UsersByUserIdError](src/resources/scim.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.scim.patchApiScimV2UsersByUserId(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ScimUser, Scim.PatchApiScimV2UsersByUserIdError&gt;</code>, with `result.value` of type <code>[ScimUser](src/models/scim-user.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postApiScimV2Users(request: Scim.PostApiScimV2UsersRequest, options?: RequestOptions): ApiPromise&lt;ScimUser, Scim.PostApiScimV2UsersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a user, following the SCIM 2.0 protocol (RFC 7644). `userName` is required and must
belong to a domain verified for your organization; it must not already be in use (a
duplicate returns 409). Server-controlled fields (`id`, `meta`) are ignored on the request
and set by the service. Returns 201 with the created user and a `Location` header.

**Required scope:** `Users.Write` (Write access to users with access to SaaS Manager)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.scim.postApiScimV2Users({ body: {} });
  // TODO: Handle 'response' of type ScimUser
} catch (err) {
  // TODO: Handle 'err' of type Scim.PostApiScimV2UsersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.scim.postApiScimV2Users({ body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ScimUser
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[ScimUser](src/models/scim-user.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.scim.postApiScimV2Users(request)`

- **OnSuccess**: <code>[ScimUser](src/models/scim-user.ts)</code>
- **OnError**: throws <code>[Scim.PostApiScimV2UsersError](src/resources/scim.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.scim.postApiScimV2Users(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ScimUser, Scim.PostApiScimV2UsersError&gt;</code>, with `result.value` of type <code>[ScimUser](src/models/scim-user.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putApiScimV2UsersByUserId(request: Scim.PutApiScimV2UsersByUserIdRequest, options?: RequestOptions): ApiPromise&lt;ScimUser, Scim.PutApiScimV2UsersByUserIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Replaces a user's attributes, following the SCIM 2.0 protocol (RFC 7644). Server-controlled
fields (`id`, `meta`) are ignored on the request. EPM-managed and system-managed users, and
users shared across multiple organizations, cannot be modified (403).

**Required scope:** `Users.Write` (Write access to users with access to SaaS Manager)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.scim.putApiScimV2UsersByUserId({
    userId: "00000000-0000-0000-0000-000000000000",
    body: {},
  });
  // TODO: Handle 'response' of type ScimUser
} catch (err) {
  // TODO: Handle 'err' of type Scim.PutApiScimV2UsersByUserIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.scim
  .putApiScimV2UsersByUserId({ userId: "00000000-0000-0000-0000-000000000000", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ScimUser
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>userId</code> | <code>string</code> | The user's SCIM resource ID. |
| <code>body</code> | <code>[ScimUser](src/models/scim-user.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.scim.putApiScimV2UsersByUserId(request)`

- **OnSuccess**: <code>[ScimUser](src/models/scim-user.ts)</code>
- **OnError**: throws <code>[Scim.PutApiScimV2UsersByUserIdError](src/resources/scim.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.scim.putApiScimV2UsersByUserId(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ScimUser, Scim.PutApiScimV2UsersByUserIdError&gt;</code>, with `result.value` of type <code>[ScimUser](src/models/scim-user.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## SignInAttempts

> Source: [SignInAttempts](src/resources/sign-in-attempts.ts)

<details>
<summary><code>listSignInAttemptsV2(request: SignInAttempts.ListSignInAttemptsV2Request, options?: RequestOptions): ApiPromise&lt;SignInAttemptResponse, SignInAttempts.ListSignInAttemptsV2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about sign-in attempts to 1Password accounts. Each record includes the name and IP address of the user who attempted to sign in, when the attempt was made, the type of sign-in, the country, and for failed attempts the cause of failure. The request must include either a cursor from a previous response or a ResetCursor object with a start time.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.signInAttempts.listSignInAttemptsV2({ body: {} });
  // TODO: Handle 'response' of type SignInAttemptResponse
} catch (err) {
  // TODO: Handle 'err' of type SignInAttempts.ListSignInAttemptsV2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.signInAttempts.listSignInAttemptsV2({ body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SignInAttemptResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[EventRequest](src/models/event-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.signInAttempts.listSignInAttemptsV2(request)`

- **OnSuccess**: <code>[SignInAttemptResponse](src/models/sign-in-attempt-response.ts)</code>
- **OnError**: throws <code>[SignInAttempts.ListSignInAttemptsV2Error](src/resources/sign-in-attempts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.signInAttempts.listSignInAttemptsV2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SignInAttemptResponse, SignInAttempts.ListSignInAttemptsV2Error&gt;</code>, with `result.value` of type <code>[SignInAttemptResponse](src/models/sign-in-attempt-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Teams

> Source: [Teams](src/resources/teams.ts)

<details>
<summary><code>deleteApiPeopleV1TeamsById(request: Teams.DeleteApiPeopleV1TeamsByIdRequest, options?: RequestOptions): ApiPromise&lt;undefined, Teams.DeleteApiPeopleV1TeamsByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the team with the given ID, along with its descendants, and removes the
corresponding memberships from people. Teams that are in use by integrations cannot be
deleted.

**Required scope:** `People.Write` (Write access to people and teams)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.teams.deleteApiPeopleV1TeamsById({ id: "some example string" });
} catch (err) {
  // TODO: Handle 'err' of type Teams.DeleteApiPeopleV1TeamsByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.teams.deleteApiPeopleV1TeamsById({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The team's ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.teams.deleteApiPeopleV1TeamsById(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Teams.DeleteApiPeopleV1TeamsByIdError](src/resources/teams.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.teams.deleteApiPeopleV1TeamsById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Teams.DeleteApiPeopleV1TeamsByIdError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getApiPeopleV1TeamsById(request: Teams.GetApiPeopleV1TeamsByIdRequest, options?: RequestOptions): ApiPromise&lt;TeamListItem, Teams.GetApiPeopleV1TeamsByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Fetches a single team by ID, including its parent team ID (if any).

**Required scope:** `People.Read` (Read-only access to people and teams)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.teams.getApiPeopleV1TeamsById({ id: "some example string" });
  // TODO: Handle 'response' of type TeamListItem
} catch (err) {
  // TODO: Handle 'err' of type Teams.GetApiPeopleV1TeamsByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.teams.getApiPeopleV1TeamsById({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TeamListItem
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The team's ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.teams.getApiPeopleV1TeamsById(request)`

- **OnSuccess**: <code>[TeamListItem](src/models/team-list-item.ts)</code>
- **OnError**: throws <code>[Teams.GetApiPeopleV1TeamsByIdError](src/resources/teams.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.teams.getApiPeopleV1TeamsById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TeamListItem, Teams.GetApiPeopleV1TeamsByIdError&gt;</code>, with `result.value` of type <code>[TeamListItem](src/models/team-list-item.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getApiPeopleV1TeamsList(options?: RequestOptions): ApiPromise&lt;TeamListItem[], Teams.GetApiPeopleV1TeamsListError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns all teams as a flat list; each entry carries its parent team ID (if any).

**Required scope:** `People.Read` (Read-only access to people and teams)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.teams.getApiPeopleV1TeamsList();
  // TODO: Handle 'response' of type TeamListItem[]
} catch (err) {
  // TODO: Handle 'err' of type Teams.GetApiPeopleV1TeamsListError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.teams.getApiPeopleV1TeamsList().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TeamListItem[]
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.teams.getApiPeopleV1TeamsList()`

- **OnSuccess**: <code>[TeamListItem](src/models/team-list-item.ts)[]</code>
- **OnError**: throws <code>[Teams.GetApiPeopleV1TeamsListError](src/resources/teams.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.teams.getApiPeopleV1TeamsList().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TeamListItem[], Teams.GetApiPeopleV1TeamsListError&gt;</code>, with `result.value` of type <code>[TeamListItem](src/models/team-list-item.ts)[]</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getApiPeopleV1TeamsTree(options?: RequestOptions): ApiPromise&lt;TeamTree[], Teams.GetApiPeopleV1TeamsTreeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns all teams as a nested tree, starting from the root teams.

**Required scope:** `People.Read` (Read-only access to people and teams)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.teams.getApiPeopleV1TeamsTree();
  // TODO: Handle 'response' of type TeamTree[]
} catch (err) {
  // TODO: Handle 'err' of type Teams.GetApiPeopleV1TeamsTreeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.teams.getApiPeopleV1TeamsTree().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TeamTree[]
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.teams.getApiPeopleV1TeamsTree()`

- **OnSuccess**: <code>[TeamTree](src/models/team-tree.ts)[]</code>
- **OnError**: throws <code>[Teams.GetApiPeopleV1TeamsTreeError](src/resources/teams.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.teams.getApiPeopleV1TeamsTree().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TeamTree[], Teams.GetApiPeopleV1TeamsTreeError&gt;</code>, with `result.value` of type <code>[TeamTree](src/models/team-tree.ts)[]</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putApiPeopleV1Teams(request?: Teams.PutApiPeopleV1TeamsRequest, options?: RequestOptions): ApiPromise&lt;TeamListItem, Teams.PutApiPeopleV1TeamsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new team when no ID is supplied (returns 201 with the created team), or updates
an existing team's name and/or parent when an ID is supplied (returns 200). A team cannot
be moved beneath one of its own descendants.

**Required scope:** `People.Write` (Write access to people and teams)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.teams.putApiPeopleV1Teams({
    body: { parentId: "65207c3ffa0d2abb07955315", id: "65207c3ffa0d2abb07955316", name: "Customer Success" },
  });
  // TODO: Handle 'response' of type TeamListItem
} catch (err) {
  // TODO: Handle 'err' of type Teams.PutApiPeopleV1TeamsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.teams
  .putApiPeopleV1Teams({
    body: { parentId: "65207c3ffa0d2abb07955315", id: "65207c3ffa0d2abb07955316", name: "Customer Success" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TeamListItem
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[TeamListItem](src/models/team-list-item.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.teams.putApiPeopleV1Teams(request)`

- **OnSuccess**: <code>[TeamListItem](src/models/team-list-item.ts)</code>
- **OnError**: throws <code>[Teams.PutApiPeopleV1TeamsError](src/resources/teams.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.teams.putApiPeopleV1Teams(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TeamListItem, Teams.PutApiPeopleV1TeamsError&gt;</code>, with `result.value` of type <code>[TeamListItem](src/models/team-list-item.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Vaults

> Source: [Vaults](src/resources/vaults.ts)

<details>
<summary><code>getVaultById(request: Vaults.GetVaultByIdRequest, options?: RequestOptions): ApiPromise&lt;Vault, Vaults.GetVaultByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns detailed information about a specific vault identified by its UUID, including its name, description, attribute version, content version, and item count.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.vaults.getVaultById({ vaultUuid: "00000000-0000-0000-0000-000000000000" });
  // TODO: Handle 'response' of type Vault
} catch (err) {
  // TODO: Handle 'err' of type Vaults.GetVaultByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.vaults
  .getVaultById({ vaultUuid: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Vault
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>vaultUuid</code> | <code>string</code> | The UUID of the vault. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.vaults.getVaultById(request)`

- **OnSuccess**: <code>[Vault](src/models/vault.ts)</code>
- **OnError**: throws <code>[Vaults.GetVaultByIdError](src/resources/vaults.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.vaults.getVaultById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Vault, Vaults.GetVaultByIdError&gt;</code>, with `result.value` of type <code>[Vault](src/models/vault.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listVaults(request?: Vaults.ListVaultsRequest, options?: RequestOptions): ApiPromise&lt;Vault[], Vaults.ListVaultsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of all vaults the Connect server has been authorized to access. Each vault includes its unique identifier, name, description, and attribute version.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.vaults.listVaults();
  // TODO: Handle 'response' of type Vault[]
} catch (err) {
  // TODO: Handle 'err' of type Vaults.ListVaultsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.vaults.listVaults().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Vault[]
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>filter?</code> | <code>string</code> | A SCIM-style filter to narrow results. For example, use title eq "Example" to filter items by title. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.vaults.listVaults(request)`

- **OnSuccess**: <code>[Vault](src/models/vault.ts)[]</code>
- **OnError**: throws <code>[Vaults.ListVaultsError](src/resources/vaults.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.vaults.listVaults(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Vault[], Vaults.ListVaultsError&gt;</code>, with `result.value` of type <code>[Vault](src/models/vault.ts)[]</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Workflows

> Source: [Workflows](src/resources/workflows.ts)

<details>
<summary><code>getApiWorkflowsV1(request?: Workflows.GetApiWorkflowsV1Request, options?: RequestOptions): ApiPromise&lt;WorkflowPage, Workflows.GetApiWorkflowsV1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a paginated list of the published workflows in your organization, including each
workflow's trigger and steps. Use `filter` and `q` to narrow the results, and
follow the `next` link (also provided in the `link` response header) to page
through large result sets.

**Required scope:** `Workflows.Read` (Read-only access to workflow definitions)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workflows.getApiWorkflowsV1();
  // TODO: Handle 'response' of type WorkflowPage
} catch (err) {
  // TODO: Handle 'err' of type Workflows.GetApiWorkflowsV1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workflows.getApiWorkflowsV1().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type WorkflowPage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>filter?</code> | <code>string</code> | A SCIM-style filter expression restricting the items returned. See the Filtering section of the introduction for the operators and syntax; the filterable fields are listed per resource.<br><br>**Filterable fields**<br><br>- **string:** `createdBy.email`, `createdBy.name`, `createdBy.userId`, `id`, `lastModifiedBy.email`, `lastModifiedBy.name`, `lastModifiedBy.userId`, `name`, `steps[customName]`, `steps[id]`, `steps[name]`, `steps[type]`, `trigger.dayOfWeek`, `trigger.id`, `trigger.name`, `trigger.period`, `trigger.type`<br>- **number:** `trigger.everyNPeriods`, `trigger.hour`<br>- **date:** `createdDtm`, `lastModifiedDtm`, `trigger.startDate`<br>- **boolean:** `deleted`, `enabled`<br><br><br>**Filter examples**<br><br>- `name eq "Onboarding workflow"` — The workflow named "Onboarding workflow"<br>- `name sw "Contr"` — Workflows whose name starts with "Contr", e.g. "Contractor offboarding"<br>- `trigger.type eq "PersonFilter"` — Workflows triggered by a person filter<br>- `enabled eq true` — Workflows that are enabled<br>- `lastModifiedDtm ge "2022-01-01"` — Workflows modified on or after 1 Jan 2022<br>- `deleted eq true` — Show deleted workflows (excluded by default) |
| <code>q?</code> | <code>string</code> | Free-text search across the resource's displayable fields. |
| <code>since?</code> | <code>Date</code> (date-time) | Only return items modified at or after this ISO-8601 timestamp. |
| <code>until?</code> | <code>Date</code> (date-time) | Only return items modified at or before this ISO-8601 timestamp. |
| <code>after?</code> | <code>string</code> | Opaque pagination cursor supplied by SaaS Manager via the `link` response header and the `next` field. |
| <code>limit?</code> | <code>number</code> | Maximum number of items to return per page (default 100, maximum 1000).<br>**Default**: 100 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workflows.getApiWorkflowsV1(request)`

- **OnSuccess**: <code>[WorkflowPage](src/models/workflow-page.ts)</code>
- **OnError**: throws <code>[Workflows.GetApiWorkflowsV1Error](src/resources/workflows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workflows.getApiWorkflowsV1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;WorkflowPage, Workflows.GetApiWorkflowsV1Error&gt;</code>, with `result.value` of type <code>[WorkflowPage](src/models/workflow-page.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getApiWorkflowsV1ByWorkflowId(request: Workflows.GetApiWorkflowsV1ByWorkflowIdRequest, options?: RequestOptions): ApiPromise&lt;WorkflowPage, Workflows.GetApiWorkflowsV1ByWorkflowIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the published workflow with the given ID, including its trigger and steps. The
workflow is returned inside a one-item result page (empty if no workflow has that ID).

**Required scope:** `Workflows.Read` (Read-only access to workflow definitions)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workflows.getApiWorkflowsV1ByWorkflowId({
    workflowId: "some example string",
  });
  // TODO: Handle 'response' of type WorkflowPage
} catch (err) {
  // TODO: Handle 'err' of type Workflows.GetApiWorkflowsV1ByWorkflowIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workflows
  .getApiWorkflowsV1ByWorkflowId({ workflowId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type WorkflowPage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workflowId</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workflows.getApiWorkflowsV1ByWorkflowId(request)`

- **OnSuccess**: <code>[WorkflowPage](src/models/workflow-page.ts)</code>
- **OnError**: throws <code>[Workflows.GetApiWorkflowsV1ByWorkflowIdError](src/resources/workflows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workflows.getApiWorkflowsV1ByWorkflowId(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;WorkflowPage, Workflows.GetApiWorkflowsV1ByWorkflowIdError&gt;</code>, with `result.value` of type <code>[WorkflowPage](src/models/workflow-page.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getApiWorkflowsV1ByWorkflowIdRuns(request: Workflows.GetApiWorkflowsV1ByWorkflowIdRunsRequest, options?: RequestOptions): ApiPromise&lt;WorkflowRunPage, Workflows.GetApiWorkflowsV1ByWorkflowIdRunsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a paginated list of the runs (individual executions) of a workflow, including the
run's context, current step states and any waiting actions. Use `filter` and
`q` to narrow the results, and follow the `next` link to page through large
result sets.

**Variables:** workflow variable values are not returned by default. Pass the
`variables` query parameter — a comma-separated list of variable IDs — to include
those variables' values in each run's context. Reading the value of a **secret** (password)
variable additionally requires the `Workflows.Runs.ReadSecrets` scope; requesting a
secret variable without it returns `401`.

**Required scope:** `Workflows.Runs.Read` (Read-only access to workflow runs)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workflows.getApiWorkflowsV1ByWorkflowIdRuns({
    workflowId: "some example string",
  });
  // TODO: Handle 'response' of type WorkflowRunPage
} catch (err) {
  // TODO: Handle 'err' of type Workflows.GetApiWorkflowsV1ByWorkflowIdRunsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workflows
  .getApiWorkflowsV1ByWorkflowIdRuns({ workflowId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type WorkflowRunPage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workflowId</code> | <code>string</code> | - |
| <code>filter?</code> | <code>string</code> | A SCIM-style filter expression restricting the items returned. See the Filtering section of the introduction for the operators and syntax; the filterable fields are listed per resource.<br><br>**Filterable fields**<br><br>- **string:** `context.app.id`, `context.app.name`, `context.appUser.appId`, `context.appUser.appInstanceName`, `context.appUser.appName`, `context.appUser.id`, `context.appUser.primaryExternalEmail`, `context.appUser.primaryExternalId`, `context.appUser.userEmail`, `context.appUser.userId`, `context.appUser.userName`, `context.person.email`, `context.person.id`, `context.person.lineManager.email`, `context.person.lineManager.id`, `context.person.lineManager.name`, `context.person.name`, `context.task.appliesToItemId`, `context.task.appliesToItemName`, `context.task.appliesToType`, `context.task.assignedTo.email`, `context.task.assignedTo.id`, `context.task.assignedTo.name`, `context.task.description`, `context.task.id`, `context.task.owner.email`, `context.task.owner.id`, `context.task.owner.name`, `context.task.status`, `context.task.taskTypeId`, `context.task.title`, `createdBy.email`, `createdBy.name`, `createdBy.userId`, `id`, `lastModifiedBy.email`, `lastModifiedBy.name`, `lastModifiedBy.userId`, `status`, `steps[failed.message]`, `steps[id]`, `steps[status]`<br>- **date:** `context.person.leavingDate`, `context.person.startDate`, `context.task.dueDate`, `createdDtm`, `lastModifiedDtm`, `steps[completed.dtm]`, `steps[failed.dtm]`, `steps[waiting.dtm]`, `steps[waiting.untilDtm]`, `waitingUntilDtm`<br>- **boolean:** `deleted`<br><br><br>**Filter examples**<br><br>- `status eq "Waiting"` — Runs that are currently waiting for input<br>- `steps[status eq "Waiting"]` — Runs with a step that is waiting<br>- `context.person.email eq "new.starter@example.com"` — Runs whose context person has the given email<br>- `createdDtm ge "2022-01-01"` — Runs created on or after 1 Jan 2022<br>- `not (waitingUntilDtm pr)` — Runs that are not waiting until a future time |
| <code>q?</code> | <code>string</code> | Free-text search across the resource's displayable fields. |
| <code>since?</code> | <code>Date</code> (date-time) | Only return items modified at or after this ISO-8601 timestamp. |
| <code>until?</code> | <code>Date</code> (date-time) | Only return items modified at or before this ISO-8601 timestamp. |
| <code>after?</code> | <code>string</code> | Opaque pagination cursor supplied by SaaS Manager via the `link` response header and the `next` field. |
| <code>limit?</code> | <code>number</code> | Maximum number of items to return per page (default 100, maximum 1000).<br>**Default**: 100 |
| <code>variables?</code> | <code>string</code> | A comma-separated list of workflow variable IDs whose values should be included in each run's context. Values are omitted unless requested here. Reading a secret (password) variable additionally requires the `Workflows.Runs.ReadSecrets` scope. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workflows.getApiWorkflowsV1ByWorkflowIdRuns(request)`

- **OnSuccess**: <code>[WorkflowRunPage](src/models/workflow-run-page.ts)</code>
- **OnError**: throws <code>[Workflows.GetApiWorkflowsV1ByWorkflowIdRunsError](src/resources/workflows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workflows.getApiWorkflowsV1ByWorkflowIdRuns(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;WorkflowRunPage, Workflows.GetApiWorkflowsV1ByWorkflowIdRunsError&gt;</code>, with `result.value` of type <code>[WorkflowRunPage](src/models/workflow-run-page.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getApiWorkflowsV1ByWorkflowIdRunsByRunId(request: Workflows.GetApiWorkflowsV1ByWorkflowIdRunsByRunIdRequest, options?: RequestOptions): ApiPromise&lt;WorkflowRunPage, Workflows.GetApiWorkflowsV1ByWorkflowIdRunsByRunIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the run with the given ID for the workflow, including its context and step states,
inside a one-item result page (empty if no run has that ID). The `variables` query
parameter and the `Workflows.Runs.ReadSecrets` scope behave as for listing runs.

**Required scope:** `Workflows.Runs.Read` (Read-only access to workflow runs)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workflows.getApiWorkflowsV1ByWorkflowIdRunsByRunId({
    workflowId: "some example string",
    runId: "some example string",
  });
  // TODO: Handle 'response' of type WorkflowRunPage
} catch (err) {
  // TODO: Handle 'err' of type Workflows.GetApiWorkflowsV1ByWorkflowIdRunsByRunIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workflows
  .getApiWorkflowsV1ByWorkflowIdRunsByRunId({
    workflowId: "some example string",
    runId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type WorkflowRunPage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workflowId</code> | <code>string</code> | - |
| <code>runId</code> | <code>string</code> | - |
| <code>variables?</code> | <code>string</code> | A comma-separated list of workflow variable IDs whose values should be included in each run's context. Values are omitted unless requested here. Reading a secret (password) variable additionally requires the `Workflows.Runs.ReadSecrets` scope. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workflows.getApiWorkflowsV1ByWorkflowIdRunsByRunId(request)`

- **OnSuccess**: <code>[WorkflowRunPage](src/models/workflow-run-page.ts)</code>
- **OnError**: throws <code>[Workflows.GetApiWorkflowsV1ByWorkflowIdRunsByRunIdError](src/resources/workflows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workflows.getApiWorkflowsV1ByWorkflowIdRunsByRunId(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;WorkflowRunPage, Workflows.GetApiWorkflowsV1ByWorkflowIdRunsByRunIdError&gt;</code>, with `result.value` of type <code>[WorkflowRunPage](src/models/workflow-run-page.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postApiWorkflowsV1ByWorkflowIdRunsByRunIdFiredSignalsByActivityIdBySignalName(request: Workflows.PostApiWorkflowsV1ByWorkflowIdRunsByRunIdFiredSignalsByActivityIdBySignalNameRequest, options?: RequestOptions): ApiPromise&lt;undefined, Workflows.PostApiWorkflowsV1ByWorkflowIdRunsByRunIdFiredSignalsByActivityIdBySignalNameError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Fires a named signal (for example an approval or rejection) on a workflow step that is
currently waiting for input, allowing the run to continue. The valid signals for a waiting
step — and the URL to call to fire each one — are listed under the step's `waiting.actions`
in the run's response, so a client can simply `POST` to the supplied `href`.

Returns `200` when the signal was fired and the run advanced. Returns `409` if the
step is no longer waiting (for example it has already been signalled or has timed out), and
`404` if the run or workflow cannot be found.

**Required scope:** `Workflows.Runs.Execute` (Execute workflow run actions)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.workflows.postApiWorkflowsV1ByWorkflowIdRunsByRunIdFiredSignalsByActivityIdBySignalName({
    workflowId: "some example string",
    runId: "some example string",
    activityId: "some example string",
    signalName: "some example string",
  });
} catch (err) {
  // TODO: Handle 'err' of type Workflows.PostApiWorkflowsV1ByWorkflowIdRunsByRunIdFiredSignalsByActivityIdBySignalNameError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workflows
  .postApiWorkflowsV1ByWorkflowIdRunsByRunIdFiredSignalsByActivityIdBySignalName({
    workflowId: "some example string",
    runId: "some example string",
    activityId: "some example string",
    signalName: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workflowId</code> | <code>string</code> | The workflow's ID. |
| <code>runId</code> | <code>string</code> | The run's ID. |
| <code>activityId</code> | <code>string</code> | The ID of the waiting step the signal is fired on. |
| <code>signalName</code> | <code>string</code> | The name of the signal to fire (one of the step's waiting actions). |
| <code>iterationId?</code> | <code>string</code> | Optional iteration ID, for a step inside a loop. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workflows.postApiWorkflowsV1ByWorkflowIdRunsByRunIdFiredSignalsByActivityIdBySignalName(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Workflows.PostApiWorkflowsV1ByWorkflowIdRunsByRunIdFiredSignalsByActivityIdBySignalNameError](src/resources/workflows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workflows.postApiWorkflowsV1ByWorkflowIdRunsByRunIdFiredSignalsByActivityIdBySignalName(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Workflows.PostApiWorkflowsV1ByWorkflowIdRunsByRunIdFiredSignalsByActivityIdBySignalNameError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Password1Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

