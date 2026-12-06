# Trash

<!-- compatibility-profile -->

> Compatibility reference: these retained controller contracts are not the dedicated native `/v5/` API. Use [native v5](/api/native-v5), [resource catalog](/api/native-resources) and [MCP](/api/mcp) for current authoring. A document schema version does not change an endpoint family.

<!-- /compatibility-profile -->

HTTP contracts for external content clients. Choose the matching source
profile; source availability is separate from deployment. Read
[versioning](../versioning) and [errors](../errors) first.

## compatible source profile

Pinned source: `b0a23791ec265d1b8b6e9d72a355c27ad51ae656`.

### GET `/stories/{story_id}/trash`

Operation ID: `server_TrashController_read`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerTrashControllerReadRequest {
  path: {
    story_id: string;
  };
  query: {
    kind: Server_34707;
    context_id: Server_95;
  };
}

export interface ServerTrashControllerReadResponse {
  block_count: number;
  blocks: Server_34735;
  link_count: number;
  links: Server_34768;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/trash",
    "query": {
      "kind": "places",
      "context_id": "00000000-0000-4000-8000-000000000001"
    }
  },
  "response": {
    "status": 200,
    "body": {
      "block_count": 1,
      "blocks": [],
      "link_count": 1,
      "links": []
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
| `kind` | query | yes | `{"$ref":"#/components/schemas/server_34707"}` |
| `context_id` | query | yes | `{"$ref":"#/components/schemas/server_95"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_TrashController_read`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `!['sections', 'places'].includes(scope.kind)`: `throw new BadRequestException('Invalid trash context.');`
- When `scope.context_id && !/^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i .test(scope.context_id)`: `throw new BadRequestException('Invalid trash context.');`
- When `scope.context_id && !parts.some((part) => part.id === scope.context_id && part.updates[0]?.kind === 'container' && !part.updates[0]?.is_deleted)`: `throw new NotFoundException('Trash context not found.');`
- When `!user_id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/trash/TrashController.ts:17`.

### GET `/stories/{story_id}/trash/counts`

Operation ID: `server_TrashController_counts`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerTrashControllerCountsRequest {
  path: {
    story_id: string;
  };
  query: {
    kind: Server_34707;
    context_id: Server_95;
  };
}

export interface ServerTrashControllerCountsResponse {
  block_count: number;
  link_count: number;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/trash/counts",
    "query": {
      "kind": "places",
      "context_id": "00000000-0000-4000-8000-000000000001"
    }
  },
  "response": {
    "status": 200,
    "body": {
      "block_count": 1,
      "link_count": 1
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
| `kind` | query | yes | `{"$ref":"#/components/schemas/server_34707"}` |
| `context_id` | query | yes | `{"$ref":"#/components/schemas/server_95"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_TrashController_counts`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `!['sections', 'places'].includes(scope.kind)`: `throw new BadRequestException('Invalid trash context.');`
- When `scope.context_id && !/^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i .test(scope.context_id)`: `throw new BadRequestException('Invalid trash context.');`
- When `!user_id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/trash/TrashController.ts:28`.

### POST `/stories/{story_id}/trash/restore`

Operation ID: `server_TrashController_restore`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerTrashControllerRestoreRequest {
  path: {
    story_id: string;
  };
  body: Omit;
}

export interface ServerTrashControllerRestoreResponse {
  block_count: number;
  blocks: Server_34735;
  link_count: number;
  links: Server_34768;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/trash/restore",
    "body": {
      "kind": "places",
      "item_id": "00000000-0000-4000-8000-000000000001",
      "item_kind": "link"
    }
  },
  "response": {
    "status": 201,
    "body": {
      "block_count": 1,
      "blocks": [],
      "link_count": 1,
      "links": []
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

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_TrashController_restore`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!['block', 'link'].includes(input.item_kind)`: `throw new BadRequestException('Invalid deleted item.');`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `!['sections', 'places'].includes(scope.kind)`: `throw new BadRequestException('Invalid trash context.');`
- When `scope.context_id && !/^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i .test(scope.context_id)`: `throw new BadRequestException('Invalid trash context.');`
- When `!entries.some((item) => item.id === scope.item_id)`: `throw new NotFoundException('Deleted item not found in this context.');`
- When `!entries.some((entry) => entry.id === input.item_id)`: `throw new NotFoundException('Deleted item not found in this context.');`
- When `input.kind === 'places'`: `throw new BadRequestException(place_text.connector_unavailable);`
- When `data.connector_target_id`: `throw new BadRequestException(place_text.connector_unavailable);`
- When `!target || target_data.connector_target_id || (target_data.parent_place_id ?? null) === (data.parent_place_id ?? null)`: `throw new BadRequestException(place_text.connector_unavailable);`
- When `!user_id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/trash/TrashController.ts:39`.

## main source profile

Pinned source: `ba4b9b0a848b721283f48c514d67d3c7182f7d26`.

### GET `/stories/{story_id}/trash`

Operation ID: `server_TrashController_read`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerTrashControllerReadRequest {
  path: {
    story_id: string;
  };
  query: {
    kind: Server_34711;
    context_id: Server_95;
  };
}

export interface ServerTrashControllerReadResponse {
  block_count: number;
  blocks: Server_34739;
  link_count: number;
  links: Server_34772;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/trash",
    "query": {
      "kind": "places",
      "context_id": "00000000-0000-4000-8000-000000000001"
    }
  },
  "response": {
    "status": 200,
    "body": {
      "block_count": 1,
      "blocks": [],
      "link_count": 1,
      "links": []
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
| `kind` | query | yes | `{"$ref":"#/components/schemas/server_34711"}` |
| `context_id` | query | yes | `{"$ref":"#/components/schemas/server_95"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_TrashController_read`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `!['sections', 'places'].includes(scope.kind)`: `throw new BadRequestException('Invalid trash context.');`
- When `scope.context_id && !/^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i .test(scope.context_id)`: `throw new BadRequestException('Invalid trash context.');`
- When `scope.context_id && !parts.some((part) => part.id === scope.context_id && part.updates[0]?.kind === 'container' && !part.updates[0]?.is_deleted)`: `throw new NotFoundException('Trash context not found.');`
- When `!user_id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/trash/TrashController.ts:17`.

### GET `/stories/{story_id}/trash/counts`

Operation ID: `server_TrashController_counts`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerTrashControllerCountsRequest {
  path: {
    story_id: string;
  };
  query: {
    kind: Server_34711;
    context_id: Server_95;
  };
}

export interface ServerTrashControllerCountsResponse {
  block_count: number;
  link_count: number;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/trash/counts",
    "query": {
      "kind": "places",
      "context_id": "00000000-0000-4000-8000-000000000001"
    }
  },
  "response": {
    "status": 200,
    "body": {
      "block_count": 1,
      "link_count": 1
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
| `kind` | query | yes | `{"$ref":"#/components/schemas/server_34711"}` |
| `context_id` | query | yes | `{"$ref":"#/components/schemas/server_95"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_TrashController_counts`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `!['sections', 'places'].includes(scope.kind)`: `throw new BadRequestException('Invalid trash context.');`
- When `scope.context_id && !/^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i .test(scope.context_id)`: `throw new BadRequestException('Invalid trash context.');`
- When `!user_id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/trash/TrashController.ts:28`.

### POST `/stories/{story_id}/trash/restore`

Operation ID: `server_TrashController_restore`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerTrashControllerRestoreRequest {
  path: {
    story_id: string;
  };
  body: Omit;
}

export interface ServerTrashControllerRestoreResponse {
  block_count: number;
  blocks: Server_34739;
  link_count: number;
  links: Server_34772;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/trash/restore",
    "body": {
      "kind": "places",
      "item_id": "00000000-0000-4000-8000-000000000001",
      "item_kind": "link"
    }
  },
  "response": {
    "status": 201,
    "body": {
      "block_count": 1,
      "blocks": [],
      "link_count": 1,
      "links": []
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

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_TrashController_restore`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!['block', 'link'].includes(input.item_kind)`: `throw new BadRequestException('Invalid deleted item.');`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `!['sections', 'places'].includes(scope.kind)`: `throw new BadRequestException('Invalid trash context.');`
- When `scope.context_id && !/^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i .test(scope.context_id)`: `throw new BadRequestException('Invalid trash context.');`
- When `!entries.some((item) => item.id === scope.item_id)`: `throw new NotFoundException('Deleted item not found in this context.');`
- When `!entries.some((entry) => entry.id === input.item_id)`: `throw new NotFoundException('Deleted item not found in this context.');`
- When `input.kind === 'places'`: `throw new BadRequestException(place_text.connector_unavailable);`
- When `data.connector_target_id`: `throw new BadRequestException(place_text.connector_unavailable);`
- When `!target || target_data.connector_target_id || (target_data.parent_place_id ?? null) === (data.parent_place_id ?? null)`: `throw new BadRequestException(place_text.connector_unavailable);`
- When `!user_id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/trash/TrashController.ts:39`.

