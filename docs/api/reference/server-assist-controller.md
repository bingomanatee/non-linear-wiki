# Assist

<!-- compatibility-profile -->

> Compatibility reference: these retained controller contracts are not the dedicated native `/v5/` API. Use [native v5](/api/native-v5), [resource catalog](/api/native-resources) and [MCP](/api/mcp) for current authoring. A document schema version does not change an endpoint family.

<!-- /compatibility-profile -->

HTTP contracts for external content clients. Choose the matching source
profile; source availability is separate from deployment. Read
[versioning](../versioning) and [errors](../errors) first.

## compatible source profile

Pinned source: `b0a23791ec265d1b8b6e9d72a355c27ad51ae656`.

### POST `/stories/{story_id}/assist/generate`

Operation ID: `server_AssistController_generate`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerAssistControllerGenerateRequest {
  path: {
    story_id: string;
  };
  body: {
    /**
     * @maxItems 12
     */
    branches?: {
      count: 2 | 3 | 4;
      type: "start" | "middle" | "end";
      kind: string;
    }[];
    /**
     * @minItems 1
     * @maxItems 1
     */
    selected_ids: string[];
    position: {
      x: number;
      y: number;
      [k: string]: unknown;
    };
    request: string;
    tone: string;
    min_sections: number;
    max_sections: number;
    content_size: "short" | "medium" | "long";
  };
}

export interface ServerAssistControllerGenerateResponse {
  usage: AiGenerationUsage;
  draft_id: string;
  sections: Server_21656;
  links: Server_21658;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/assist/generate",
    "body": {
      "selected_ids": [
        "00000000-0000-4000-8000-000000000001"
      ],
      "position": {
        "x": 0,
        "y": 0
      },
      "request": "example",
      "tone": "example",
      "min_sections": 1,
      "max_sections": 1,
      "content_size": "short"
    }
  },
  "response": {
    "status": 201,
    "body": {
      "usage": {
        "charged_credits": 0,
        "input_tokens": 0,
        "output_tokens": 0,
        "remaining_credits": 0,
        "total_tokens": 0,
        "unlimited": false
      },
      "draft_id": "00000000-0000-4000-8000-000000000001",
      "sections": [],
      "links": []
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

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_AssistController_generate`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `assist_request_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!parsed.success`: `throw new BadRequestException(text.invalid);`
- When `ids.length !== 1 || ( source?.kind !== story_section_kinds.section && source?.kind !== story_section_kinds.container )`: `throw new BadRequestException(text.selection);`
- When `!key`: `throw new ServiceUnavailableException( 'Assist requires NON_LINEAR_OPENAI_API_KEY.', );`
- When `input_bytes > assist_provider_defaults.max_input_bytes`: `throw new BadRequestException('Story context is too large for Assist.');`
- When `!response.ok`: `throw await provider_error(response);`
- When `result.status !== 'completed' || !result.usage`: `throw new ServiceUnavailableException('Section generation incomplete.');`
- When `output.some((item) => item.type === 'refusal')`: `throw new ServiceUnavailableException('Section request was declined.');`
- When `cause instanceof ServiceUnavailableException`: `throw cause;`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/assist/AssistController.ts:16`.

### POST `/stories/{story_id}/assist/apply`

Operation ID: `server_AssistController_apply`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerAssistControllerApplyRequest {
  path: {
    story_id: string;
  };
  body: {
    draft_id: string;
    [k: string]: unknown;
  };
}

export interface ServerAssistControllerApplyResponse {
  dependencies?: Server_10323;
  created_section_id?: Server_95;
  play?: StoryPlayContext;
  blocks: Server_8736;
  links: Server_11077;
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
    "path": "/stories/00000000-0000-4000-8000-000000000001/assist/apply",
    "body": {
      "draft_id": "00000000-0000-4000-8000-000000000001"
    }
  },
  "response": {
    "status": 201,
    "body": {
      "blocks": [],
      "links": []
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

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_AssistController_apply`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `typeof draft_id !== 'string' || !/^[0-9a-f-]{36}$/i.test(draft_id)`: `throw new BadRequestException(text.invalid);`
- When `!draft`: `throw new NotFoundException(text.missing);`
- When `Date.now() - draft.created_at.getTime() > 24 * 60 * 60 * 1000`: `throw new BadRequestException(text.expired);`
- When `ids.length !== 1 || ( source?.kind !== story_section_kinds.section && source?.kind !== story_section_kinds.container )`: `throw new BadRequestException(text.selection);`
- When `args.limit !== undefined && (!Number.isInteger(args.limit) || args.limit < 0)`: `throw new TypeError('Version limit must be a non-negative integer.');`
- When `single && !rows.length`: `throw missing();`
- When `single && !result?.count`: `throw missing();`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `scope.kind === 'story' && scope.owner_id !== scope.story_id`: `throw new BadRequestException('Invalid story graph owner.');`
- When `scope.kind === 'chapter' && !await database.part.findFirst({ where: { id: scope.owner_id, story_id: scope.story_id }, select: { id: true }, })`: `throw new NotFoundException('Chapter resource not found.');`
- When `graph.story_id !== scope.story_id || graph.kind !== scope.kind || graph.owner_id !== scope.owner_id || graph.deleted_at`: `throw new NotFoundException('Graph not found.');`
- When `!Number.isFinite(input.position.x) || !Number.isFinite(input.position.y)`: `throw new BadRequestException('Invalid node position.');`
- When `nodes !== new Set([input.source_node_id, input.target_node_id]).size`: `throw new BadRequestException('Connection endpoints must share a graph.');`
- When `after > before && after > cap_mb * storage_bytes_per_mb`: `throw new ForbiddenException(text.cap_reached);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/assist/AssistController.ts:25`.

## main source profile

Pinned source: `ba4b9b0a848b721283f48c514d67d3c7182f7d26`.

### POST `/stories/{story_id}/assist/generate`

Operation ID: `server_AssistController_generate`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerAssistControllerGenerateRequest {
  path: {
    story_id: string;
  };
  body: {
    /**
     * @maxItems 12
     */
    branches?: {
      count: 2 | 3 | 4;
      type: "start" | "middle" | "end";
      kind: string;
    }[];
    /**
     * @minItems 1
     * @maxItems 1
     */
    selected_ids: string[];
    position: {
      x: number;
      y: number;
      [k: string]: unknown;
    };
    request: string;
    tone: string;
    min_sections: number;
    max_sections: number;
    content_size: "short" | "medium" | "long";
  };
}

export interface ServerAssistControllerGenerateResponse {
  usage: AiGenerationUsage;
  draft_id: string;
  sections: Server_21656;
  links: Server_21658;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/assist/generate",
    "body": {
      "selected_ids": [
        "00000000-0000-4000-8000-000000000001"
      ],
      "position": {
        "x": 0,
        "y": 0
      },
      "request": "example",
      "tone": "example",
      "min_sections": 1,
      "max_sections": 1,
      "content_size": "short"
    }
  },
  "response": {
    "status": 201,
    "body": {
      "usage": {
        "charged_credits": 0,
        "input_tokens": 0,
        "output_tokens": 0,
        "remaining_credits": 0,
        "total_tokens": 0,
        "unlimited": false
      },
      "draft_id": "00000000-0000-4000-8000-000000000001",
      "sections": [],
      "links": []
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

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_AssistController_generate`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `assist_request_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!parsed.success`: `throw new BadRequestException(text.invalid);`
- When `ids.length !== 1 || ( source?.kind !== story_section_kinds.section && source?.kind !== story_section_kinds.container )`: `throw new BadRequestException(text.selection);`
- When `!key`: `throw new ServiceUnavailableException( 'Assist requires NON_LINEAR_OPENAI_API_KEY.', );`
- When `input_bytes > assist_provider_defaults.max_input_bytes`: `throw new BadRequestException('Story context is too large for Assist.');`
- When `!response.ok`: `throw await provider_error(response);`
- When `result.status !== 'completed' || !result.usage`: `throw new ServiceUnavailableException('Section generation incomplete.');`
- When `output.some((item) => item.type === 'refusal')`: `throw new ServiceUnavailableException('Section request was declined.');`
- When `cause instanceof ServiceUnavailableException`: `throw cause;`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/assist/AssistController.ts:16`.

### POST `/stories/{story_id}/assist/apply`

Operation ID: `server_AssistController_apply`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerAssistControllerApplyRequest {
  path: {
    story_id: string;
  };
  body: {
    draft_id: string;
    [k: string]: unknown;
  };
}

export interface ServerAssistControllerApplyResponse {
  dependencies?: Server_10323;
  created_section_id?: Server_95;
  play?: StoryPlayContext;
  blocks: Server_8736;
  links: Server_11077;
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
    "path": "/stories/00000000-0000-4000-8000-000000000001/assist/apply",
    "body": {
      "draft_id": "00000000-0000-4000-8000-000000000001"
    }
  },
  "response": {
    "status": 201,
    "body": {
      "blocks": [],
      "links": []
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

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_AssistController_apply`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `typeof draft_id !== 'string' || !/^[0-9a-f-]{36}$/i.test(draft_id)`: `throw new BadRequestException(text.invalid);`
- When `!draft`: `throw new NotFoundException(text.missing);`
- When `Date.now() - draft.created_at.getTime() > 24 * 60 * 60 * 1000`: `throw new BadRequestException(text.expired);`
- When `ids.length !== 1 || ( source?.kind !== story_section_kinds.section && source?.kind !== story_section_kinds.container )`: `throw new BadRequestException(text.selection);`
- When `args.limit !== undefined && (!Number.isInteger(args.limit) || args.limit < 0)`: `throw new TypeError('Version limit must be a non-negative integer.');`
- When `single && !rows.length`: `throw missing();`
- When `single && !result?.count`: `throw missing();`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `scope.kind === 'story' && scope.owner_id !== scope.story_id`: `throw new BadRequestException('Invalid story graph owner.');`
- When `scope.kind === 'chapter' && !await database.part.findFirst({ where: { id: scope.owner_id, story_id: scope.story_id }, select: { id: true }, })`: `throw new NotFoundException('Chapter resource not found.');`
- When `graph.story_id !== scope.story_id || graph.kind !== scope.kind || graph.owner_id !== scope.owner_id || graph.deleted_at`: `throw new NotFoundException('Graph not found.');`
- When `!Number.isFinite(input.position.x) || !Number.isFinite(input.position.y)`: `throw new BadRequestException('Invalid node position.');`
- When `nodes !== new Set([input.source_node_id, input.target_node_id]).size`: `throw new BadRequestException('Connection endpoints must share a graph.');`
- When `after > before && after > cap_mb * storage_bytes_per_mb`: `throw new ForbiddenException(text.cap_reached);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/assist/AssistController.ts:25`.

