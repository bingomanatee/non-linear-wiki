# Review Messages

<!-- compatibility-profile -->

> Compatibility reference: these retained controller contracts are not the dedicated native `/v5/` API. Use [native v5](/api/native-v5), [resource catalog](/api/native-resources) and [MCP](/api/mcp) for current authoring. A document schema version does not change an endpoint family.

<!-- /compatibility-profile -->

HTTP contracts for external content clients. Choose the matching source
profile; source availability is separate from deployment. Read
[versioning](../versioning) and [errors](../errors) first.

## compatible source profile

Pinned source: `b0a23791ec265d1b8b6e9d72a355c27ad51ae656`.

### GET `/stories/{story_id}/review-messages`

Operation ID: `server_ReviewMessagesController_list`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerReviewMessagesControllerListRequest {
  path: {
    story_id: string;
  };
}

export type ServerReviewMessagesControllerListResponse = Server_29478[];
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/review-messages"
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



**Parameters**

| Name | Location | Required | Schema |
| --- | --- | --- | --- |
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_ReviewMessagesController_list`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!story`: `throw new NotFoundException(text.missing);`
- When `story.creator_id !== user_id && !await this.users.can(user_id, accessActions.story_status_manage)`: `throw new ForbiddenException(text.messages_forbidden);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/edition/ReviewMessagesController.ts:16`.

### POST `/stories/{story_id}/editions/{edition_id}/review-messages`

Operation ID: `server_ReviewMessagesController_send`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerReviewMessagesControllerSendRequest {
  path: {
    story_id: string;
    edition_id: string;
  };
  body: {
    reply_to_id?: string | null;
    discord_guild_id?: string | null;
    discord_channel_id?: string | null;
    discord_thread_id?: string | null;
    discord_message_id?: string | null;
    maturity_level?: number;
    maturity_acknowledged?: boolean;
    body: string;
    kind:
      | "comment"
      | "question"
      | "request"
      | "suggestion"
      | "approval"
      | "activation_request"
      | "review_request";
    page_id?: string | null;
  };
}

export interface ServerReviewMessagesControllerSendResponse {
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/editions/00000000-0000-4000-8000-000000000001/review-messages",
    "body": {
      "body": "example",
      "kind": "comment"
    }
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

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_ReviewMessagesController_send`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `review_message_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!moderator && user_id !== author_id`: `throw new ForbiddenException(text.review_forbidden);`
- When `!parsed.success`: `throw new BadRequestException(text.invalid_message);`
- When `author_request && user_id !== author_id`: `throw new ForbiddenException(text.review_forbidden);`
- When `admin_review && !moderator`: `throw new ForbiddenException(text.review_forbidden);`
- When `admin_review && edition.review_status !== 'reviewable'`: `throw new BadRequestException(text.invalid_transition);`
- When `page_id`: `throw new BadRequestException(text.missing_page);`
- When `!page`: `throw new BadRequestException(text.missing_page);`
- When `parsed.data.reply_to_id && !parent`: `throw new BadRequestException(text.invalid_parent);`
- When `!recipient_id`: `throw new BadRequestException(text.no_moderator);`
- When `!edition`: `throw new NotFoundException(text.missing);`
- When `!edition`: `throw new NotFoundException('Edition not found.');`
- When `await is_minor_user(prisma, user_id)`: `throw new ForbiddenException(text.minor_messages);`
- When `level >= 4 && !internal`: `throw new BadRequestException(maturity_text.review_message_level);`
- When `level >= 3 && !acknowledged`: `throw new BadRequestException(maturity_text.acknowledgement);`
- When `level > sender.level || (!internal && level > recipient.level)`: `throw new ForbiddenException(maturity_text.maturity);`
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

Source: `apps/server/src/stories/edition/ReviewMessagesController.ts:24`.

### POST `/stories/{story_id}/editions/{edition_id}/block`

Operation ID: `server_ReviewMessagesController_block`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerReviewMessagesControllerBlockRequest {
  path: {
    story_id: string;
    edition_id: string;
  };
  body: {
    reply_to_id?: string | null;
    discord_guild_id?: string | null;
    discord_channel_id?: string | null;
    discord_thread_id?: string | null;
    discord_message_id?: string | null;
    maturity_level?: number;
    maturity_acknowledged?: boolean;
    body: string;
  };
}

export interface ServerReviewMessagesControllerBlockResponse {
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/editions/00000000-0000-4000-8000-000000000001/block",
    "body": {
      "body": "example"
    }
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

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_ReviewMessagesController_block`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `edition_block_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!await this.users.can(user_id, accessActions.story_status_manage)`: `throw new ForbiddenException(text.review_forbidden);`
- When `!parsed.success`: `throw new BadRequestException(text.block_reason_required);`
- When `parsed.data.reply_to_id && !await this.prisma.storyReviewMessage.findFirst({ where: { id: parsed.data.reply_to_id, edition: { story_id } }, })`: `throw new BadRequestException(text.invalid_parent);`
- When `!edition`: `throw new NotFoundException(text.missing);`
- When `level >= 4 && !internal`: `throw new BadRequestException(maturity_text.review_message_level);`
- When `level >= 3 && !acknowledged`: `throw new BadRequestException(maturity_text.acknowledgement);`
- When `level > sender.level || (!internal && level > recipient.level)`: `throw new ForbiddenException(maturity_text.maturity);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/edition/ReviewMessagesController.ts:36`.

### POST `/stories/{story_id}/editions/{edition_id}/review-messages/{message_id}/remove`

Operation ID: `server_ReviewMessagesController_remove_action`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerReviewMessagesControllerRemoveActionRequest {
  path: {
    story_id: string;
    edition_id: string;
    message_id: string;
  };
}

export interface ServerReviewMessagesControllerRemoveActionResponse {
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/editions/00000000-0000-4000-8000-000000000001/review-messages/00000000-0000-4000-8000-000000000001/remove"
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
| `message_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_ReviewMessagesController_remove_action`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!result.count`: `throw new NotFoundException(text.missing);`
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

Source: `apps/server/src/stories/edition/ReviewMessagesController.ts:48`.

### GET `/stories/{story_id}/editions/{edition_id}/review-messages`

Operation ID: `server_ReviewMessagesController_edition_messages`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerReviewMessagesControllerEditionMessagesRequest {
  path: {
    story_id: string;
    edition_id: string;
  };
  query?: {
    cursor?: Server_95;
  };
}

export interface ServerReviewMessagesControllerEditionMessagesResponse {
  items: Server_29479;
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  next_cursor: {
    [k: string]: unknown;
  };
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/editions/00000000-0000-4000-8000-000000000001/review-messages"
  },
  "response": {
    "status": 200,
    "body": {
      "items": [],
      "next_cursor": {}
    }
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
| `cursor` | query | no | `{"$ref":"#/components/schemas/server_95"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_ReviewMessagesController_edition_messages`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!story`: `throw new NotFoundException(text.missing);`
- When `story.creator_id !== user_id && !await this.users.can(user_id, accessActions.story_status_manage)`: `throw new ForbiddenException(text.messages_forbidden);`
- When `!edition`: `throw new NotFoundException(text.missing);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/edition/ReviewMessagesController.ts:60`.

## main source profile

Pinned source: `ba4b9b0a848b721283f48c514d67d3c7182f7d26`.

### GET `/stories/{story_id}/review-messages`

Operation ID: `server_ReviewMessagesController_list`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerReviewMessagesControllerListRequest {
  path: {
    story_id: string;
  };
}

export type ServerReviewMessagesControllerListResponse = Server_29478[];
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/review-messages"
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



**Parameters**

| Name | Location | Required | Schema |
| --- | --- | --- | --- |
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_ReviewMessagesController_list`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!story`: `throw new NotFoundException(text.missing);`
- When `story.creator_id !== user_id && !await this.users.can(user_id, accessActions.story_status_manage)`: `throw new ForbiddenException(text.messages_forbidden);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/edition/ReviewMessagesController.ts:16`.

### POST `/stories/{story_id}/editions/{edition_id}/review-messages`

Operation ID: `server_ReviewMessagesController_send`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerReviewMessagesControllerSendRequest {
  path: {
    story_id: string;
    edition_id: string;
  };
  body: {
    reply_to_id?: string | null;
    discord_guild_id?: string | null;
    discord_channel_id?: string | null;
    discord_thread_id?: string | null;
    discord_message_id?: string | null;
    maturity_level?: number;
    maturity_acknowledged?: boolean;
    body: string;
    kind:
      | "comment"
      | "question"
      | "request"
      | "suggestion"
      | "approval"
      | "activation_request"
      | "review_request";
    page_id?: string | null;
  };
}

export interface ServerReviewMessagesControllerSendResponse {
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/editions/00000000-0000-4000-8000-000000000001/review-messages",
    "body": {
      "body": "example",
      "kind": "comment"
    }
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

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_ReviewMessagesController_send`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `review_message_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!moderator && user_id !== author_id`: `throw new ForbiddenException(text.review_forbidden);`
- When `!parsed.success`: `throw new BadRequestException(text.invalid_message);`
- When `author_request && user_id !== author_id`: `throw new ForbiddenException(text.review_forbidden);`
- When `admin_review && !moderator`: `throw new ForbiddenException(text.review_forbidden);`
- When `admin_review && edition.review_status !== 'reviewable'`: `throw new BadRequestException(text.invalid_transition);`
- When `page_id`: `throw new BadRequestException(text.missing_page);`
- When `!page`: `throw new BadRequestException(text.missing_page);`
- When `parsed.data.reply_to_id && !parent`: `throw new BadRequestException(text.invalid_parent);`
- When `!recipient_id`: `throw new BadRequestException(text.no_moderator);`
- When `!edition`: `throw new NotFoundException(text.missing);`
- When `!edition`: `throw new NotFoundException('Edition not found.');`
- When `await is_minor_user(prisma, user_id)`: `throw new ForbiddenException(text.minor_messages);`
- When `level >= 4 && !internal`: `throw new BadRequestException(maturity_text.review_message_level);`
- When `level >= 3 && !acknowledged`: `throw new BadRequestException(maturity_text.acknowledgement);`
- When `level > sender.level || (!internal && level > recipient.level)`: `throw new ForbiddenException(maturity_text.maturity);`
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

Source: `apps/server/src/stories/edition/ReviewMessagesController.ts:24`.

### POST `/stories/{story_id}/editions/{edition_id}/block`

Operation ID: `server_ReviewMessagesController_block`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerReviewMessagesControllerBlockRequest {
  path: {
    story_id: string;
    edition_id: string;
  };
  body: {
    reply_to_id?: string | null;
    discord_guild_id?: string | null;
    discord_channel_id?: string | null;
    discord_thread_id?: string | null;
    discord_message_id?: string | null;
    maturity_level?: number;
    maturity_acknowledged?: boolean;
    body: string;
  };
}

export interface ServerReviewMessagesControllerBlockResponse {
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/editions/00000000-0000-4000-8000-000000000001/block",
    "body": {
      "body": "example"
    }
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

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_ReviewMessagesController_block`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `edition_block_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!await this.users.can(user_id, accessActions.story_status_manage)`: `throw new ForbiddenException(text.review_forbidden);`
- When `!parsed.success`: `throw new BadRequestException(text.block_reason_required);`
- When `parsed.data.reply_to_id && !await this.prisma.storyReviewMessage.findFirst({ where: { id: parsed.data.reply_to_id, edition: { story_id } }, })`: `throw new BadRequestException(text.invalid_parent);`
- When `!edition`: `throw new NotFoundException(text.missing);`
- When `level >= 4 && !internal`: `throw new BadRequestException(maturity_text.review_message_level);`
- When `level >= 3 && !acknowledged`: `throw new BadRequestException(maturity_text.acknowledgement);`
- When `level > sender.level || (!internal && level > recipient.level)`: `throw new ForbiddenException(maturity_text.maturity);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/edition/ReviewMessagesController.ts:36`.

### POST `/stories/{story_id}/editions/{edition_id}/review-messages/{message_id}/remove`

Operation ID: `server_ReviewMessagesController_remove_action`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerReviewMessagesControllerRemoveActionRequest {
  path: {
    story_id: string;
    edition_id: string;
    message_id: string;
  };
}

export interface ServerReviewMessagesControllerRemoveActionResponse {
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/editions/00000000-0000-4000-8000-000000000001/review-messages/00000000-0000-4000-8000-000000000001/remove"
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
| `message_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_ReviewMessagesController_remove_action`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!result.count`: `throw new NotFoundException(text.missing);`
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

Source: `apps/server/src/stories/edition/ReviewMessagesController.ts:48`.

### GET `/stories/{story_id}/editions/{edition_id}/review-messages`

Operation ID: `server_ReviewMessagesController_edition_messages`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerReviewMessagesControllerEditionMessagesRequest {
  path: {
    story_id: string;
    edition_id: string;
  };
  query?: {
    cursor?: Server_95;
  };
}

export interface ServerReviewMessagesControllerEditionMessagesResponse {
  items: Server_29479;
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  next_cursor: {
    [k: string]: unknown;
  };
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/editions/00000000-0000-4000-8000-000000000001/review-messages"
  },
  "response": {
    "status": 200,
    "body": {
      "items": [],
      "next_cursor": {}
    }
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
| `cursor` | query | no | `{"$ref":"#/components/schemas/server_95"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_ReviewMessagesController_edition_messages`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!story`: `throw new NotFoundException(text.missing);`
- When `story.creator_id !== user_id && !await this.users.can(user_id, accessActions.story_status_manage)`: `throw new ForbiddenException(text.messages_forbidden);`
- When `!edition`: `throw new NotFoundException(text.missing);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/edition/ReviewMessagesController.ts:60`.

