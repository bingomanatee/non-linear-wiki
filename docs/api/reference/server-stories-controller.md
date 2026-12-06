# Stories

<!-- compatibility-profile -->

> Compatibility reference: these retained controller contracts are not the dedicated native `/v5/` API. Use [native v5](/api/native-v5), [resource catalog](/api/native-resources) and [MCP](/api/mcp) for current authoring. A document schema version does not change an endpoint family.

<!-- /compatibility-profile -->

HTTP contracts for external content clients. Choose the matching source
profile; source availability is separate from deployment. Read
[versioning](../versioning) and [errors](../errors) first.

## compatible source profile

Pinned source: `b0a23791ec265d1b8b6e9d72a355c27ad51ae656`.

### GET `/stories`

Operation ID: `server_StoriesController_list`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerStoriesControllerListRequest {}

export type ServerStoriesControllerListResponse = StorySummary[];
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories"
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

No explicit path or named query parameters.

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_StoriesController_list`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/stories.controller.ts:30`.

### POST `/stories/{story_id}/pages/{section_id}/duplicate`

Operation ID: `server_StoriesController_duplicate_page`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerStoriesControllerDuplicatePageRequest {
  path: {
    story_id: string;
    section_id: string;
  };
}

export interface ServerStoriesControllerDuplicatePageResponse {
  id: string;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/pages/00000000-0000-4000-8000-000000000001/duplicate"
  },
  "response": {
    "status": 201,
    "body": {
      "id": "00000000-0000-4000-8000-000000000001"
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
| `section_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_StoriesController_duplicate_page`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!user_id`: `throw new UnauthorizedException();`
- When `!['container', 'condition'].includes(source.kind)`: `throw new BadRequestException(text.unsupported);`
- When `current.is_deleted`: `throw new BadRequestException(text.unsupported);`
- When `!section`: `throw new NotFoundException( storySectionDefaults.errors.section_not_found, );`
- When `scope.kind === 'story' && scope.owner_id !== scope.story_id`: `throw new BadRequestException('Invalid story graph owner.');`
- When `scope.kind === 'chapter' && !await database.part.findFirst({ where: { id: scope.owner_id, story_id: scope.story_id }, select: { id: true }, })`: `throw new NotFoundException('Chapter resource not found.');`
- When `graph.story_id !== scope.story_id || graph.kind !== scope.kind || graph.owner_id !== scope.owner_id || graph.deleted_at`: `throw new NotFoundException('Graph not found.');`
- When `!Number.isFinite(input.position.x) || !Number.isFinite(input.position.y)`: `throw new BadRequestException('Invalid node position.');`
- When `nodes !== new Set([input.source_node_id, input.target_node_id]).size`: `throw new BadRequestException('Connection endpoints must share a graph.');`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/stories.controller.ts:35`.

### DELETE `/stories/{story_id}/pages/{section_id}`

Operation ID: `server_StoriesController_delete_page`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerStoriesControllerDeletePageRequest {
  path: {
    story_id: string;
    section_id: string;
  };
}

export interface ServerStoriesControllerDeletePageResponse {
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  id: {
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
    "method": "DELETE",
    "path": "/stories/00000000-0000-4000-8000-000000000001/pages/00000000-0000-4000-8000-000000000001"
  },
  "response": {
    "status": 200,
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
| `section_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_StoriesController_delete_page`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!user_id`: `throw new UnauthorizedException();`
- When `source.kind !== 'container'`: `throw new BadRequestException(text.unsupported);`
- When `placements.some(node => node.graph.kind === 'conversation')`: `throw new BadRequestException(text.in_use);`
- When `!section`: `throw new NotFoundException( storySectionDefaults.errors.section_not_found, );`
- When `section.kind !== story_section_kinds.condition`: `throw new BadRequestException(condition_text.wrong_kind);`
- When `usages.length`: `throw new ConflictException({ message: condition_text.in_use.replace('{contexts}', [...new Set(usages.map(usage => usage.name))].join(', ')), usages, });`
- When `(node.data as Prisma.JsonObject).is_required`: `throw new BadRequestException( 'Required terminal nodes cannot be removed.', );`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/stories.controller.ts:46`.

### POST `/stories/{story_id}/cover/record`

Operation ID: `server_StoriesController_set_cover_record`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerStoriesControllerSetCoverRecordRequest {
  path: {
    story_id: string;
  };
  body: Server_35831;
}

export interface ServerStoriesControllerSetCoverRecordResponse {
  author_id: Server_517;
  authors: Server_35839;
  cover_image: Server_10766;
  created_at: string;
  id: string;
  last_version: number;
  version_created_at: string;
  character_statistics?: Server_516;
  setting_time?: Server_35851;
  genre?: Server_95;
  setting?: Server_95;
  tone?: Server_95;
  avatar_character_ids?: Server_176;
  structure?: Server_35938;
  maturity_level?: Server_622;
  audience_rating?: Server_35580;
  ai_content_percent: number;
  description: string;
  name: string;
  outline: string;
  version_id?: Server_95;
  version_key?: Server_95;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/cover/record",
    "body": {
      "image_id": "00000000-0000-4000-8000-000000000001"
    }
  },
  "response": {
    "status": 201,
    "body": {
      "author_id": "00000000-0000-4000-8000-000000000001",
      "authors": [],
      "cover_image": {
        "byte_size": 0,
        "height": 0,
        "id": "00000000-0000-4000-8000-000000000001",
        "name": "Arrival",
        "url": "https://media.example.invalid/example.webp",
        "width": 0
      },
      "created_at": "example",
      "id": "00000000-0000-4000-8000-000000000001",
      "last_version": 1,
      "version_created_at": "example",
      "ai_content_percent": 0,
      "description": "The reader arrives in the valley.",
      "name": "Arrival",
      "outline": "example"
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

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_StoriesController_set_cover_record`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!user_id`: `throw new UnauthorizedException();`
- When `!body || !/^[0-9a-f-]{36}$/i.test(body.image_id ?? '')`: `throw new BadRequestException(cover_text.invalid);`
- When `!image || image.creator_id !== user_id || image.blocked_at || image.flagged_pornography || !image.updates[0] || image.updates[0].is_deleted`: `throw new ForbiddenException();`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!latest || latest.is_deleted`: `throw new NotFoundException('Story not found.');`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/stories.controller.ts:57`.

### POST `/stories/{story_id}/cover`

Operation ID: `server_StoriesController_upload_cover`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerStoriesControllerUploadCoverRequest {
  path: {
    story_id: string;
  };
  body: Omit1;
}

export interface ServerStoriesControllerUploadCoverResponse {
  author_id: Server_517;
  authors: Server_35839;
  cover_image: Server_10766;
  created_at: string;
  id: string;
  last_version: number;
  version_created_at: string;
  character_statistics?: Server_516;
  setting_time?: Server_35851;
  genre?: Server_95;
  setting?: Server_95;
  tone?: Server_95;
  avatar_character_ids?: Server_176;
  structure?: Server_35938;
  maturity_level?: Server_622;
  audience_rating?: Server_35580;
  ai_content_percent: number;
  description: string;
  name: string;
  outline: string;
  version_id?: Server_95;
  version_key?: Server_95;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/cover",
    "body": {
      "name": "Arrival",
      "data_url": "https://media.example.invalid/example.webp"
    }
  },
  "response": {
    "status": 201,
    "body": {
      "author_id": "00000000-0000-4000-8000-000000000001",
      "authors": [],
      "cover_image": {
        "byte_size": 0,
        "height": 0,
        "id": "00000000-0000-4000-8000-000000000001",
        "name": "Arrival",
        "url": "https://media.example.invalid/example.webp",
        "width": 0
      },
      "created_at": "example",
      "id": "00000000-0000-4000-8000-000000000001",
      "last_version": 1,
      "version_created_at": "example",
      "ai_content_percent": 0,
      "description": "The reader arrives in the valley.",
      "name": "Arrival",
      "outline": "example"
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

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_StoriesController_upload_cover`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!user_id`: `throw new UnauthorizedException();`
- When `!cover || typeof cover.data_url !== 'string' || typeof cover.name !== 'string'`: `throw new BadRequestException(cover_text.invalid);`
- When `maturity_level > 4`: `throw new BadRequestException();`
- When `!width || !height`: `throw new BadRequestException('The cover image has no dimensions.');`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `!match?.[1]`: `throw new BadRequestException('Choose a PNG, JPG, GIF, AVIF, or WebP.');`
- When `!value.length || value.byteLength > storyCoverMaximumBytes`: `throw new BadRequestException('Images must be 12 MB or smaller.');`
- When `!response.ok`: `throw new Error(text.signing_failed);`
- When `typeof result.signedURL !== 'string'`: `throw new Error(text.invalid_signed_url);`
- When `!cached_image_url(cache, path)`: `throw new Error(text.unexpected_signed_url);`
- When `!latest || latest.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `deleted.some(result => !result.ok)`: `throw new Error(text.cleanup_failed);`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/stories.controller.ts:68`.

### GET `/stories/{story_id}/images/{image_id}.webp`

Operation ID: `server_StoriesController_image`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerStoriesControllerImageRequest {
  path: {
    story_id: string;
    image_id: string;
  };
  query?: {
    approved_at?: Server_95;
    relay?: Server_95;
  };
}

export type ServerStoriesControllerImageResponse = ArrayBuffer;
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/images/00000000-0000-4000-8000-000000000001.webp"
  },
  "response": {
    "status": 200,
    "headers": {
      "Content-Type": "image/webp"
    },
    "body_file": "downloaded-media.bin"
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
| `story_id` | path | yes | `{"type":"string"}` |
| `image_id` | path | yes | `{"type":"string"}` |
| `approved_at` | query | no | `{"$ref":"#/components/schemas/server_95"}` |
| `relay` | query | no | `{"$ref":"#/components/schemas/server_95"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_StoriesController_image`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!file`: `throw new NotFoundException('Story image not found.');`
- When `kind !== file_providers.local && kind !== file_providers.supabase`: `throw new Error(text.invalid_provider);`
- When `!response.ok`: `throw new Error(text.signing_failed);`
- When `typeof result.signedURL !== 'string'`: `throw new Error(text.invalid_signed_url);`
- When `!cached_image_url(cache, path)`: `throw new Error(text.unexpected_signed_url);`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/stories.controller.ts:83`.

### GET `/stories/authors/{author_id}/images/{image_id}.webp`

Operation ID: `server_StoriesController_author_image`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerStoriesControllerAuthorImageRequest {
  path: {
    author_id: string;
    image_id: string;
  };
}

export type ServerStoriesControllerAuthorImageResponse = ArrayBuffer;
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/authors/00000000-0000-4000-8000-000000000001/images/00000000-0000-4000-8000-000000000001.webp"
  },
  "response": {
    "status": 200,
    "headers": {
      "Content-Type": "image/webp"
    },
    "body_file": "downloaded-media.bin"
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
| `author_id` | path | yes | `{"type":"string"}` |
| `image_id` | path | yes | `{"type":"string"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_StoriesController_author_image`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!file`: `throw new NotFoundException('Author image not found.');`
- When `image.blocked_at && (!user_id || !await prisma.userRole.findFirst({ where: { user_id, role: { actions: { some: { action: accessActions.admin_access } } }, } }))`: `throw new ForbiddenException('This image is blocked.');`
- When `rating > reader.level`: `throw new ForbiddenException('This image is restricted.');`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/stories.controller.ts:107`.

## main source profile

Pinned source: `ba4b9b0a848b721283f48c514d67d3c7182f7d26`.

### GET `/stories`

Operation ID: `server_StoriesController_list`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerStoriesControllerListRequest {}

export type ServerStoriesControllerListResponse = StorySummary[];
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories"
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

No explicit path or named query parameters.

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_StoriesController_list`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/stories.controller.ts:30`.

### POST `/stories/{story_id}/pages/{section_id}/duplicate`

Operation ID: `server_StoriesController_duplicate_page`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerStoriesControllerDuplicatePageRequest {
  path: {
    story_id: string;
    section_id: string;
  };
}

export interface ServerStoriesControllerDuplicatePageResponse {
  id: string;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/pages/00000000-0000-4000-8000-000000000001/duplicate"
  },
  "response": {
    "status": 201,
    "body": {
      "id": "00000000-0000-4000-8000-000000000001"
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
| `section_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_StoriesController_duplicate_page`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!user_id`: `throw new UnauthorizedException();`
- When `!['container', 'condition'].includes(source.kind)`: `throw new BadRequestException(text.unsupported);`
- When `current.is_deleted`: `throw new BadRequestException(text.unsupported);`
- When `!section`: `throw new NotFoundException( storySectionDefaults.errors.section_not_found, );`
- When `scope.kind === 'story' && scope.owner_id !== scope.story_id`: `throw new BadRequestException('Invalid story graph owner.');`
- When `scope.kind === 'chapter' && !await database.part.findFirst({ where: { id: scope.owner_id, story_id: scope.story_id }, select: { id: true }, })`: `throw new NotFoundException('Chapter resource not found.');`
- When `graph.story_id !== scope.story_id || graph.kind !== scope.kind || graph.owner_id !== scope.owner_id || graph.deleted_at`: `throw new NotFoundException('Graph not found.');`
- When `!Number.isFinite(input.position.x) || !Number.isFinite(input.position.y)`: `throw new BadRequestException('Invalid node position.');`
- When `nodes !== new Set([input.source_node_id, input.target_node_id]).size`: `throw new BadRequestException('Connection endpoints must share a graph.');`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/stories.controller.ts:35`.

### DELETE `/stories/{story_id}/pages/{section_id}`

Operation ID: `server_StoriesController_delete_page`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerStoriesControllerDeletePageRequest {
  path: {
    story_id: string;
    section_id: string;
  };
}

export interface ServerStoriesControllerDeletePageResponse {
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  id: {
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
    "method": "DELETE",
    "path": "/stories/00000000-0000-4000-8000-000000000001/pages/00000000-0000-4000-8000-000000000001"
  },
  "response": {
    "status": 200,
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
| `section_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_StoriesController_delete_page`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!user_id`: `throw new UnauthorizedException();`
- When `source.kind !== 'container'`: `throw new BadRequestException(text.unsupported);`
- When `placements.some(node => node.graph.kind === 'conversation')`: `throw new BadRequestException(text.in_use);`
- When `!section`: `throw new NotFoundException( storySectionDefaults.errors.section_not_found, );`
- When `section.kind !== story_section_kinds.condition`: `throw new BadRequestException(condition_text.wrong_kind);`
- When `usages.length`: `throw new ConflictException({ message: condition_text.in_use.replace('{contexts}', [...new Set(usages.map(usage => usage.name))].join(', ')), usages, });`
- When `(node.data as Prisma.JsonObject).is_required`: `throw new BadRequestException( 'Required terminal nodes cannot be removed.', );`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/stories.controller.ts:46`.

### POST `/stories/{story_id}/cover/record`

Operation ID: `server_StoriesController_set_cover_record`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerStoriesControllerSetCoverRecordRequest {
  path: {
    story_id: string;
  };
  body: Server_35856;
}

export interface ServerStoriesControllerSetCoverRecordResponse {
  author_id: Server_517;
  authors: Server_35864;
  cover_image: Server_10766;
  created_at: string;
  id: string;
  last_version: number;
  version_created_at: string;
  character_statistics?: Server_516;
  setting_time?: Server_35876;
  genre?: Server_95;
  setting?: Server_95;
  tone?: Server_95;
  avatar_character_ids?: Server_176;
  structure?: Server_35963;
  maturity_level?: Server_622;
  audience_rating?: Server_35584;
  ai_content_percent: number;
  description: string;
  name: string;
  outline: string;
  version_id?: Server_95;
  version_key?: Server_95;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/cover/record",
    "body": {
      "image_id": "00000000-0000-4000-8000-000000000001"
    }
  },
  "response": {
    "status": 201,
    "body": {
      "author_id": "00000000-0000-4000-8000-000000000001",
      "authors": [],
      "cover_image": {
        "byte_size": 0,
        "height": 0,
        "id": "00000000-0000-4000-8000-000000000001",
        "name": "Arrival",
        "url": "https://media.example.invalid/example.webp",
        "width": 0
      },
      "created_at": "example",
      "id": "00000000-0000-4000-8000-000000000001",
      "last_version": 1,
      "version_created_at": "example",
      "ai_content_percent": 0,
      "description": "The reader arrives in the valley.",
      "name": "Arrival",
      "outline": "example"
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

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_StoriesController_set_cover_record`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!user_id`: `throw new UnauthorizedException();`
- When `!body || !/^[0-9a-f-]{36}$/i.test(body.image_id ?? '')`: `throw new BadRequestException(cover_text.invalid);`
- When `!image || image.creator_id !== user_id || image.blocked_at || image.flagged_pornography || !image.updates[0] || image.updates[0].is_deleted`: `throw new ForbiddenException();`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!latest || latest.is_deleted`: `throw new NotFoundException('Story not found.');`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/stories.controller.ts:57`.

### POST `/stories/{story_id}/cover`

Operation ID: `server_StoriesController_upload_cover`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerStoriesControllerUploadCoverRequest {
  path: {
    story_id: string;
  };
  body: Omit1;
}

export interface ServerStoriesControllerUploadCoverResponse {
  author_id: Server_517;
  authors: Server_35864;
  cover_image: Server_10766;
  created_at: string;
  id: string;
  last_version: number;
  version_created_at: string;
  character_statistics?: Server_516;
  setting_time?: Server_35876;
  genre?: Server_95;
  setting?: Server_95;
  tone?: Server_95;
  avatar_character_ids?: Server_176;
  structure?: Server_35963;
  maturity_level?: Server_622;
  audience_rating?: Server_35584;
  ai_content_percent: number;
  description: string;
  name: string;
  outline: string;
  version_id?: Server_95;
  version_key?: Server_95;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/cover",
    "body": {
      "name": "Arrival",
      "data_url": "https://media.example.invalid/example.webp"
    }
  },
  "response": {
    "status": 201,
    "body": {
      "author_id": "00000000-0000-4000-8000-000000000001",
      "authors": [],
      "cover_image": {
        "byte_size": 0,
        "height": 0,
        "id": "00000000-0000-4000-8000-000000000001",
        "name": "Arrival",
        "url": "https://media.example.invalid/example.webp",
        "width": 0
      },
      "created_at": "example",
      "id": "00000000-0000-4000-8000-000000000001",
      "last_version": 1,
      "version_created_at": "example",
      "ai_content_percent": 0,
      "description": "The reader arrives in the valley.",
      "name": "Arrival",
      "outline": "example"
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

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_StoriesController_upload_cover`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!user_id`: `throw new UnauthorizedException();`
- When `!cover || typeof cover.data_url !== 'string' || typeof cover.name !== 'string'`: `throw new BadRequestException(cover_text.invalid);`
- When `maturity_level > 4`: `throw new BadRequestException();`
- When `!width || !height`: `throw new BadRequestException('The cover image has no dimensions.');`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `!match?.[1]`: `throw new BadRequestException('Choose a PNG, JPG, GIF, AVIF, or WebP.');`
- When `!value.length || value.byteLength > storyCoverMaximumBytes`: `throw new BadRequestException('Images must be 12 MB or smaller.');`
- When `!response.ok`: `throw new Error(text.signing_failed);`
- When `typeof result.signedURL !== 'string'`: `throw new Error(text.invalid_signed_url);`
- When `!cached_image_url(cache, path)`: `throw new Error(text.unexpected_signed_url);`
- When `!latest || latest.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `deleted.some(result => !result.ok)`: `throw new Error(text.cleanup_failed);`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/stories.controller.ts:68`.

### GET `/stories/{story_id}/images/{image_id}.webp`

Operation ID: `server_StoriesController_image`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerStoriesControllerImageRequest {
  path: {
    story_id: string;
    image_id: string;
  };
  query?: {
    approved_at?: Server_95;
    relay?: Server_95;
  };
}

export type ServerStoriesControllerImageResponse = ArrayBuffer;
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/images/00000000-0000-4000-8000-000000000001.webp"
  },
  "response": {
    "status": 200,
    "headers": {
      "Content-Type": "image/webp"
    },
    "body_file": "downloaded-media.bin"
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
| `story_id` | path | yes | `{"type":"string"}` |
| `image_id` | path | yes | `{"type":"string"}` |
| `approved_at` | query | no | `{"$ref":"#/components/schemas/server_95"}` |
| `relay` | query | no | `{"$ref":"#/components/schemas/server_95"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_StoriesController_image`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!file`: `throw new NotFoundException('Story image not found.');`
- When `kind !== file_providers.local && kind !== file_providers.supabase`: `throw new Error(text.invalid_provider);`
- When `!response.ok`: `throw new Error(text.signing_failed);`
- When `typeof result.signedURL !== 'string'`: `throw new Error(text.invalid_signed_url);`
- When `!cached_image_url(cache, path)`: `throw new Error(text.unexpected_signed_url);`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/stories.controller.ts:83`.

### GET `/stories/authors/{author_id}/images/{image_id}.webp`

Operation ID: `server_StoriesController_author_image`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerStoriesControllerAuthorImageRequest {
  path: {
    author_id: string;
    image_id: string;
  };
}

export type ServerStoriesControllerAuthorImageResponse = ArrayBuffer;
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/authors/00000000-0000-4000-8000-000000000001/images/00000000-0000-4000-8000-000000000001.webp"
  },
  "response": {
    "status": 200,
    "headers": {
      "Content-Type": "image/webp"
    },
    "body_file": "downloaded-media.bin"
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
| `author_id` | path | yes | `{"type":"string"}` |
| `image_id` | path | yes | `{"type":"string"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_StoriesController_author_image`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!file`: `throw new NotFoundException('Author image not found.');`
- When `image.blocked_at && (!user_id || !await prisma.userRole.findFirst({ where: { user_id, role: { actions: { some: { action: accessActions.admin_access } } }, } }))`: `throw new ForbiddenException('This image is blocked.');`
- When `rating > reader.level`: `throw new ForbiddenException('This image is restricted.');`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/stories.controller.ts:107`.

