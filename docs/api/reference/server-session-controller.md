# Session

<!-- compatibility-profile -->

> Compatibility reference: these retained controller contracts are not the dedicated native `/v5/` API. Use [native v5](/api/native-v5), [resource catalog](/api/native-resources) and [MCP](/api/mcp) for current authoring. A document schema version does not change an endpoint family.

<!-- /compatibility-profile -->

HTTP contracts for external content clients. Choose the matching source
profile; source availability is separate from deployment. Read
[versioning](../versioning) and [errors](../errors) first.

## compatible source profile

Pinned source: `b0a23791ec265d1b8b6e9d72a355c27ad51ae656`.

### POST `/stories/{story_id}/playthroughs/{id}/context`

Operation ID: `server_SessionController_command`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerSessionControllerCommandRequest {
  path: {
    story_id: string;
    id: string;
  };
  body: {
    avatar_id?: string;
    checkpoint_id: string;
    command_id: string;
    conversation_id?: string;
    entry_index?: number;
    kind: "resume" | "choose" | "conversation" | "avatar" | "note";
    note?: {
      page_id: string;
      value: string;
    };
    option_id?: string;
    playthrough_number: number;
  };
}

export interface ServerSessionControllerCommandResponse {
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/playthroughs/00000000-0000-4000-8000-000000000001/context",
    "body": {
      "checkpoint_id": "00000000-0000-4000-8000-000000000001",
      "command_id": "00000000-0000-4000-8000-000000000001",
      "kind": "resume",
      "playthrough_number": 1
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
| `id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_SessionController_command`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `session_command_schema`, `relationship_catalog_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!parsed.success`: `throw new BadRequestException(text.invalid);`
- When `record.playthrough_number !== command.playthrough_number || (!duplicate && record.checkpoint_id !== command.checkpoint_id)`: `throw new ConflictException(text.conflict);`
- When `!duplicate`: `throw new ConflictException(text.conflict);`
- When `!saved.count`: `throw new ConflictException(text.conflict);`
- When `!record`: `throw new NotFoundException(text.missing);`
- When `command.kind === 'avatar'`: `throw new BadRequestException(text.invalid);`
- When `p.avatar_id || !avatars.some(row => row.id === command.avatar_id)`: `throw new BadRequestException(text.invalid);`
- When `avatars.length > 1 && !p.avatar_id`: `throw new BadRequestException(text.invalid);`
- When `command.kind !== 'resume'`: `throw new BadRequestException(text.invalid);`
- When `command.kind === 'choose'`: `throw new BadRequestException(text.invalid);`; `throw new BadRequestException(text.invalid);`; `throw new BadRequestException(text.invalid);`
- When `!round_trip`: `throw new BadRequestException(text.invalid);`
- When `!played?.complete`: `throw new BadRequestException(text.invalid);`
- When `block?.kind === 'conversation' && !round_trip`: `throw new BadRequestException(text.invalid);`
- When `!played?.complete || played.node_id !== command.option_id`: `throw new BadRequestException(text.invalid);`
- When `!command.option_id`: `throw new BadRequestException(text.invalid);`
- When `command.kind === 'conversation'`: `throw new BadRequestException(text.invalid);`; `throw new BadRequestException(text.invalid);`
- When `!page || index < p.page_start`: `throw new BadRequestException(text.invalid);`
- When `page.kind !== 'conversation' || id !== (page.conversation_id ?? page.id)`: `throw new BadRequestException(text.invalid);`
- When `!await conversation_reference({ id, index, raw: content?.editor_state, runtime: input })`: `throw new BadRequestException(text.invalid);`
- When `command.kind === 'note'`: `throw new BadRequestException(text.invalid);`
- When `!note || !note_block`: `throw new BadRequestException(text.invalid);`
- When `error instanceof Error`: `throw new BadRequestException(error.message);`
- When `!source`: `throw new BadRequestException(text.invalid);`
- When `!previous || advance`: `throw new BadRequestException(text.invalid);`; `throw new BadRequestException(text.invalid);`
- When `!node_id`: `throw new BadRequestException(text.invalid);`
- When `previous && !conversation_responses({ ...context, node_id: previous.node_id, traversed_links: previous.traversed_links, used_once: previous.used_once, }).some(node => node.id === node_id)`: `throw new BadRequestException(text.invalid);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/playthrough/execution/SessionController.ts:12`.

### GET `/stories/{story_id}/playthroughs/{id}/context/history/{entry_index}`

Operation ID: `server_SessionController_history`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerSessionControllerHistoryRequest {
  path: {
    story_id: string;
    id: string;
    entry_index: string;
  };
}

export interface ServerSessionControllerHistoryResponse {
  content: Server_14098;
  conversations: Server_15210ConversationsByKey;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/playthroughs/00000000-0000-4000-8000-000000000001/context/history/00000000-0000-4000-8000-000000000001"
  },
  "response": {
    "status": 200,
    "body": {
      "content": {
        "editor_state": "{\"root\":{\"type\":\"root\",\"version\":1,\"format\":\"\",\"indent\":0,\"direction\":null,\"children\":[{\"type\":\"paragraph\",\"version\":1,\"format\":\"\",\"indent\":0,\"direction\":null,\"textFormat\":0,\"textStyle\":\"\",\"children\":[{\"type\":\"text\",\"version\":1,\"text\":\"Welcome to the valley.\",\"detail\":0,\"format\":0,\"mode\":\"normal\",\"style\":\"\"}]}]}}",
        "root_id": "00000000-0000-4000-8000-000000000001",
        "root_title": "Arrival"
      },
      "conversations": {}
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
| `id` | path | yes | `{"type":"string","format":"uuid"}` |
| `entry_index` | path | yes | `{"type":"string"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_SessionController_history`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!Number.isInteger(index) || !entry`: `throw new NotFoundException(text.missing);`
- When `!record`: `throw new NotFoundException(text.missing);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/playthrough/execution/SessionController.ts:18`.

## main source profile

Pinned source: `ba4b9b0a848b721283f48c514d67d3c7182f7d26`.

### POST `/stories/{story_id}/playthroughs/{id}/context`

Operation ID: `server_SessionController_command`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerSessionControllerCommandRequest {
  path: {
    story_id: string;
    id: string;
  };
  body: {
    avatar_id?: string;
    checkpoint_id: string;
    command_id: string;
    conversation_id?: string;
    entry_index?: number;
    kind: "resume" | "choose" | "conversation" | "avatar" | "note";
    note?: {
      page_id: string;
      value: string;
    };
    option_id?: string;
    playthrough_number: number;
  };
}

export interface ServerSessionControllerCommandResponse {
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/playthroughs/00000000-0000-4000-8000-000000000001/context",
    "body": {
      "checkpoint_id": "00000000-0000-4000-8000-000000000001",
      "command_id": "00000000-0000-4000-8000-000000000001",
      "kind": "resume",
      "playthrough_number": 1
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
| `id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_SessionController_command`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `session_command_schema`, `relationship_catalog_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!parsed.success`: `throw new BadRequestException(text.invalid);`
- When `record.playthrough_number !== command.playthrough_number || (!duplicate && record.checkpoint_id !== command.checkpoint_id)`: `throw new ConflictException(text.conflict);`
- When `!duplicate`: `throw new ConflictException(text.conflict);`
- When `!saved.count`: `throw new ConflictException(text.conflict);`
- When `!record`: `throw new NotFoundException(text.missing);`
- When `command.kind === 'avatar'`: `throw new BadRequestException(text.invalid);`
- When `p.avatar_id || !avatars.some(row => row.id === command.avatar_id)`: `throw new BadRequestException(text.invalid);`
- When `avatars.length > 1 && !p.avatar_id`: `throw new BadRequestException(text.invalid);`
- When `command.kind !== 'resume'`: `throw new BadRequestException(text.invalid);`
- When `command.kind === 'choose'`: `throw new BadRequestException(text.invalid);`; `throw new BadRequestException(text.invalid);`; `throw new BadRequestException(text.invalid);`
- When `!round_trip`: `throw new BadRequestException(text.invalid);`
- When `!played?.complete`: `throw new BadRequestException(text.invalid);`
- When `block?.kind === 'conversation' && !round_trip`: `throw new BadRequestException(text.invalid);`
- When `!played?.complete || played.node_id !== command.option_id`: `throw new BadRequestException(text.invalid);`
- When `!command.option_id`: `throw new BadRequestException(text.invalid);`
- When `command.kind === 'conversation'`: `throw new BadRequestException(text.invalid);`; `throw new BadRequestException(text.invalid);`
- When `!page || index < p.page_start`: `throw new BadRequestException(text.invalid);`
- When `page.kind !== 'conversation' || id !== (page.conversation_id ?? page.id)`: `throw new BadRequestException(text.invalid);`
- When `!await conversation_reference({ id, index, raw: content?.editor_state, runtime: input })`: `throw new BadRequestException(text.invalid);`
- When `command.kind === 'note'`: `throw new BadRequestException(text.invalid);`
- When `!note || !note_block`: `throw new BadRequestException(text.invalid);`
- When `error instanceof Error`: `throw new BadRequestException(error.message);`
- When `!source`: `throw new BadRequestException(text.invalid);`
- When `!previous || advance`: `throw new BadRequestException(text.invalid);`; `throw new BadRequestException(text.invalid);`
- When `!node_id`: `throw new BadRequestException(text.invalid);`
- When `previous && !conversation_responses({ ...context, node_id: previous.node_id, traversed_links: previous.traversed_links, used_once: previous.used_once, }).some(node => node.id === node_id)`: `throw new BadRequestException(text.invalid);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/playthrough/execution/SessionController.ts:12`.

### GET `/stories/{story_id}/playthroughs/{id}/context/history/{entry_index}`

Operation ID: `server_SessionController_history`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerSessionControllerHistoryRequest {
  path: {
    story_id: string;
    id: string;
    entry_index: string;
  };
}

export interface ServerSessionControllerHistoryResponse {
  content: Server_14098;
  conversations: Server_15210ConversationsByKey;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/playthroughs/00000000-0000-4000-8000-000000000001/context/history/00000000-0000-4000-8000-000000000001"
  },
  "response": {
    "status": 200,
    "body": {
      "content": {
        "editor_state": "{\"root\":{\"type\":\"root\",\"version\":1,\"format\":\"\",\"indent\":0,\"direction\":null,\"children\":[{\"type\":\"paragraph\",\"version\":1,\"format\":\"\",\"indent\":0,\"direction\":null,\"textFormat\":0,\"textStyle\":\"\",\"children\":[{\"type\":\"text\",\"version\":1,\"text\":\"Welcome to the valley.\",\"detail\":0,\"format\":0,\"mode\":\"normal\",\"style\":\"\"}]}]}}",
        "root_id": "00000000-0000-4000-8000-000000000001",
        "root_title": "Arrival"
      },
      "conversations": {}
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
| `id` | path | yes | `{"type":"string","format":"uuid"}` |
| `entry_index` | path | yes | `{"type":"string"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_SessionController_history`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!Number.isInteger(index) || !entry`: `throw new NotFoundException(text.missing);`
- When `!record`: `throw new NotFoundException(text.missing);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/playthrough/execution/SessionController.ts:18`.

