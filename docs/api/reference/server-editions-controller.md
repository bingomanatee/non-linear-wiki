# Editions

<!-- compatibility-profile -->

> Compatibility reference: these retained controller contracts are not the dedicated native `/v5/` API. Use [native v5](/api/native-v5), [resource catalog](/api/native-resources) and [MCP](/api/mcp) for current authoring. A document schema version does not change an endpoint family.

<!-- /compatibility-profile -->

HTTP contracts for external content clients. Choose the matching source
profile; source availability is separate from deployment. Read
[versioning](../versioning) and [errors](../errors) first.

## compatible source profile

Pinned source: `b0a23791ec265d1b8b6e9d72a355c27ad51ae656`.

### GET `/stories/{story_id}/editions`

Operation ID: `server_EditionsController_list`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerEditionsControllerListRequest {
  path: {
    story_id: string;
  };
}

export type ServerEditionsControllerListResponse = unknown[];
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/editions"
  },
  "response": {
    "status": 200,
    "body": []
  }
}
```

Example IDs are synthetic. Substitute authorized existing IDs and
the native records you actually read; do not submit fixtures over real
content. Examples are schema-checked; server reference/permission and
cross-field rules still apply.



Uses the [record concurrency contract](../concurrency).

**Parameters**

| Name | Location | Required | Schema |
| --- | --- | --- | --- |
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_EditionsController_list`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `story.creator_id !== user_id`: `throw new ForbiddenException(text.forbidden);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/edition/EditionsController.ts:24`.

### POST `/stories/{story_id}/editions`

Operation ID: `server_EditionsController_submit`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerEditionsControllerSubmitRequest {
  path: {
    story_id: string;
  };
}

export interface ServerEditionsControllerSubmitResponse {
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/editions"
  },
  "response": {
    "status": 201,
    "body": null
  }
}
```

Example IDs are synthetic. Substitute authorized existing IDs and
the native records you actually read; do not submit fixtures over real
content. Examples are schema-checked; server reference/permission and
cross-field rules still apply.



**Parameters**

| Name | Location | Required | Schema |
| --- | --- | --- | --- |
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_EditionsController_submit`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `story.creator_id !== user_id`: `throw new ForbiddenException(text.forbidden);`
- When `attempt >= retries || !(error instanceof Prisma.PrismaClientKnownRequestError) || !retry_codes.has(error.code)`: `throw error;`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!Number.isInteger(value) || Number(value) < 1 || Number(value) > 5`: `throw new BadRequestException('Maturity must be an integer from 1 to 5.');`
- When `!response?.ok`: `throw new ServiceUnavailableException(text.capture_failed);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/edition/EditionsController.ts:32`.

### PUT `/stories/{story_id}/editions/{edition_id}`

Operation ID: `server_EditionsController_privacy`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerEditionsControllerPrivacyRequest {
  path: {
    story_id: string;
    edition_id: string;
  };
  body: {
    is_private: boolean;
  };
}

export interface ServerEditionsControllerPrivacyResponse {
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "PUT",
    "path": "/stories/00000000-0000-4000-8000-000000000001/editions/00000000-0000-4000-8000-000000000001",
    "body": {
      "is_private": false
    }
  },
  "response": {
    "status": 200,
    "body": {}
  }
}
```

Example IDs are synthetic. Substitute authorized existing IDs and
the native records you actually read; do not submit fixtures over real
content. Examples are schema-checked; server reference/permission and
cross-field rules still apply.



Uses the [record concurrency contract](../concurrency).

**Parameters**

| Name | Location | Required | Schema |
| --- | --- | --- | --- |
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `edition_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_EditionsController_privacy`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `edition_privacy_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!parsed.success`: `throw new BadRequestException(text.invalid);`
- When `story.creator_id !== user_id`: `throw new ForbiddenException(text.forbidden);`
- When `!edition`: `throw new NotFoundException(text.missing);`
- When `args.limit !== undefined && (!Number.isInteger(args.limit) || args.limit < 0)`: `throw new TypeError('Version limit must be a non-negative integer.');`
- When `single && !rows.length`: `throw missing();`
- When `single && !result?.count`: `throw missing();`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/edition/EditionsController.ts:40`.

### POST `/stories/{story_id}/editions/{edition_id}/approve`

Operation ID: `server_EditionsController_approve`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerEditionsControllerApproveRequest {
  path: {
    story_id: string;
    edition_id: string;
  };
}

export interface ServerEditionsControllerApproveResponse {
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/editions/00000000-0000-4000-8000-000000000001/approve"
  },
  "response": {
    "status": 201,
    "body": null
  }
}
```

Example IDs are synthetic. Substitute authorized existing IDs and
the native records you actually read; do not submit fixtures over real
content. Examples are schema-checked; server reference/permission and
cross-field rules still apply.



**Parameters**

| Name | Location | Required | Schema |
| --- | --- | --- | --- |
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `edition_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_EditionsController_approve`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!(await this.users.can(user_id, accessActions.story_status_manage))`: `throw new ForbiddenException(text.review_forbidden);`
- When `!edition`: `throw new NotFoundException(text.missing);`
- When `edition.review_status !== 'reviewable' || edition.maturity_level >= 5`: `throw new BadRequestException(text.invalid_transition);`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/edition/EditionsController.ts:52`.

### POST `/stories/{story_id}/editions/{edition_id}/disapprove`

Operation ID: `server_EditionsController_disapprove`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerEditionsControllerDisapproveRequest {
  path: {
    story_id: string;
    edition_id: string;
  };
}

export type ServerEditionsControllerDisapproveResponse = null;
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/editions/00000000-0000-4000-8000-000000000001/disapprove"
  },
  "response": {
    "status": 201,
    "body": null
  }
}
```

Example IDs are synthetic. Substitute authorized existing IDs and
the native records you actually read; do not submit fixtures over real
content. Examples are schema-checked; server reference/permission and
cross-field rules still apply.



**Parameters**

| Name | Location | Required | Schema |
| --- | --- | --- | --- |
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `edition_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_EditionsController_disapprove`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!(await this.users.can(user_id, accessActions.story_status_manage))`: `throw new ForbiddenException(text.review_forbidden);`
- When `!edition`: `throw new NotFoundException(text.missing);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/edition/EditionsController.ts:63`.

### POST `/stories/{story_id}/editions/{edition_id}/review`

Operation ID: `server_EditionsController_review`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerEditionsControllerReviewRequest {
  path: {
    story_id: string;
    edition_id: string;
  };
}

export interface ServerEditionsControllerReviewResponse {
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/editions/00000000-0000-4000-8000-000000000001/review"
  },
  "response": {
    "status": 201,
    "body": null
  }
}
```

Example IDs are synthetic. Substitute authorized existing IDs and
the native records you actually read; do not submit fixtures over real
content. Examples are schema-checked; server reference/permission and
cross-field rules still apply.



Uses the [record concurrency contract](../concurrency).

**Parameters**

| Name | Location | Required | Schema |
| --- | --- | --- | --- |
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `edition_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_EditionsController_review`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!edition`: `throw new NotFoundException(text.missing);`
- When `action === 'publish'`: `throw new BadRequestException(text.publish_unavailable);`
- When `story.is_private || edition.is_private || edition.maturity_level >= 5 || !quality.approval || quality.blocked || quality.requested || edition.review_status !== 'reviewable'`: `throw new BadRequestException(text.publish_unavailable);`
- When `!result.count`: `throw new BadRequestException(text.invalid_transition);`
- When `story.creator_id !== user_id`: `throw new ForbiddenException(text.forbidden);`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `args.limit !== undefined && (!Number.isInteger(args.limit) || args.limit < 0)`: `throw new TypeError('Version limit must be a non-negative integer.');`
- When `single && !rows.length`: `throw missing();`
- When `single && !result?.count`: `throw missing();`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/edition/EditionsController.ts:74`.

### POST `/stories/{story_id}/editions/{edition_id}/publish`

Operation ID: `server_EditionsController_publish`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerEditionsControllerPublishRequest {
  path: {
    story_id: string;
    edition_id: string;
  };
}

export interface ServerEditionsControllerPublishResponse {
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/editions/00000000-0000-4000-8000-000000000001/publish"
  },
  "response": {
    "status": 201,
    "body": null
  }
}
```

Example IDs are synthetic. Substitute authorized existing IDs and
the native records you actually read; do not submit fixtures over real
content. Examples are schema-checked; server reference/permission and
cross-field rules still apply.



Uses the [record concurrency contract](../concurrency).

**Parameters**

| Name | Location | Required | Schema |
| --- | --- | --- | --- |
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `edition_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_EditionsController_publish`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!edition`: `throw new NotFoundException(text.missing);`
- When `action === 'publish'`: `throw new BadRequestException(text.publish_unavailable);`
- When `story.is_private || edition.is_private || edition.maturity_level >= 5 || !quality.approval || quality.blocked || quality.requested || edition.review_status !== 'reviewable'`: `throw new BadRequestException(text.publish_unavailable);`
- When `!result.count`: `throw new BadRequestException(text.invalid_transition);`
- When `story.creator_id !== user_id`: `throw new ForbiddenException(text.forbidden);`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `args.limit !== undefined && (!Number.isInteger(args.limit) || args.limit < 0)`: `throw new TypeError('Version limit must be a non-negative integer.');`
- When `single && !rows.length`: `throw missing();`
- When `single && !result?.count`: `throw missing();`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/edition/EditionsController.ts:86`.

### POST `/stories/{story_id}/editions/{edition_id}/unpublish`

Operation ID: `server_EditionsController_unpublish`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerEditionsControllerUnpublishRequest {
  path: {
    story_id: string;
    edition_id: string;
  };
}

export interface ServerEditionsControllerUnpublishResponse {
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/editions/00000000-0000-4000-8000-000000000001/unpublish"
  },
  "response": {
    "status": 201,
    "body": null
  }
}
```

Example IDs are synthetic. Substitute authorized existing IDs and
the native records you actually read; do not submit fixtures over real
content. Examples are schema-checked; server reference/permission and
cross-field rules still apply.



Uses the [record concurrency contract](../concurrency).

**Parameters**

| Name | Location | Required | Schema |
| --- | --- | --- | --- |
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `edition_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_EditionsController_unpublish`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!edition`: `throw new NotFoundException(text.missing);`
- When `action === 'publish'`: `throw new BadRequestException(text.publish_unavailable);`
- When `story.is_private || edition.is_private || edition.maturity_level >= 5 || !quality.approval || quality.blocked || quality.requested || edition.review_status !== 'reviewable'`: `throw new BadRequestException(text.publish_unavailable);`
- When `!result.count`: `throw new BadRequestException(text.invalid_transition);`
- When `story.creator_id !== user_id`: `throw new ForbiddenException(text.forbidden);`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `args.limit !== undefined && (!Number.isInteger(args.limit) || args.limit < 0)`: `throw new TypeError('Version limit must be a non-negative integer.');`
- When `single && !rows.length`: `throw missing();`
- When `single && !result?.count`: `throw missing();`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/edition/EditionsController.ts:98`.

### GET `/stories/{story_id}/access`

Operation ID: `server_EditionsController_access`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerEditionsControllerAccessRequest {
  path: {
    story_id: string;
  };
}

export interface ServerEditionsControllerAccessResponse {
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  editions: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  invites: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  is_private: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  is_published: {
    [k: string]: unknown;
  };
  revisions: Server_31212;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/access"
  },
  "response": {
    "status": 200,
    "body": {
      "editions": {},
      "invites": {},
      "is_private": {},
      "is_published": {},
      "revisions": {
        "choices": 0,
        "section_containers": 0,
        "sections": 0,
        "states": 0,
        "total": 0
      }
    }
  }
}
```

Example IDs are synthetic. Substitute authorized existing IDs and
the native records you actually read; do not submit fixtures over real
content. Examples are schema-checked; server reference/permission and
cross-field rules still apply.



Uses the [record concurrency contract](../concurrency).

**Parameters**

| Name | Location | Required | Schema |
| --- | --- | --- | --- |
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_EditionsController_access`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `story.creator_id !== user_id`: `throw new ForbiddenException(text.forbidden);`
- When `!edition`: `throw new NotFoundException('Edition not found.');`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/edition/EditionsController.ts:110`.

### PUT `/stories/{story_id}/access`

Operation ID: `server_EditionsController_save_access`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerEditionsControllerSaveAccessRequest {
  path: {
    story_id: string;
  };
  body: {
    is_private: boolean;
  };
}

export interface ServerEditionsControllerSaveAccessResponse {
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  editions: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  invites: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  is_private: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  is_published: {
    [k: string]: unknown;
  };
  revisions: Server_31212;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "PUT",
    "path": "/stories/00000000-0000-4000-8000-000000000001/access",
    "body": {
      "is_private": false
    }
  },
  "response": {
    "status": 200,
    "body": {
      "editions": {},
      "invites": {},
      "is_private": {},
      "is_published": {},
      "revisions": {
        "choices": 0,
        "section_containers": 0,
        "sections": 0,
        "states": 0,
        "total": 0
      }
    }
  }
}
```

Example IDs are synthetic. Substitute authorized existing IDs and
the native records you actually read; do not submit fixtures over real
content. Examples are schema-checked; server reference/permission and
cross-field rules still apply.



Uses the [record concurrency contract](../concurrency).

**Parameters**

| Name | Location | Required | Schema |
| --- | --- | --- | --- |
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_EditionsController_save_access`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `story_access_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!parsed.success`: `throw new BadRequestException(text.invalid);`
- When `story.creator_id !== user_id`: `throw new ForbiddenException(text.forbidden);`
- When `args.limit !== undefined && (!Number.isInteger(args.limit) || args.limit < 0)`: `throw new TypeError('Version limit must be a non-negative integer.');`
- When `single && !rows.length`: `throw missing();`
- When `single && !result?.count`: `throw missing();`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/edition/EditionsController.ts:118`.

### POST `/stories/{story_id}/invites`

Operation ID: `server_EditionsController_invite`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerEditionsControllerInviteRequest {
  path: {
    story_id: string;
  };
  body:
    | {
        edition_id?: string | null;
        /**
         * @minItems 1
         * @maxItems 5
         */
        emails: string[];
      }
    | {
        edition_id?: string | null;
        email: string;
      };
}

export interface ServerEditionsControllerInviteResponse {
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  editions: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  invites: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  is_private: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  is_published: {
    [k: string]: unknown;
  };
  revisions: Server_31212;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/invites",
    "body": {
      "emails": [
        "author@example.invalid"
      ]
    }
  },
  "response": {
    "status": 201,
    "body": {
      "editions": {},
      "invites": {},
      "is_private": {},
      "is_published": {},
      "revisions": {
        "choices": 0,
        "section_containers": 0,
        "sections": 0,
        "states": 0,
        "total": 0
      }
    }
  }
}
```

Example IDs are synthetic. Substitute authorized existing IDs and
the native records you actually read; do not submit fixtures over real
content. Examples are schema-checked; server reference/permission and
cross-field rules still apply.



Uses the [record concurrency contract](../concurrency).

**Parameters**

| Name | Location | Required | Schema |
| --- | --- | --- | --- |
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_EditionsController_invite`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `story_invites_schema.or(story_invite_schema)`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!parsed.success`: `throw new BadRequestException(text.invalid);`
- When `recipients.size > max_story_invitees`: `throw new BadRequestException(text.invite_limit);`
- When `story.creator_id !== user_id`: `throw new ForbiddenException(text.forbidden);`
- When `!edition`: `throw new NotFoundException(text.missing);`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/edition/EditionsController.ts:127`.

### DELETE `/stories/{story_id}/invites/{invite_id}`

Operation ID: `server_EditionsController_revoke`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerEditionsControllerRevokeRequest {
  path: {
    story_id: string;
    invite_id: string;
  };
}

export interface ServerEditionsControllerRevokeResponse {
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  editions: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  invites: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  is_private: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  is_published: {
    [k: string]: unknown;
  };
  revisions: Server_31212;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "DELETE",
    "path": "/stories/00000000-0000-4000-8000-000000000001/invites/00000000-0000-4000-8000-000000000001"
  },
  "response": {
    "status": 200,
    "body": {
      "editions": {},
      "invites": {},
      "is_private": {},
      "is_published": {},
      "revisions": {
        "choices": 0,
        "section_containers": 0,
        "sections": 0,
        "states": 0,
        "total": 0
      }
    }
  }
}
```

Example IDs are synthetic. Substitute authorized existing IDs and
the native records you actually read; do not submit fixtures over real
content. Examples are schema-checked; server reference/permission and
cross-field rules still apply.



Uses the [record concurrency contract](../concurrency).

**Parameters**

| Name | Location | Required | Schema |
| --- | --- | --- | --- |
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `invite_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_EditionsController_revoke`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!result.count`: `throw new NotFoundException(text.missing);`
- When `story.creator_id !== user_id`: `throw new ForbiddenException(text.forbidden);`
- When `args.limit !== undefined && (!Number.isInteger(args.limit) || args.limit < 0)`: `throw new TypeError('Version limit must be a non-negative integer.');`
- When `single && !rows.length`: `throw missing();`
- When `single && !result?.count`: `throw missing();`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/edition/EditionsController.ts:136`.

## main source profile

Pinned source: `ba4b9b0a848b721283f48c514d67d3c7182f7d26`.

### GET `/stories/{story_id}/editions`

Operation ID: `server_EditionsController_list`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerEditionsControllerListRequest {
  path: {
    story_id: string;
  };
}

export type ServerEditionsControllerListResponse = unknown[];
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/editions"
  },
  "response": {
    "status": 200,
    "body": []
  }
}
```

Example IDs are synthetic. Substitute authorized existing IDs and
the native records you actually read; do not submit fixtures over real
content. Examples are schema-checked; server reference/permission and
cross-field rules still apply.



Uses the [record concurrency contract](../concurrency).

**Parameters**

| Name | Location | Required | Schema |
| --- | --- | --- | --- |
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_EditionsController_list`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `story.creator_id !== user_id`: `throw new ForbiddenException(text.forbidden);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/edition/EditionsController.ts:24`.

### POST `/stories/{story_id}/editions`

Operation ID: `server_EditionsController_submit`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerEditionsControllerSubmitRequest {
  path: {
    story_id: string;
  };
}

export interface ServerEditionsControllerSubmitResponse {
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/editions"
  },
  "response": {
    "status": 201,
    "body": null
  }
}
```

Example IDs are synthetic. Substitute authorized existing IDs and
the native records you actually read; do not submit fixtures over real
content. Examples are schema-checked; server reference/permission and
cross-field rules still apply.



**Parameters**

| Name | Location | Required | Schema |
| --- | --- | --- | --- |
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_EditionsController_submit`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `story.creator_id !== user_id`: `throw new ForbiddenException(text.forbidden);`
- When `attempt >= retries || !(error instanceof Prisma.PrismaClientKnownRequestError) || !retry_codes.has(error.code)`: `throw error;`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!Number.isInteger(value) || Number(value) < 1 || Number(value) > 5`: `throw new BadRequestException('Maturity must be an integer from 1 to 5.');`
- When `!response?.ok`: `throw new ServiceUnavailableException(text.capture_failed);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/edition/EditionsController.ts:32`.

### PUT `/stories/{story_id}/editions/{edition_id}`

Operation ID: `server_EditionsController_privacy`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerEditionsControllerPrivacyRequest {
  path: {
    story_id: string;
    edition_id: string;
  };
  body: {
    is_private: boolean;
  };
}

export interface ServerEditionsControllerPrivacyResponse {
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "PUT",
    "path": "/stories/00000000-0000-4000-8000-000000000001/editions/00000000-0000-4000-8000-000000000001",
    "body": {
      "is_private": false
    }
  },
  "response": {
    "status": 200,
    "body": {}
  }
}
```

Example IDs are synthetic. Substitute authorized existing IDs and
the native records you actually read; do not submit fixtures over real
content. Examples are schema-checked; server reference/permission and
cross-field rules still apply.



Uses the [record concurrency contract](../concurrency).

**Parameters**

| Name | Location | Required | Schema |
| --- | --- | --- | --- |
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `edition_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_EditionsController_privacy`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `edition_privacy_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!parsed.success`: `throw new BadRequestException(text.invalid);`
- When `story.creator_id !== user_id`: `throw new ForbiddenException(text.forbidden);`
- When `!edition`: `throw new NotFoundException(text.missing);`
- When `args.limit !== undefined && (!Number.isInteger(args.limit) || args.limit < 0)`: `throw new TypeError('Version limit must be a non-negative integer.');`
- When `single && !rows.length`: `throw missing();`
- When `single && !result?.count`: `throw missing();`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/edition/EditionsController.ts:40`.

### POST `/stories/{story_id}/editions/{edition_id}/approve`

Operation ID: `server_EditionsController_approve`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerEditionsControllerApproveRequest {
  path: {
    story_id: string;
    edition_id: string;
  };
}

export interface ServerEditionsControllerApproveResponse {
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/editions/00000000-0000-4000-8000-000000000001/approve"
  },
  "response": {
    "status": 201,
    "body": null
  }
}
```

Example IDs are synthetic. Substitute authorized existing IDs and
the native records you actually read; do not submit fixtures over real
content. Examples are schema-checked; server reference/permission and
cross-field rules still apply.



**Parameters**

| Name | Location | Required | Schema |
| --- | --- | --- | --- |
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `edition_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_EditionsController_approve`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!(await this.users.can(user_id, accessActions.story_status_manage))`: `throw new ForbiddenException(text.review_forbidden);`
- When `!edition`: `throw new NotFoundException(text.missing);`
- When `edition.review_status !== 'reviewable' || edition.maturity_level >= 5`: `throw new BadRequestException(text.invalid_transition);`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/edition/EditionsController.ts:52`.

### POST `/stories/{story_id}/editions/{edition_id}/disapprove`

Operation ID: `server_EditionsController_disapprove`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerEditionsControllerDisapproveRequest {
  path: {
    story_id: string;
    edition_id: string;
  };
}

export type ServerEditionsControllerDisapproveResponse = null;
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/editions/00000000-0000-4000-8000-000000000001/disapprove"
  },
  "response": {
    "status": 201,
    "body": null
  }
}
```

Example IDs are synthetic. Substitute authorized existing IDs and
the native records you actually read; do not submit fixtures over real
content. Examples are schema-checked; server reference/permission and
cross-field rules still apply.



**Parameters**

| Name | Location | Required | Schema |
| --- | --- | --- | --- |
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `edition_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_EditionsController_disapprove`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!(await this.users.can(user_id, accessActions.story_status_manage))`: `throw new ForbiddenException(text.review_forbidden);`
- When `!edition`: `throw new NotFoundException(text.missing);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/edition/EditionsController.ts:63`.

### POST `/stories/{story_id}/editions/{edition_id}/review`

Operation ID: `server_EditionsController_review`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerEditionsControllerReviewRequest {
  path: {
    story_id: string;
    edition_id: string;
  };
}

export interface ServerEditionsControllerReviewResponse {
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/editions/00000000-0000-4000-8000-000000000001/review"
  },
  "response": {
    "status": 201,
    "body": null
  }
}
```

Example IDs are synthetic. Substitute authorized existing IDs and
the native records you actually read; do not submit fixtures over real
content. Examples are schema-checked; server reference/permission and
cross-field rules still apply.



Uses the [record concurrency contract](../concurrency).

**Parameters**

| Name | Location | Required | Schema |
| --- | --- | --- | --- |
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `edition_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_EditionsController_review`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!edition`: `throw new NotFoundException(text.missing);`
- When `action === 'publish'`: `throw new BadRequestException(text.publish_unavailable);`
- When `story.is_private || edition.is_private || edition.maturity_level >= 5 || !quality.approval || quality.blocked || quality.requested || edition.review_status !== 'reviewable'`: `throw new BadRequestException(text.publish_unavailable);`
- When `!result.count`: `throw new BadRequestException(text.invalid_transition);`
- When `story.creator_id !== user_id`: `throw new ForbiddenException(text.forbidden);`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `args.limit !== undefined && (!Number.isInteger(args.limit) || args.limit < 0)`: `throw new TypeError('Version limit must be a non-negative integer.');`
- When `single && !rows.length`: `throw missing();`
- When `single && !result?.count`: `throw missing();`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/edition/EditionsController.ts:74`.

### POST `/stories/{story_id}/editions/{edition_id}/publish`

Operation ID: `server_EditionsController_publish`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerEditionsControllerPublishRequest {
  path: {
    story_id: string;
    edition_id: string;
  };
}

export interface ServerEditionsControllerPublishResponse {
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/editions/00000000-0000-4000-8000-000000000001/publish"
  },
  "response": {
    "status": 201,
    "body": null
  }
}
```

Example IDs are synthetic. Substitute authorized existing IDs and
the native records you actually read; do not submit fixtures over real
content. Examples are schema-checked; server reference/permission and
cross-field rules still apply.



Uses the [record concurrency contract](../concurrency).

**Parameters**

| Name | Location | Required | Schema |
| --- | --- | --- | --- |
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `edition_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_EditionsController_publish`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!edition`: `throw new NotFoundException(text.missing);`
- When `action === 'publish'`: `throw new BadRequestException(text.publish_unavailable);`
- When `story.is_private || edition.is_private || edition.maturity_level >= 5 || !quality.approval || quality.blocked || quality.requested || edition.review_status !== 'reviewable'`: `throw new BadRequestException(text.publish_unavailable);`
- When `!result.count`: `throw new BadRequestException(text.invalid_transition);`
- When `story.creator_id !== user_id`: `throw new ForbiddenException(text.forbidden);`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `args.limit !== undefined && (!Number.isInteger(args.limit) || args.limit < 0)`: `throw new TypeError('Version limit must be a non-negative integer.');`
- When `single && !rows.length`: `throw missing();`
- When `single && !result?.count`: `throw missing();`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/edition/EditionsController.ts:86`.

### POST `/stories/{story_id}/editions/{edition_id}/unpublish`

Operation ID: `server_EditionsController_unpublish`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerEditionsControllerUnpublishRequest {
  path: {
    story_id: string;
    edition_id: string;
  };
}

export interface ServerEditionsControllerUnpublishResponse {
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/editions/00000000-0000-4000-8000-000000000001/unpublish"
  },
  "response": {
    "status": 201,
    "body": null
  }
}
```

Example IDs are synthetic. Substitute authorized existing IDs and
the native records you actually read; do not submit fixtures over real
content. Examples are schema-checked; server reference/permission and
cross-field rules still apply.



Uses the [record concurrency contract](../concurrency).

**Parameters**

| Name | Location | Required | Schema |
| --- | --- | --- | --- |
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `edition_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_EditionsController_unpublish`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!edition`: `throw new NotFoundException(text.missing);`
- When `action === 'publish'`: `throw new BadRequestException(text.publish_unavailable);`
- When `story.is_private || edition.is_private || edition.maturity_level >= 5 || !quality.approval || quality.blocked || quality.requested || edition.review_status !== 'reviewable'`: `throw new BadRequestException(text.publish_unavailable);`
- When `!result.count`: `throw new BadRequestException(text.invalid_transition);`
- When `story.creator_id !== user_id`: `throw new ForbiddenException(text.forbidden);`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `args.limit !== undefined && (!Number.isInteger(args.limit) || args.limit < 0)`: `throw new TypeError('Version limit must be a non-negative integer.');`
- When `single && !rows.length`: `throw missing();`
- When `single && !result?.count`: `throw missing();`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/edition/EditionsController.ts:98`.

### GET `/stories/{story_id}/access`

Operation ID: `server_EditionsController_access`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerEditionsControllerAccessRequest {
  path: {
    story_id: string;
  };
}

export interface ServerEditionsControllerAccessResponse {
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  editions: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  invites: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  is_private: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  is_published: {
    [k: string]: unknown;
  };
  revisions: Server_31214;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/access"
  },
  "response": {
    "status": 200,
    "body": {
      "editions": {},
      "invites": {},
      "is_private": {},
      "is_published": {},
      "revisions": {
        "choices": 0,
        "section_containers": 0,
        "sections": 0,
        "states": 0,
        "total": 0
      }
    }
  }
}
```

Example IDs are synthetic. Substitute authorized existing IDs and
the native records you actually read; do not submit fixtures over real
content. Examples are schema-checked; server reference/permission and
cross-field rules still apply.



Uses the [record concurrency contract](../concurrency).

**Parameters**

| Name | Location | Required | Schema |
| --- | --- | --- | --- |
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_EditionsController_access`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `story.creator_id !== user_id`: `throw new ForbiddenException(text.forbidden);`
- When `!edition`: `throw new NotFoundException('Edition not found.');`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/edition/EditionsController.ts:110`.

### PUT `/stories/{story_id}/access`

Operation ID: `server_EditionsController_save_access`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerEditionsControllerSaveAccessRequest {
  path: {
    story_id: string;
  };
  body: {
    is_private: boolean;
  };
}

export interface ServerEditionsControllerSaveAccessResponse {
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  editions: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  invites: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  is_private: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  is_published: {
    [k: string]: unknown;
  };
  revisions: Server_31214;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "PUT",
    "path": "/stories/00000000-0000-4000-8000-000000000001/access",
    "body": {
      "is_private": false
    }
  },
  "response": {
    "status": 200,
    "body": {
      "editions": {},
      "invites": {},
      "is_private": {},
      "is_published": {},
      "revisions": {
        "choices": 0,
        "section_containers": 0,
        "sections": 0,
        "states": 0,
        "total": 0
      }
    }
  }
}
```

Example IDs are synthetic. Substitute authorized existing IDs and
the native records you actually read; do not submit fixtures over real
content. Examples are schema-checked; server reference/permission and
cross-field rules still apply.



Uses the [record concurrency contract](../concurrency).

**Parameters**

| Name | Location | Required | Schema |
| --- | --- | --- | --- |
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_EditionsController_save_access`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `story_access_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!parsed.success`: `throw new BadRequestException(text.invalid);`
- When `story.creator_id !== user_id`: `throw new ForbiddenException(text.forbidden);`
- When `args.limit !== undefined && (!Number.isInteger(args.limit) || args.limit < 0)`: `throw new TypeError('Version limit must be a non-negative integer.');`
- When `single && !rows.length`: `throw missing();`
- When `single && !result?.count`: `throw missing();`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/edition/EditionsController.ts:118`.

### POST `/stories/{story_id}/invites`

Operation ID: `server_EditionsController_invite`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerEditionsControllerInviteRequest {
  path: {
    story_id: string;
  };
  body:
    | {
        edition_id?: string | null;
        /**
         * @minItems 1
         * @maxItems 5
         */
        emails: string[];
      }
    | {
        edition_id?: string | null;
        email: string;
      };
}

export interface ServerEditionsControllerInviteResponse {
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  editions: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  invites: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  is_private: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  is_published: {
    [k: string]: unknown;
  };
  revisions: Server_31214;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/invites",
    "body": {
      "emails": [
        "author@example.invalid"
      ]
    }
  },
  "response": {
    "status": 201,
    "body": {
      "editions": {},
      "invites": {},
      "is_private": {},
      "is_published": {},
      "revisions": {
        "choices": 0,
        "section_containers": 0,
        "sections": 0,
        "states": 0,
        "total": 0
      }
    }
  }
}
```

Example IDs are synthetic. Substitute authorized existing IDs and
the native records you actually read; do not submit fixtures over real
content. Examples are schema-checked; server reference/permission and
cross-field rules still apply.



Uses the [record concurrency contract](../concurrency).

**Parameters**

| Name | Location | Required | Schema |
| --- | --- | --- | --- |
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_EditionsController_invite`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `story_invites_schema.or(story_invite_schema)`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!parsed.success`: `throw new BadRequestException(text.invalid);`
- When `recipients.size > max_story_invitees`: `throw new BadRequestException(text.invite_limit);`
- When `story.creator_id !== user_id`: `throw new ForbiddenException(text.forbidden);`
- When `!edition`: `throw new NotFoundException(text.missing);`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/edition/EditionsController.ts:127`.

### DELETE `/stories/{story_id}/invites/{invite_id}`

Operation ID: `server_EditionsController_revoke`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerEditionsControllerRevokeRequest {
  path: {
    story_id: string;
    invite_id: string;
  };
}

export interface ServerEditionsControllerRevokeResponse {
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  editions: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  invites: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  is_private: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  is_published: {
    [k: string]: unknown;
  };
  revisions: Server_31214;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "DELETE",
    "path": "/stories/00000000-0000-4000-8000-000000000001/invites/00000000-0000-4000-8000-000000000001"
  },
  "response": {
    "status": 200,
    "body": {
      "editions": {},
      "invites": {},
      "is_private": {},
      "is_published": {},
      "revisions": {
        "choices": 0,
        "section_containers": 0,
        "sections": 0,
        "states": 0,
        "total": 0
      }
    }
  }
}
```

Example IDs are synthetic. Substitute authorized existing IDs and
the native records you actually read; do not submit fixtures over real
content. Examples are schema-checked; server reference/permission and
cross-field rules still apply.



Uses the [record concurrency contract](../concurrency).

**Parameters**

| Name | Location | Required | Schema |
| --- | --- | --- | --- |
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `invite_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_EditionsController_revoke`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!result.count`: `throw new NotFoundException(text.missing);`
- When `story.creator_id !== user_id`: `throw new ForbiddenException(text.forbidden);`
- When `args.limit !== undefined && (!Number.isInteger(args.limit) || args.limit < 0)`: `throw new TypeError('Version limit must be a non-negative integer.');`
- When `single && !rows.length`: `throw missing();`
- When `single && !result?.count`: `throw missing();`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/edition/EditionsController.ts:136`.

