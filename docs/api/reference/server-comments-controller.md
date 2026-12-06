# Comments

<!-- compatibility-profile -->

> Compatibility reference: these retained controller contracts are not the dedicated native `/v5/` API. Use [native v5](/api/native-v5), [resource catalog](/api/native-resources) and [MCP](/api/mcp) for current authoring. A document schema version does not change an endpoint family.

<!-- /compatibility-profile -->

HTTP contracts for external content clients. Choose the matching source
profile; source availability is separate from deployment. Read
[versioning](../versioning) and [errors](../errors) first.

## compatible source profile

Pinned source: `b0a23791ec265d1b8b6e9d72a355c27ad51ae656`.

### POST `/stories/{story_id}/comments`

Operation ID: `server_CommentsController_send`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerCommentsControllerSendRequest {
  path: {
    story_id: string;
  };
  body: {
    maturity_level?: number;
    maturity_acknowledged?: boolean;
    body: string;
    page_id: string;
    scope?: "page" | "story";
    snapshot: string;
    target: "author" | "public" | "staff";
    title: string;
    tone: "like" | "neutral" | "dislike" | "question";
  };
}

export type ServerCommentsControllerSendResponse = Server_34083 | Server_34084;
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/comments",
    "body": {
      "body": "example",
      "page_id": "00000000-0000-4000-8000-000000000001",
      "snapshot": "example",
      "target": "author",
      "title": "Arrival",
      "tone": "like"
    }
  },
  "response": {
    "status": 201,
    "body": {
      "id": {}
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

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_CommentsController_send`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `story_comment_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!parsed.success`: `throw new BadRequestException(text.invalid);`
- When `!edition`: `throw new BadRequestException(text.missing_edition);`
- When `page_id && !page`: `throw new BadRequestException(text.missing_page);`
- When `!Number.isInteger(requested_level) || requested_level < 1 || requested_level > 4`: `throw new BadRequestException(text.maturity);`
- When `maturity_level >= 3 && data.maturity_acknowledged !== true`: `throw new BadRequestException(text.acknowledgement);`
- When `maturity_level > sender.level || (!staff_report && maturity_level > recipient.level)`: `throw new ForbiddenException(text.maturity);`
- When `language.problematic && data.target === 'public'`: `throw new BadRequestException(text.private_language);`
- When `limit && limit.blocked_until > now`: `throw new HttpException(text.soft, 429);`
- When `reservation.blocked`: `throw new ForbiddenException(text.blocked);`
- When `result?.flagged`: `throw new ForbiddenException(text.blocked);`
- When `!user || user.is_deleted || user.status === 'suspended'`: `throw new ForbiddenException(text.blocked);`
- When `!key`: `throw new ServiceUnavailableException(text.unavailable);`
- When `!response.ok`: `throw new ServiceUnavailableException(text.unavailable);`
- When `result.status !== 'completed' || typeof result.id !== 'string' || typeof result.model !== 'string' || !Array.isArray(result.output)`: `throw new ServiceUnavailableException(text.unavailable);`
- When `!Array.isArray(parsed.flagged_ids) || parsed.flagged_ids.some( (id: unknown) => typeof id !== 'string' || !ids.has(id), )`: `throw new ServiceUnavailableException(text.unavailable);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/comments/CommentsController.ts:16`.

### GET `/stories/{story_id}/comments`

Operation ID: `server_CommentsController_list`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerCommentsControllerListRequest {
  path: {
    story_id: string;
  };
}

export type ServerCommentsControllerListResponse = {
  id: string;
  story_id: string;
  creator_id: string;
  body: string;
  created_at: string;
  author_id: string | null;
  edition_id: string | null;
  maturity_level: number;
  maturity_snapshot: unknown;
  moderation_state: string;
  moderation_result: unknown;
  language_problematic: boolean;
  language_aggregate_exempt: boolean;
  scope: string;
  title: string;
  tone: string;
  target: string;
  page_id: string | null;
  page_title: string | null;
  snapshot: string | null;
  resolved_at: string | null;
  resolver_id: string | null;
  reviewed_at: string | null;
  reviewer_id: string | null;
  [k: string]: unknown;
}[];
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/comments"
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

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_CommentsController_list`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!story`: `throw new NotFoundException(text.missing);`
- When `!author && !staff`: `throw new ForbiddenException(text.forbidden);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/comments/CommentsController.ts:27`.

### GET `/stories/{story_id}/comments/policy`

Operation ID: `server_CommentsController_policy`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerCommentsControllerPolicyRequest {
  path: {
    story_id: string;
  };
  query?: {
    snapshot?: Server_95;
  };
}

export interface ServerCommentsControllerPolicyResponse {
  is_adult: boolean;
  story_is_adult: boolean;
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  comment_maturity_level: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  effective_comment_maturity_level: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  sender_write_maturity_level: {
    [k: string]: unknown;
  };
  terms: Server_30120;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/comments/policy"
  },
  "response": {
    "status": 200,
    "body": {
      "is_adult": false,
      "story_is_adult": false,
      "comment_maturity_level": {},
      "effective_comment_maturity_level": {},
      "sender_write_maturity_level": {},
      "terms": []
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
| `snapshot` | query | no | `{"$ref":"#/components/schemas/server_95"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_CommentsController_policy`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!story`: `throw new NotFoundException(text.missing);`
- When `snapshot === edition_playback.draft`: `throw new ForbiddenException(text.forbidden);`
- When `story.creator_id !== user_id && !await this.users.can(user_id, accessActions.story_edit_any)`: `throw new ForbiddenException(text.forbidden);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/comments/CommentsController.ts:35`.

### PATCH `/stories/{story_id}/comments/policy`

Operation ID: `server_CommentsController_set_policy`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerCommentsControllerSetPolicyRequest {
  path: {
    story_id: string;
  };
  body: {
    comment_maturity_level: number | null;
  };
}

export interface ServerCommentsControllerSetPolicyResponse {
  comment_maturity_level: Server_1862;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "PATCH",
    "path": "/stories/00000000-0000-4000-8000-000000000001/comments/policy",
    "body": {
      "comment_maturity_level": 1
    }
  },
  "response": {
    "status": 200,
    "body": {
      "comment_maturity_level": 0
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

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_CommentsController_set_policy`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!body || typeof body !== 'object' || Array.isArray(body) || Object.keys(body).length !== 1 || !('comment_maturity_level' in body)`: `throw new BadRequestException(text.invalid);`
- When `level !== null && (typeof level !== 'number' || !Number.isInteger(level) || level < 1 || level > 4)`: `throw new BadRequestException(text.invalid);`
- When `!story`: `throw new NotFoundException(text.missing);`
- When `story.creator_id !== user_id && !await this.users.can(user_id, accessActions.story_edit_any)`: `throw new ForbiddenException(text.forbidden);`
- When `!maturity_capabilities.includes(input.capability) || (scoped && !scope_allowed) || (input.level === null ? !scoped : !Number.isInteger(input.level) || input.level < 1 || input.level > 5) || !input.notes.trim() || (input.source !== 'automatic' && !input.creator_user_id)`: `throw new BadRequestException(text.invalid);`
- When `!(await eligible_maturity(prisma, user_id)).eligible`: `throw new ForbiddenException(text.age_required);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/comments/CommentsController.ts:45`.

## main source profile

Pinned source: `ba4b9b0a848b721283f48c514d67d3c7182f7d26`.

### POST `/stories/{story_id}/comments`

Operation ID: `server_CommentsController_send`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerCommentsControllerSendRequest {
  path: {
    story_id: string;
  };
  body: {
    maturity_level?: number;
    maturity_acknowledged?: boolean;
    body: string;
    page_id: string;
    scope?: "page" | "story";
    snapshot: string;
    target: "author" | "public" | "staff";
    title: string;
    tone: "like" | "neutral" | "dislike" | "question";
  };
}

export type ServerCommentsControllerSendResponse = Server_34089 | Server_34090;
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/comments",
    "body": {
      "body": "example",
      "page_id": "00000000-0000-4000-8000-000000000001",
      "snapshot": "example",
      "target": "author",
      "title": "Arrival",
      "tone": "like"
    }
  },
  "response": {
    "status": 201,
    "body": {
      "id": {}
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

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_CommentsController_send`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `story_comment_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!parsed.success`: `throw new BadRequestException(text.invalid);`
- When `!edition`: `throw new BadRequestException(text.missing_edition);`
- When `page_id && !page`: `throw new BadRequestException(text.missing_page);`
- When `!Number.isInteger(requested_level) || requested_level < 1 || requested_level > 4`: `throw new BadRequestException(text.maturity);`
- When `maturity_level >= 3 && data.maturity_acknowledged !== true`: `throw new BadRequestException(text.acknowledgement);`
- When `maturity_level > sender.level || (!staff_report && maturity_level > recipient.level)`: `throw new ForbiddenException(text.maturity);`
- When `language.problematic && data.target === 'public'`: `throw new BadRequestException(text.private_language);`
- When `limit && limit.blocked_until > now`: `throw new HttpException(text.soft, 429);`
- When `reservation.blocked`: `throw new ForbiddenException(text.blocked);`
- When `result?.flagged`: `throw new ForbiddenException(text.blocked);`
- When `!user || user.is_deleted || user.status === 'suspended'`: `throw new ForbiddenException(text.blocked);`
- When `!key`: `throw new ServiceUnavailableException(text.unavailable);`
- When `!response.ok`: `throw new ServiceUnavailableException(text.unavailable);`
- When `result.status !== 'completed' || typeof result.id !== 'string' || typeof result.model !== 'string' || !Array.isArray(result.output)`: `throw new ServiceUnavailableException(text.unavailable);`
- When `!Array.isArray(parsed.flagged_ids) || parsed.flagged_ids.some( (id: unknown) => typeof id !== 'string' || !ids.has(id), )`: `throw new ServiceUnavailableException(text.unavailable);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/comments/CommentsController.ts:16`.

### GET `/stories/{story_id}/comments`

Operation ID: `server_CommentsController_list`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerCommentsControllerListRequest {
  path: {
    story_id: string;
  };
}

export type ServerCommentsControllerListResponse = {
  id: string;
  story_id: string;
  creator_id: string;
  body: string;
  created_at: string;
  author_id: string | null;
  edition_id: string | null;
  maturity_level: number;
  maturity_snapshot: unknown;
  moderation_state: string;
  moderation_result: unknown;
  language_problematic: boolean;
  language_aggregate_exempt: boolean;
  scope: string;
  title: string;
  tone: string;
  target: string;
  page_id: string | null;
  page_title: string | null;
  snapshot: string | null;
  resolved_at: string | null;
  resolver_id: string | null;
  reviewed_at: string | null;
  reviewer_id: string | null;
  [k: string]: unknown;
}[];
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/comments"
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

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_CommentsController_list`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!story`: `throw new NotFoundException(text.missing);`
- When `!author && !staff`: `throw new ForbiddenException(text.forbidden);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/comments/CommentsController.ts:27`.

### GET `/stories/{story_id}/comments/policy`

Operation ID: `server_CommentsController_policy`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerCommentsControllerPolicyRequest {
  path: {
    story_id: string;
  };
  query?: {
    snapshot?: Server_95;
  };
}

export interface ServerCommentsControllerPolicyResponse {
  is_adult: boolean;
  story_is_adult: boolean;
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  comment_maturity_level: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  effective_comment_maturity_level: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  sender_write_maturity_level: {
    [k: string]: unknown;
  };
  terms: Server_30120;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/comments/policy"
  },
  "response": {
    "status": 200,
    "body": {
      "is_adult": false,
      "story_is_adult": false,
      "comment_maturity_level": {},
      "effective_comment_maturity_level": {},
      "sender_write_maturity_level": {},
      "terms": []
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
| `snapshot` | query | no | `{"$ref":"#/components/schemas/server_95"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_CommentsController_policy`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!story`: `throw new NotFoundException(text.missing);`
- When `snapshot === edition_playback.draft`: `throw new ForbiddenException(text.forbidden);`
- When `story.creator_id !== user_id && !await this.users.can(user_id, accessActions.story_edit_any)`: `throw new ForbiddenException(text.forbidden);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/comments/CommentsController.ts:35`.

### PATCH `/stories/{story_id}/comments/policy`

Operation ID: `server_CommentsController_set_policy`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerCommentsControllerSetPolicyRequest {
  path: {
    story_id: string;
  };
  body: {
    comment_maturity_level: number | null;
  };
}

export interface ServerCommentsControllerSetPolicyResponse {
  comment_maturity_level: Server_1862;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "PATCH",
    "path": "/stories/00000000-0000-4000-8000-000000000001/comments/policy",
    "body": {
      "comment_maturity_level": 1
    }
  },
  "response": {
    "status": 200,
    "body": {
      "comment_maturity_level": 0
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

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_CommentsController_set_policy`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!body || typeof body !== 'object' || Array.isArray(body) || Object.keys(body).length !== 1 || !('comment_maturity_level' in body)`: `throw new BadRequestException(text.invalid);`
- When `level !== null && (typeof level !== 'number' || !Number.isInteger(level) || level < 1 || level > 4)`: `throw new BadRequestException(text.invalid);`
- When `!story`: `throw new NotFoundException(text.missing);`
- When `story.creator_id !== user_id && !await this.users.can(user_id, accessActions.story_edit_any)`: `throw new ForbiddenException(text.forbidden);`
- When `!maturity_capabilities.includes(input.capability) || (scoped && !scope_allowed) || (input.level === null ? !scoped : !Number.isInteger(input.level) || input.level < 1 || input.level > 5) || !input.notes.trim() || (input.source !== 'automatic' && !input.creator_user_id)`: `throw new BadRequestException(text.invalid);`
- When `!(await eligible_maturity(prisma, user_id)).eligible`: `throw new ForbiddenException(text.age_required);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/comments/CommentsController.ts:45`.

