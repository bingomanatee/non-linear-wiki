# Conversations

<!-- compatibility-profile -->

> Compatibility reference: these retained controller contracts are not the dedicated native `/v5/` API. Use [native v5](/api/native-v5), [resource catalog](/api/native-resources) and [MCP](/api/mcp) for current authoring. A document schema version does not change an endpoint family.

<!-- /compatibility-profile -->

HTTP contracts for external content clients. Choose the matching source
profile; source availability is separate from deployment. Read
[versioning](../versioning) and [errors](../errors) first.

## compatible source profile

Pinned source: `b0a23791ec265d1b8b6e9d72a355c27ad51ae656`.

### GET `/stories/{story_id}/conversations`

Operation ID: `server_ConversationsController_list`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerConversationsControllerListRequest {
  path: {
    story_id: string;
  };
}

export type ServerConversationsControllerListResponse = {
  id: string;
  story_id: string;
  name: string;
  [k: string]: unknown;
}[];
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/conversations"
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

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_ConversationsController_list`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/conversation/ConversationsController.ts:29`.

### GET `/stories/{story_id}/conversations/play`

Operation ID: `server_ConversationsController_play`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerConversationsControllerPlayRequest {
  path: {
    story_id: string;
  };
  query?: {
    approved_at?: Server_95;
    catalog?: Server_95;
    conversation_id?: Server_95;
  };
}

export interface ServerConversationsControllerPlayResponse {
  identities?: Server_12198;
  configuration?: RelationshipConfiguration;
  avatar_ids?: Server_176;
  relationships?: Server_12203;
  reputations?: Server_12206;
  characters: Server_12209;
  conversations: Server_12210;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/conversations/play"
  },
  "response": {
    "status": 200,
    "body": {
      "characters": [],
      "conversations": []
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
| `approved_at` | query | no | `{"$ref":"#/components/schemas/server_95"}` |
| `catalog` | query | no | `{"$ref":"#/components/schemas/server_95"}` |
| `conversation_id` | query | no | `{"$ref":"#/components/schemas/server_95"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_ConversationsController_play`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/conversation/ConversationsController.ts:37`.

### GET `/stories/{story_id}/conversations/{conversation_id}`

Operation ID: `server_ConversationsController_read`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerConversationsControllerReadRequest {
  path: {
    story_id: string;
    conversation_id: string;
  };
}

export interface ServerConversationsControllerReadResponse {
  links: Server_26093;
  name: string;
  nodes: Server_9800;
  id: string;
  story_id: string;
  dependencies: Server_26155;
  can_undo_layout?: Server_516;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/conversations/00000000-0000-4000-8000-000000000001"
  },
  "response": {
    "status": 200,
    "body": {
      "links": [],
      "name": "Arrival",
      "nodes": [],
      "id": "00000000-0000-4000-8000-000000000001",
      "story_id": "00000000-0000-4000-8000-000000000001",
      "dependencies": {
        "characters": [],
        "conversations": [],
        "embedded_states": [],
        "states": []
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
| `conversation_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_ConversationsController_read`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `conversation_record_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!conversation`: `throw new NotFoundException(text.missing);`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `chapters.length !== ids.length || chapters.some((chapter) => !chapter.updates[0] || chapter.updates[0].is_deleted || chapter.updates[0].kind !== 'section')`: `throw new BadRequestException(text.invalid_chapter);`
- When `row.graph?.deleted_at`: `throw new NotFoundException(text.missing);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/conversation/ConversationsController.ts:51`.

### GET `/stories/{story_id}/conversations/{conversation_id}/layout`

Operation ID: `server_ConversationsController_layout`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerConversationsControllerLayoutRequest {
  path: {
    story_id: string;
    conversation_id: string;
  };
}

export interface ServerConversationsControllerLayoutResponse {
  can_undo: boolean;
  can_redo: boolean;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/conversations/00000000-0000-4000-8000-000000000001/layout"
  },
  "response": {
    "status": 200,
    "body": {
      "can_undo": false,
      "can_redo": false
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
| `conversation_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_ConversationsController_layout`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `conversation_record_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!conversation`: `throw new NotFoundException(text.missing);`
- When `chapters.length !== ids.length || chapters.some((chapter) => !chapter.updates[0] || chapter.updates[0].is_deleted || chapter.updates[0].kind !== 'section')`: `throw new BadRequestException(text.invalid_chapter);`
- When `row.graph?.deleted_at`: `throw new NotFoundException(text.missing);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/conversation/ConversationsController.ts:62`.

### POST `/stories/{story_id}/conversations/{conversation_id}/layout/{direction}`

Operation ID: `server_ConversationsController_restore`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerConversationsControllerRestoreRequest {
  path: {
    story_id: string;
    conversation_id: string;
    direction: string;
  };
}

export interface ServerConversationsControllerRestoreResponse {
  links: Server_26093;
  name: string;
  nodes: Server_9800;
  id: string;
  story_id: string;
  dependencies: Server_26155;
  can_undo_layout?: Server_516;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/conversations/00000000-0000-4000-8000-000000000001/layout/00000000-0000-4000-8000-000000000001"
  },
  "response": {
    "status": 201,
    "body": {
      "links": [],
      "name": "Arrival",
      "nodes": [],
      "id": "00000000-0000-4000-8000-000000000001",
      "story_id": "00000000-0000-4000-8000-000000000001",
      "dependencies": {
        "characters": [],
        "conversations": [],
        "embedded_states": [],
        "states": []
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
| `conversation_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `direction` | path | yes | `{"type":"string"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_ConversationsController_restore`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `conversation_record_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `input.direction !== 'undo' && input.direction !== 'redo'`: `throw new BadRequestException(text.invalid);`
- When `!conversation`: `throw new NotFoundException(text.missing);`
- When `chapters.length !== ids.length || chapters.some((chapter) => !chapter.updates[0] || chapter.updates[0].is_deleted || chapter.updates[0].kind !== 'section')`: `throw new BadRequestException(text.invalid_chapter);`
- When `row.graph?.deleted_at`: `throw new NotFoundException(text.missing);`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!change`: `throw new ConflictException();`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/conversation/ConversationsController.ts:73`.

### POST `/stories/{story_id}/conversations/{conversation_id}/duplicate`

Operation ID: `server_ConversationsController_duplicate`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerConversationsControllerDuplicateRequest {
  path: {
    story_id: string;
    conversation_id: string;
  };
}

export interface ServerConversationsControllerDuplicateResponse {
  links: Server_26093;
  name: string;
  nodes: Server_9800;
  id: string;
  story_id: string;
  dependencies: Server_26155;
  can_undo_layout?: Server_516;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/conversations/00000000-0000-4000-8000-000000000001/duplicate"
  },
  "response": {
    "status": 201,
    "body": {
      "links": [],
      "name": "Arrival",
      "nodes": [],
      "id": "00000000-0000-4000-8000-000000000001",
      "story_id": "00000000-0000-4000-8000-000000000001",
      "dependencies": {
        "characters": [],
        "conversations": [],
        "embedded_states": [],
        "states": []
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
| `conversation_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_ConversationsController_duplicate`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `conversation_record_schema`, `conversation_data_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!conversation`: `throw new NotFoundException(text.missing);`
- When `chapters.length !== ids.length || chapters.some((chapter) => !chapter.updates[0] || chapter.updates[0].is_deleted || chapter.updates[0].kind !== 'section')`: `throw new BadRequestException(text.invalid_chapter);`
- When `row.graph?.deleted_at`: `throw new NotFoundException(text.missing);`
- When `!parsed.success`: `throw new BadRequestException(text.invalid);`
- When `!refreshed`: `throw new BadRequestException(text.invalid);`
- When `character_ids.length`: `throw new BadRequestException(text.invalid_character);`
- When `count !== character_ids.length`: `throw new BadRequestException(text.invalid_character);`
- When `changes.length`: `throw new BadRequestException(text.invalid);`
- When `changes.some(([id, value]) => { const state = states.find((item) => item.id === id); return !state || state.meta || !state.state_values.some((option) => option.id === value || option.numeric_value === value); }) || data.nodes.some((node) => Object.entries(node.state_change_from ?? {}).some(([id, values]) => { const state = states.find((item) => item.id === id); return !Object.hasOwn(node.state_changes ?? {}, id) || !state || values.some((value) => !state.state_values.some((option) => option.id === value)); }))`: `throw new BadRequestException(text.invalid);`
- When `utilities.length`: `throw new BadRequestException(text.invalid);`
- When `!state || state.meta || node.state_change_value_ids?.some((id) => !state.state_values.some((option) => option.id === id)) || data.links.some((link) => link.target === node.id && !state.state_values.some((option) => link.target_handle === 'in:${option.id}' && (node.state_change_value_ids === undefined || node.state_change_value_ids.includes(option.id))))`: `throw new BadRequestException(text.invalid);`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `existing?.deleted_at`: `throw new ConflictException();`
- When `!routing_kinds.has(node.kind)`: `throw new BadRequestException(text.invalid);`; `throw new ConflictException(text.statement_changed);`; `throw new BadRequestException(text.invalid);`
- When `resource`: `throw new BadRequestException(text.invalid);`; `throw new ConflictException(text.statement_changed);`
- When `!resource_data || resource_data.kind !== node.kind`: `throw new BadRequestException(text.invalid);`
- When `!equal(resource_data, content)`: `throw new ConflictException(text.statement_changed);`
- When `previous && !equal(previous, content)`: `throw new ConflictException(text.statement_changed);`
- When `requested_id || old?.part_id`: `throw new BadRequestException(text.invalid);`
- When `part_id && ['condition', 'result'].includes(node.kind)`: `throw new ConflictException(text.statement_changed);`
- When `branch_changes.has(part_id) && branch_changes.get(part_id) !== signature`: `throw new ConflictException(text.statement_changed);`
- When `data.links.some(link => link.source === node.id && (!handles.has(link.source_handle) || link.two_way))`: `throw new Error(text.invalid);`
- When `scope.kind === 'story' && scope.owner_id !== scope.story_id`: `throw new BadRequestException('Invalid story graph owner.');`
- When `scope.kind === 'chapter' && !await database.part.findFirst({ where: { id: scope.owner_id, story_id: scope.story_id }, select: { id: true }, })`: `throw new NotFoundException('Chapter resource not found.');`
- When `graph.story_id !== scope.story_id || graph.kind !== scope.kind || graph.owner_id !== scope.owner_id || graph.deleted_at`: `throw new NotFoundException('Graph not found.');`
- When `targets.some(target => target.story_id !== story_id)`: `throw new NotFoundException();`
- When `input.nodes.some((node) => node.graph_id !== input.graph_id || !Number.isFinite(node.position.x) || !Number.isFinite(node.position.y)) || input.connections.some((link) => link.graph_id !== input.graph_id)`: `throw new BadRequestException('Invalid graph membership or position.');`
- When `ids.size !== input.nodes.length || new Set(input.connections.map((link) => link.id)).size !== input.connections.length || input.connections.some((link) => !ids.has(link.source_node_id) || !ids.has(link.target_node_id))`: `throw new BadRequestException('Invalid graph connections.');`
- When `node.graph_id !== input.graph_id`: `throw new BadRequestException('Node belongs to another graph.');`
- When `link.graph_id !== input.graph_id`: `throw new BadRequestException('Connection belongs to another graph.');`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/conversation/ConversationsController.ts:85`.

### POST `/stories/{story_id}/conversations`

Operation ID: `server_ConversationsController_create`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerConversationsControllerCreateRequest {
  path: {
    story_id: string;
  };
  body: {
    links: {
      one_way_source_handle?: string;
      two_way?: boolean;
      id: string;
      source: string;
      target: string;
      source_handle?: string;
      target_handle?: string;
      traversal?: "normal" | "once" | "else";
      once_key?: string;
    }[];
    name: string;
    nodes: {
      gate_spacing?: number;
      created_at?: string;
      meta_state?: {
        state: Validator_20__Schema0;
        include_other?: boolean;
        branch_value_ids?: string[];
        /**
         * @minItems 2
         */
        inputs: Validator_20__Schema0[];
      } | null;
      state_change_mode?: "multiple" | "single";
      state_change_state_id?: string;
      state_change_value_ids?: string[];
      state_change_from?: {
        [k: string]: string[];
      };
      state_changes?: {
        [k: string]: string | number;
      };
      character_actions?: {
        observer_id: string;
        subject_id: string;
        regard_delta?: number;
        regard_limit?: number;
        once_per_story?: boolean;
        characteristics?: {
          [k: string]: number;
        };
        consequence_id: string;
        establish?: boolean;
        orientation?: -1 | 0 | 1;
        reason?: string;
        significance?: number;
        source: {
          id: string;
          kind: "conversation" | "story";
        };
      }[];
      image_node?: {
        byte_size: number;
        height: number;
        id: string;
        maturity_level?: number;
        name: string;
        url: string;
        width: number;
        [k: string]: unknown;
      } | null;
      chapter_id?: string;
      conversation_id?: string;
      part_id?: string;
      character_id: string | null;
      condition?: {
        source_condition_id?: string;
        source_output_id?: string;
        source_condition_name?: string;
        links: {
          id: string;
          source: string;
          source_handle: string;
          target: string;
          [k: string]: unknown;
        }[];
        nodes: {
          branches: {
            enabled?: boolean;
            unavailable?: boolean;
            id: string;
            label: string;
            numeric_value?: number;
            value?: string | number | boolean;
            [k: string]: unknown;
          }[];
          unavailable?: boolean;
          label_from_state?: boolean;
          image_node?: {
            byte_size: number;
            height: number;
            id: string;
            maturity_level?: number;
            name: string;
            url: string;
            width: number;
            [k: string]: unknown;
          } | null;
          id: string;
          include_other?: boolean;
          kind:
            | "start"
            | "connector"
            | "predicate"
            | "state"
            | "regard"
            | "test"
            | "and"
            | "or"
            | "sum"
            | "exit";
          name: string;
          output_mode?: "gates" | "value";
          position: {
            x: number;
            y: number;
            [k: string]: unknown;
          };
          predicate?: {
            id: string;
            key: string;
            kind:
              "subject" | "trait" | "skill" | "item_quality" | "tag" | "state";
            operator:
              | "="
              | "!="
              | ">"
              | ">="
              | "<"
              | "<="
              | "exists"
              | "!exists"
              | "earned";
            value: string | number | boolean;
            [k: string]: unknown;
          };
          regard?: {
            observer_id: string;
            subject_id: string;
            [k: string]: unknown;
          };
          state_id?: string;
          test_operator?: "=" | "!=" | ">" | ">=" | "<" | "<=";
          [k: string]: unknown;
        }[];
        [k: string]: unknown;
      };
      id: string;
      isNarration?: boolean;
      kind:
        | "avatar_branch"
        | "entry"
        | "statement"
        | "conversation"
        | "chapter"
        | "conversation_link"
        | "condition"
        | "result"
        | "regard_change"
        | "connector"
        | "once"
        | "else"
        | "end"
        | "exit";
      position: {
        x: number;
        y: number;
      };
      text: string;
    }[];
  };
}

export interface ServerConversationsControllerCreateResponse {
  links: Server_26093;
  name: string;
  nodes: Server_9800;
  id: string;
  story_id: string;
  dependencies: Server_26155;
  can_undo_layout?: Server_516;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/conversations",
    "body": {
      "name": "Arrival",
      "links": [
        {
          "id": "00000000-0000-4000-8000-000000000104",
          "source": "00000000-0000-4000-8000-000000000101",
          "target": "00000000-0000-4000-8000-000000000102",
          "source_handle": "responses"
        },
        {
          "id": "00000000-0000-4000-8000-000000000105",
          "source": "00000000-0000-4000-8000-000000000102",
          "target": "00000000-0000-4000-8000-000000000103",
          "source_handle": "responses"
        }
      ],
      "nodes": [
        {
          "id": "00000000-0000-4000-8000-000000000101",
          "kind": "entry",
          "character_id": null,
          "position": {
            "x": 0,
            "y": 0
          },
          "text": ""
        },
        {
          "id": "00000000-0000-4000-8000-000000000102",
          "kind": "statement",
          "character_id": null,
          "isNarration": true,
          "position": {
            "x": 200,
            "y": 0
          },
          "text": "{\"root\":{\"type\":\"root\",\"version\":1,\"format\":\"\",\"indent\":0,\"direction\":null,\"children\":[{\"type\":\"paragraph\",\"version\":1,\"format\":\"\",\"indent\":0,\"direction\":null,\"textFormat\":0,\"textStyle\":\"\",\"children\":[{\"type\":\"text\",\"version\":1,\"text\":\"Welcome to the valley.\",\"detail\":0,\"format\":0,\"mode\":\"normal\",\"style\":\"\"}]}]}}"
        },
        {
          "id": "00000000-0000-4000-8000-000000000103",
          "kind": "end",
          "character_id": null,
          "position": {
            "x": 400,
            "y": 0
          },
          "text": ""
        }
      ]
    }
  },
  "response": {
    "status": 201,
    "body": {
      "links": [],
      "name": "Arrival",
      "nodes": [],
      "id": "00000000-0000-4000-8000-000000000001",
      "story_id": "00000000-0000-4000-8000-000000000001",
      "dependencies": {
        "characters": [],
        "conversations": [],
        "embedded_states": [],
        "states": []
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

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_ConversationsController_create`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `conversation_data_schema`, `conversation_record_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `!parsed.success`: `throw new BadRequestException(text.invalid);`
- When `!refreshed`: `throw new BadRequestException(text.invalid);`
- When `character_ids.length`: `throw new BadRequestException(text.invalid_character);`
- When `count !== character_ids.length`: `throw new BadRequestException(text.invalid_character);`
- When `changes.length`: `throw new BadRequestException(text.invalid);`
- When `changes.some(([id, value]) => { const state = states.find((item) => item.id === id); return !state || state.meta || !state.state_values.some((option) => option.id === value || option.numeric_value === value); }) || data.nodes.some((node) => Object.entries(node.state_change_from ?? {}).some(([id, values]) => { const state = states.find((item) => item.id === id); return !Object.hasOwn(node.state_changes ?? {}, id) || !state || values.some((value) => !state.state_values.some((option) => option.id === value)); }))`: `throw new BadRequestException(text.invalid);`
- When `utilities.length`: `throw new BadRequestException(text.invalid);`
- When `!state || state.meta || node.state_change_value_ids?.some((id) => !state.state_values.some((option) => option.id === id)) || data.links.some((link) => link.target === node.id && !state.state_values.some((option) => link.target_handle === 'in:${option.id}' && (node.state_change_value_ids === undefined || node.state_change_value_ids.includes(option.id))))`: `throw new BadRequestException(text.invalid);`
- When `chapters.length !== ids.length || chapters.some((chapter) => !chapter.updates[0] || chapter.updates[0].is_deleted || chapter.updates[0].kind !== 'section')`: `throw new BadRequestException(text.invalid_chapter);`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `existing?.deleted_at`: `throw new ConflictException();`
- When `!routing_kinds.has(node.kind)`: `throw new BadRequestException(text.invalid);`; `throw new ConflictException(text.statement_changed);`; `throw new BadRequestException(text.invalid);`
- When `resource`: `throw new BadRequestException(text.invalid);`; `throw new ConflictException(text.statement_changed);`
- When `!resource_data || resource_data.kind !== node.kind`: `throw new BadRequestException(text.invalid);`
- When `!equal(resource_data, content)`: `throw new ConflictException(text.statement_changed);`
- When `previous && !equal(previous, content)`: `throw new ConflictException(text.statement_changed);`
- When `requested_id || old?.part_id`: `throw new BadRequestException(text.invalid);`
- When `part_id && ['condition', 'result'].includes(node.kind)`: `throw new ConflictException(text.statement_changed);`
- When `branch_changes.has(part_id) && branch_changes.get(part_id) !== signature`: `throw new ConflictException(text.statement_changed);`
- When `data.links.some(link => link.source === node.id && (!handles.has(link.source_handle) || link.two_way))`: `throw new Error(text.invalid);`
- When `scope.kind === 'story' && scope.owner_id !== scope.story_id`: `throw new BadRequestException('Invalid story graph owner.');`
- When `scope.kind === 'chapter' && !await database.part.findFirst({ where: { id: scope.owner_id, story_id: scope.story_id }, select: { id: true }, })`: `throw new NotFoundException('Chapter resource not found.');`
- When `graph.story_id !== scope.story_id || graph.kind !== scope.kind || graph.owner_id !== scope.owner_id || graph.deleted_at`: `throw new NotFoundException('Graph not found.');`
- When `targets.some(target => target.story_id !== story_id)`: `throw new NotFoundException();`
- When `input.nodes.some((node) => node.graph_id !== input.graph_id || !Number.isFinite(node.position.x) || !Number.isFinite(node.position.y)) || input.connections.some((link) => link.graph_id !== input.graph_id)`: `throw new BadRequestException('Invalid graph membership or position.');`
- When `ids.size !== input.nodes.length || new Set(input.connections.map((link) => link.id)).size !== input.connections.length || input.connections.some((link) => !ids.has(link.source_node_id) || !ids.has(link.target_node_id))`: `throw new BadRequestException('Invalid graph connections.');`
- When `node.graph_id !== input.graph_id`: `throw new BadRequestException('Node belongs to another graph.');`
- When `link.graph_id !== input.graph_id`: `throw new BadRequestException('Connection belongs to another graph.');`
- When `row.graph?.deleted_at`: `throw new NotFoundException(text.missing);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/conversation/ConversationsController.ts:96`.

### PUT `/stories/{story_id}/conversations/{conversation_id}`

Operation ID: `server_ConversationsController_save`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerConversationsControllerSaveRequest {
  path: {
    story_id: string;
    conversation_id: string;
  };
  body: {
    links: {
      one_way_source_handle?: string;
      two_way?: boolean;
      id: string;
      source: string;
      target: string;
      source_handle?: string;
      target_handle?: string;
      traversal?: "normal" | "once" | "else";
      once_key?: string;
    }[];
    name: string;
    nodes: {
      gate_spacing?: number;
      created_at?: string;
      meta_state?: {
        state: Validator_20__Schema0;
        include_other?: boolean;
        branch_value_ids?: string[];
        /**
         * @minItems 2
         */
        inputs: Validator_20__Schema0[];
      } | null;
      state_change_mode?: "multiple" | "single";
      state_change_state_id?: string;
      state_change_value_ids?: string[];
      state_change_from?: {
        [k: string]: string[];
      };
      state_changes?: {
        [k: string]: string | number;
      };
      character_actions?: {
        observer_id: string;
        subject_id: string;
        regard_delta?: number;
        regard_limit?: number;
        once_per_story?: boolean;
        characteristics?: {
          [k: string]: number;
        };
        consequence_id: string;
        establish?: boolean;
        orientation?: -1 | 0 | 1;
        reason?: string;
        significance?: number;
        source: {
          id: string;
          kind: "conversation" | "story";
        };
      }[];
      image_node?: {
        byte_size: number;
        height: number;
        id: string;
        maturity_level?: number;
        name: string;
        url: string;
        width: number;
        [k: string]: unknown;
      } | null;
      chapter_id?: string;
      conversation_id?: string;
      part_id?: string;
      character_id: string | null;
      condition?: {
        source_condition_id?: string;
        source_output_id?: string;
        source_condition_name?: string;
        links: {
          id: string;
          source: string;
          source_handle: string;
          target: string;
          [k: string]: unknown;
        }[];
        nodes: {
          branches: {
            enabled?: boolean;
            unavailable?: boolean;
            id: string;
            label: string;
            numeric_value?: number;
            value?: string | number | boolean;
            [k: string]: unknown;
          }[];
          unavailable?: boolean;
          label_from_state?: boolean;
          image_node?: {
            byte_size: number;
            height: number;
            id: string;
            maturity_level?: number;
            name: string;
            url: string;
            width: number;
            [k: string]: unknown;
          } | null;
          id: string;
          include_other?: boolean;
          kind:
            | "start"
            | "connector"
            | "predicate"
            | "state"
            | "regard"
            | "test"
            | "and"
            | "or"
            | "sum"
            | "exit";
          name: string;
          output_mode?: "gates" | "value";
          position: {
            x: number;
            y: number;
            [k: string]: unknown;
          };
          predicate?: {
            id: string;
            key: string;
            kind:
              "subject" | "trait" | "skill" | "item_quality" | "tag" | "state";
            operator:
              | "="
              | "!="
              | ">"
              | ">="
              | "<"
              | "<="
              | "exists"
              | "!exists"
              | "earned";
            value: string | number | boolean;
            [k: string]: unknown;
          };
          regard?: {
            observer_id: string;
            subject_id: string;
            [k: string]: unknown;
          };
          state_id?: string;
          test_operator?: "=" | "!=" | ">" | ">=" | "<" | "<=";
          [k: string]: unknown;
        }[];
        [k: string]: unknown;
      };
      id: string;
      isNarration?: boolean;
      kind:
        | "avatar_branch"
        | "entry"
        | "statement"
        | "conversation"
        | "chapter"
        | "conversation_link"
        | "condition"
        | "result"
        | "regard_change"
        | "connector"
        | "once"
        | "else"
        | "end"
        | "exit";
      position: {
        x: number;
        y: number;
      };
      text: string;
    }[];
  };
}

export interface ServerConversationsControllerSaveResponse {
  links: Server_26093;
  name: string;
  nodes: Server_9800;
  id: string;
  story_id: string;
  dependencies: Server_26155;
  can_undo_layout?: Server_516;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "PUT",
    "path": "/stories/00000000-0000-4000-8000-000000000001/conversations/00000000-0000-4000-8000-000000000001",
    "body": {
      "name": "Arrival",
      "links": [
        {
          "id": "00000000-0000-4000-8000-000000000104",
          "source": "00000000-0000-4000-8000-000000000101",
          "target": "00000000-0000-4000-8000-000000000102",
          "source_handle": "responses"
        },
        {
          "id": "00000000-0000-4000-8000-000000000105",
          "source": "00000000-0000-4000-8000-000000000102",
          "target": "00000000-0000-4000-8000-000000000103",
          "source_handle": "responses"
        }
      ],
      "nodes": [
        {
          "id": "00000000-0000-4000-8000-000000000101",
          "kind": "entry",
          "character_id": null,
          "position": {
            "x": 0,
            "y": 0
          },
          "text": ""
        },
        {
          "id": "00000000-0000-4000-8000-000000000102",
          "kind": "statement",
          "character_id": null,
          "isNarration": true,
          "position": {
            "x": 200,
            "y": 0
          },
          "text": "{\"root\":{\"type\":\"root\",\"version\":1,\"format\":\"\",\"indent\":0,\"direction\":null,\"children\":[{\"type\":\"paragraph\",\"version\":1,\"format\":\"\",\"indent\":0,\"direction\":null,\"textFormat\":0,\"textStyle\":\"\",\"children\":[{\"type\":\"text\",\"version\":1,\"text\":\"Welcome to the valley.\",\"detail\":0,\"format\":0,\"mode\":\"normal\",\"style\":\"\"}]}]}}"
        },
        {
          "id": "00000000-0000-4000-8000-000000000103",
          "kind": "end",
          "character_id": null,
          "position": {
            "x": 400,
            "y": 0
          },
          "text": ""
        }
      ]
    }
  },
  "response": {
    "status": 200,
    "body": {
      "links": [],
      "name": "Arrival",
      "nodes": [],
      "id": "00000000-0000-4000-8000-000000000001",
      "story_id": "00000000-0000-4000-8000-000000000001",
      "dependencies": {
        "characters": [],
        "conversations": [],
        "embedded_states": [],
        "states": []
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
| `conversation_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_ConversationsController_save`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `conversation_record_schema`, `conversation_data_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!conversation`: `throw new NotFoundException(text.missing);`
- When `chapters.length !== ids.length || chapters.some((chapter) => !chapter.updates[0] || chapter.updates[0].is_deleted || chapter.updates[0].kind !== 'section')`: `throw new BadRequestException(text.invalid_chapter);`
- When `row.graph?.deleted_at`: `throw new NotFoundException(text.missing);`
- When `!parsed.success`: `throw new BadRequestException(text.invalid);`
- When `!refreshed`: `throw new BadRequestException(text.invalid);`
- When `character_ids.length`: `throw new BadRequestException(text.invalid_character);`
- When `count !== character_ids.length`: `throw new BadRequestException(text.invalid_character);`
- When `changes.length`: `throw new BadRequestException(text.invalid);`
- When `changes.some(([id, value]) => { const state = states.find((item) => item.id === id); return !state || state.meta || !state.state_values.some((option) => option.id === value || option.numeric_value === value); }) || data.nodes.some((node) => Object.entries(node.state_change_from ?? {}).some(([id, values]) => { const state = states.find((item) => item.id === id); return !Object.hasOwn(node.state_changes ?? {}, id) || !state || values.some((value) => !state.state_values.some((option) => option.id === value)); }))`: `throw new BadRequestException(text.invalid);`
- When `utilities.length`: `throw new BadRequestException(text.invalid);`
- When `!state || state.meta || node.state_change_value_ids?.some((id) => !state.state_values.some((option) => option.id === id)) || data.links.some((link) => link.target === node.id && !state.state_values.some((option) => link.target_handle === 'in:${option.id}' && (node.state_change_value_ids === undefined || node.state_change_value_ids.includes(option.id))))`: `throw new BadRequestException(text.invalid);`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `existing?.deleted_at`: `throw new ConflictException();`
- When `!routing_kinds.has(node.kind)`: `throw new BadRequestException(text.invalid);`; `throw new ConflictException(text.statement_changed);`; `throw new BadRequestException(text.invalid);`
- When `resource`: `throw new BadRequestException(text.invalid);`; `throw new ConflictException(text.statement_changed);`
- When `!resource_data || resource_data.kind !== node.kind`: `throw new BadRequestException(text.invalid);`
- When `!equal(resource_data, content)`: `throw new ConflictException(text.statement_changed);`
- When `previous && !equal(previous, content)`: `throw new ConflictException(text.statement_changed);`
- When `requested_id || old?.part_id`: `throw new BadRequestException(text.invalid);`
- When `part_id && ['condition', 'result'].includes(node.kind)`: `throw new ConflictException(text.statement_changed);`
- When `branch_changes.has(part_id) && branch_changes.get(part_id) !== signature`: `throw new ConflictException(text.statement_changed);`
- When `data.links.some(link => link.source === node.id && (!handles.has(link.source_handle) || link.two_way))`: `throw new Error(text.invalid);`
- When `scope.kind === 'story' && scope.owner_id !== scope.story_id`: `throw new BadRequestException('Invalid story graph owner.');`
- When `scope.kind === 'chapter' && !await database.part.findFirst({ where: { id: scope.owner_id, story_id: scope.story_id }, select: { id: true }, })`: `throw new NotFoundException('Chapter resource not found.');`
- When `graph.story_id !== scope.story_id || graph.kind !== scope.kind || graph.owner_id !== scope.owner_id || graph.deleted_at`: `throw new NotFoundException('Graph not found.');`
- When `targets.some(target => target.story_id !== story_id)`: `throw new NotFoundException();`
- When `input.nodes.some((node) => node.graph_id !== input.graph_id || !Number.isFinite(node.position.x) || !Number.isFinite(node.position.y)) || input.connections.some((link) => link.graph_id !== input.graph_id)`: `throw new BadRequestException('Invalid graph membership or position.');`
- When `ids.size !== input.nodes.length || new Set(input.connections.map((link) => link.id)).size !== input.connections.length || input.connections.some((link) => !ids.has(link.source_node_id) || !ids.has(link.target_node_id))`: `throw new BadRequestException('Invalid graph connections.');`
- When `node.graph_id !== input.graph_id`: `throw new BadRequestException('Node belongs to another graph.');`
- When `link.graph_id !== input.graph_id`: `throw new BadRequestException('Connection belongs to another graph.');`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/conversation/ConversationsController.ts:107`.

### GET `/stories/{story_id}/conversations/{conversation_id}/nodes/{node_id}/text`

Operation ID: `server_ConversationsController_read_statement`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerConversationsControllerReadStatementRequest {
  path: {
    story_id: string;
    conversation_id: string;
    node_id: string;
  };
}

export interface ServerConversationsControllerReadStatementResponse {
  text: string;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/conversations/00000000-0000-4000-8000-000000000001/nodes/00000000-0000-4000-8000-000000000001/text"
  },
  "response": {
    "status": 200,
    "body": {
      "text": "{\"root\":{\"type\":\"root\",\"version\":1,\"format\":\"\",\"indent\":0,\"direction\":null,\"children\":[{\"type\":\"paragraph\",\"version\":1,\"format\":\"\",\"indent\":0,\"direction\":null,\"textFormat\":0,\"textStyle\":\"\",\"children\":[{\"type\":\"text\",\"version\":1,\"text\":\"Welcome to the valley.\",\"detail\":0,\"format\":0,\"mode\":\"normal\",\"style\":\"\"}]}]}}"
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
| `conversation_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `node_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_ConversationsController_read_statement`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `conversation_record_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!node`: `throw new NotFoundException(text.missing);`
- When `!conversation`: `throw new NotFoundException(text.missing);`
- When `chapters.length !== ids.length || chapters.some((chapter) => !chapter.updates[0] || chapter.updates[0].is_deleted || chapter.updates[0].kind !== 'section')`: `throw new BadRequestException(text.invalid_chapter);`
- When `row.graph?.deleted_at`: `throw new NotFoundException(text.missing);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/conversation/ConversationsController.ts:119`.

### PUT `/stories/{story_id}/conversations/{conversation_id}/nodes/{node_id}/text`

Operation ID: `server_ConversationsController_save_statement`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerConversationsControllerSaveStatementRequest {
  path: {
    story_id: string;
    conversation_id: string;
    node_id: string;
  };
  body: StatementTextInput;
}

export interface ServerConversationsControllerSaveStatementResponse {
  text: string;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "PUT",
    "path": "/stories/00000000-0000-4000-8000-000000000001/conversations/00000000-0000-4000-8000-000000000001/nodes/00000000-0000-4000-8000-000000000001/text",
    "body": {
      "expected_text": "example",
      "text": "{\"root\":{\"type\":\"root\",\"version\":1,\"format\":\"\",\"indent\":0,\"direction\":null,\"children\":[{\"type\":\"paragraph\",\"version\":1,\"format\":\"\",\"indent\":0,\"direction\":null,\"textFormat\":0,\"textStyle\":\"\",\"children\":[{\"type\":\"text\",\"version\":1,\"text\":\"Welcome to the valley.\",\"detail\":0,\"format\":0,\"mode\":\"normal\",\"style\":\"\"}]}]}}"
    }
  },
  "response": {
    "status": 200,
    "body": {
      "text": "{\"root\":{\"type\":\"root\",\"version\":1,\"format\":\"\",\"indent\":0,\"direction\":null,\"children\":[{\"type\":\"paragraph\",\"version\":1,\"format\":\"\",\"indent\":0,\"direction\":null,\"textFormat\":0,\"textStyle\":\"\",\"children\":[{\"type\":\"text\",\"version\":1,\"text\":\"Welcome to the valley.\",\"detail\":0,\"format\":0,\"mode\":\"normal\",\"style\":\"\"}]}]}}"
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
| `conversation_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `node_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_ConversationsController_save_statement`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `conversation_data_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!patch || typeof patch.text !== 'string' || typeof patch.expected_text !== 'string'`: `throw new BadRequestException(text.invalid);`
- When `!placement || placement.deleted_at || placement.type !== 'statement' || !placement.part_id`: `throw new NotFoundException(text.missing);`
- When `!conversation || !node`: `throw new NotFoundException(text.missing);`
- When `node.text !== patch.expected_text`: `throw new ConflictException(text.statement_changed);`
- When `!parsed.success`: `throw new BadRequestException(text.invalid);`
- When `existing?.deleted_at`: `throw new ConflictException();`
- When `!routing_kinds.has(node.kind)`: `throw new BadRequestException(text.invalid);`; `throw new ConflictException(text.statement_changed);`; `throw new BadRequestException(text.invalid);`
- When `resource`: `throw new BadRequestException(text.invalid);`; `throw new ConflictException(text.statement_changed);`
- When `!resource_data || resource_data.kind !== node.kind`: `throw new BadRequestException(text.invalid);`
- When `!equal(resource_data, content)`: `throw new ConflictException(text.statement_changed);`
- When `previous && !equal(previous, content)`: `throw new ConflictException(text.statement_changed);`
- When `requested_id || old?.part_id`: `throw new BadRequestException(text.invalid);`
- When `part_id && ['condition', 'result'].includes(node.kind)`: `throw new ConflictException(text.statement_changed);`
- When `branch_changes.has(part_id) && branch_changes.get(part_id) !== signature`: `throw new ConflictException(text.statement_changed);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/conversation/ConversationsController.ts:131`.

### DELETE `/stories/{story_id}/conversations/{conversation_id}`

Operation ID: `server_ConversationsController_remove`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerConversationsControllerRemoveRequest {
  path: {
    story_id: string;
    conversation_id: string;
  };
}

export interface ServerConversationsControllerRemoveResponse {
  id: string;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "DELETE",
    "path": "/stories/00000000-0000-4000-8000-000000000001/conversations/00000000-0000-4000-8000-000000000001"
  },
  "response": {
    "status": 200,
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



Uses the [record concurrency contract](../concurrency).

**Parameters**

| Name | Location | Required | Schema |
| --- | --- | --- | --- |
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `conversation_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_ConversationsController_remove`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `conversation_record_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `placements.length`: `throw new BadRequestException(text.in_use);`
- When `!conversation`: `throw new NotFoundException(text.missing);`
- When `chapters.length !== ids.length || chapters.some((chapter) => !chapter.updates[0] || chapter.updates[0].is_deleted || chapter.updates[0].kind !== 'section')`: `throw new BadRequestException(text.invalid_chapter);`
- When `row.graph?.deleted_at`: `throw new NotFoundException(text.missing);`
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

Source: `apps/server/src/stories/conversation/ConversationsController.ts:144`.

## main source profile

Pinned source: `ba4b9b0a848b721283f48c514d67d3c7182f7d26`.

### GET `/stories/{story_id}/conversations`

Operation ID: `server_ConversationsController_list`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerConversationsControllerListRequest {
  path: {
    story_id: string;
  };
}

export type ServerConversationsControllerListResponse = {
  id: string;
  story_id: string;
  name: string;
  [k: string]: unknown;
}[];
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/conversations"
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

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_ConversationsController_list`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/conversation/ConversationsController.ts:29`.

### GET `/stories/{story_id}/conversations/play`

Operation ID: `server_ConversationsController_play`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerConversationsControllerPlayRequest {
  path: {
    story_id: string;
  };
  query?: {
    approved_at?: Server_95;
    catalog?: Server_95;
    conversation_id?: Server_95;
  };
}

export interface ServerConversationsControllerPlayResponse {
  identities?: Server_12198;
  configuration?: RelationshipConfiguration;
  avatar_ids?: Server_176;
  relationships?: Server_12203;
  reputations?: Server_12206;
  characters: Server_12209;
  conversations: Server_12210;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/conversations/play"
  },
  "response": {
    "status": 200,
    "body": {
      "characters": [],
      "conversations": []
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
| `approved_at` | query | no | `{"$ref":"#/components/schemas/server_95"}` |
| `catalog` | query | no | `{"$ref":"#/components/schemas/server_95"}` |
| `conversation_id` | query | no | `{"$ref":"#/components/schemas/server_95"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_ConversationsController_play`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/conversation/ConversationsController.ts:37`.

### GET `/stories/{story_id}/conversations/{conversation_id}`

Operation ID: `server_ConversationsController_read`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerConversationsControllerReadRequest {
  path: {
    story_id: string;
    conversation_id: string;
  };
}

export interface ServerConversationsControllerReadResponse {
  links: Server_26093;
  name: string;
  nodes: Server_9800;
  id: string;
  story_id: string;
  dependencies: Server_26155;
  can_undo_layout?: Server_516;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/conversations/00000000-0000-4000-8000-000000000001"
  },
  "response": {
    "status": 200,
    "body": {
      "links": [],
      "name": "Arrival",
      "nodes": [],
      "id": "00000000-0000-4000-8000-000000000001",
      "story_id": "00000000-0000-4000-8000-000000000001",
      "dependencies": {
        "characters": [],
        "conversations": [],
        "embedded_states": [],
        "states": []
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
| `conversation_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_ConversationsController_read`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `conversation_record_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!conversation`: `throw new NotFoundException(text.missing);`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `chapters.length !== ids.length || chapters.some((chapter) => !chapter.updates[0] || chapter.updates[0].is_deleted || chapter.updates[0].kind !== 'section')`: `throw new BadRequestException(text.invalid_chapter);`
- When `row.graph?.deleted_at`: `throw new NotFoundException(text.missing);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/conversation/ConversationsController.ts:51`.

### GET `/stories/{story_id}/conversations/{conversation_id}/layout`

Operation ID: `server_ConversationsController_layout`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerConversationsControllerLayoutRequest {
  path: {
    story_id: string;
    conversation_id: string;
  };
}

export interface ServerConversationsControllerLayoutResponse {
  can_undo: boolean;
  can_redo: boolean;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/conversations/00000000-0000-4000-8000-000000000001/layout"
  },
  "response": {
    "status": 200,
    "body": {
      "can_undo": false,
      "can_redo": false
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
| `conversation_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_ConversationsController_layout`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `conversation_record_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!conversation`: `throw new NotFoundException(text.missing);`
- When `chapters.length !== ids.length || chapters.some((chapter) => !chapter.updates[0] || chapter.updates[0].is_deleted || chapter.updates[0].kind !== 'section')`: `throw new BadRequestException(text.invalid_chapter);`
- When `row.graph?.deleted_at`: `throw new NotFoundException(text.missing);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/conversation/ConversationsController.ts:62`.

### POST `/stories/{story_id}/conversations/{conversation_id}/layout/{direction}`

Operation ID: `server_ConversationsController_restore`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerConversationsControllerRestoreRequest {
  path: {
    story_id: string;
    conversation_id: string;
    direction: string;
  };
}

export interface ServerConversationsControllerRestoreResponse {
  links: Server_26093;
  name: string;
  nodes: Server_9800;
  id: string;
  story_id: string;
  dependencies: Server_26155;
  can_undo_layout?: Server_516;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/conversations/00000000-0000-4000-8000-000000000001/layout/00000000-0000-4000-8000-000000000001"
  },
  "response": {
    "status": 201,
    "body": {
      "links": [],
      "name": "Arrival",
      "nodes": [],
      "id": "00000000-0000-4000-8000-000000000001",
      "story_id": "00000000-0000-4000-8000-000000000001",
      "dependencies": {
        "characters": [],
        "conversations": [],
        "embedded_states": [],
        "states": []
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
| `conversation_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `direction` | path | yes | `{"type":"string"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_ConversationsController_restore`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `conversation_record_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `input.direction !== 'undo' && input.direction !== 'redo'`: `throw new BadRequestException(text.invalid);`
- When `!conversation`: `throw new NotFoundException(text.missing);`
- When `chapters.length !== ids.length || chapters.some((chapter) => !chapter.updates[0] || chapter.updates[0].is_deleted || chapter.updates[0].kind !== 'section')`: `throw new BadRequestException(text.invalid_chapter);`
- When `row.graph?.deleted_at`: `throw new NotFoundException(text.missing);`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!change`: `throw new ConflictException();`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/conversation/ConversationsController.ts:73`.

### POST `/stories/{story_id}/conversations/{conversation_id}/duplicate`

Operation ID: `server_ConversationsController_duplicate`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerConversationsControllerDuplicateRequest {
  path: {
    story_id: string;
    conversation_id: string;
  };
}

export interface ServerConversationsControllerDuplicateResponse {
  links: Server_26093;
  name: string;
  nodes: Server_9800;
  id: string;
  story_id: string;
  dependencies: Server_26155;
  can_undo_layout?: Server_516;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/conversations/00000000-0000-4000-8000-000000000001/duplicate"
  },
  "response": {
    "status": 201,
    "body": {
      "links": [],
      "name": "Arrival",
      "nodes": [],
      "id": "00000000-0000-4000-8000-000000000001",
      "story_id": "00000000-0000-4000-8000-000000000001",
      "dependencies": {
        "characters": [],
        "conversations": [],
        "embedded_states": [],
        "states": []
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
| `conversation_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_ConversationsController_duplicate`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `conversation_record_schema`, `conversation_data_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!conversation`: `throw new NotFoundException(text.missing);`
- When `chapters.length !== ids.length || chapters.some((chapter) => !chapter.updates[0] || chapter.updates[0].is_deleted || chapter.updates[0].kind !== 'section')`: `throw new BadRequestException(text.invalid_chapter);`
- When `row.graph?.deleted_at`: `throw new NotFoundException(text.missing);`
- When `!parsed.success`: `throw new BadRequestException(text.invalid);`
- When `!refreshed`: `throw new BadRequestException(text.invalid);`
- When `character_ids.length`: `throw new BadRequestException(text.invalid_character);`
- When `count !== character_ids.length`: `throw new BadRequestException(text.invalid_character);`
- When `changes.length`: `throw new BadRequestException(text.invalid);`
- When `changes.some(([id, value]) => { const state = states.find((item) => item.id === id); return !state || state.meta || !state.state_values.some((option) => option.id === value || option.numeric_value === value); }) || data.nodes.some((node) => Object.entries(node.state_change_from ?? {}).some(([id, values]) => { const state = states.find((item) => item.id === id); return !Object.hasOwn(node.state_changes ?? {}, id) || !state || values.some((value) => !state.state_values.some((option) => option.id === value)); }))`: `throw new BadRequestException(text.invalid);`
- When `utilities.length`: `throw new BadRequestException(text.invalid);`
- When `!state || state.meta || node.state_change_value_ids?.some((id) => !state.state_values.some((option) => option.id === id)) || data.links.some((link) => link.target === node.id && !state.state_values.some((option) => link.target_handle === 'in:${option.id}' && (node.state_change_value_ids === undefined || node.state_change_value_ids.includes(option.id))))`: `throw new BadRequestException(text.invalid);`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `existing?.deleted_at`: `throw new ConflictException();`
- When `!routing_kinds.has(node.kind)`: `throw new BadRequestException(text.invalid);`; `throw new ConflictException(text.statement_changed);`; `throw new BadRequestException(text.invalid);`
- When `resource`: `throw new BadRequestException(text.invalid);`; `throw new ConflictException(text.statement_changed);`
- When `!resource_data || resource_data.kind !== node.kind`: `throw new BadRequestException(text.invalid);`
- When `!equal(resource_data, content)`: `throw new ConflictException(text.statement_changed);`
- When `previous && !equal(previous, content)`: `throw new ConflictException(text.statement_changed);`
- When `requested_id || old?.part_id`: `throw new BadRequestException(text.invalid);`
- When `part_id && ['condition', 'result'].includes(node.kind)`: `throw new ConflictException(text.statement_changed);`
- When `branch_changes.has(part_id) && branch_changes.get(part_id) !== signature`: `throw new ConflictException(text.statement_changed);`
- When `data.links.some(link => link.source === node.id && (!handles.has(link.source_handle) || link.two_way))`: `throw new Error(text.invalid);`
- When `scope.kind === 'story' && scope.owner_id !== scope.story_id`: `throw new BadRequestException('Invalid story graph owner.');`
- When `scope.kind === 'chapter' && !await database.part.findFirst({ where: { id: scope.owner_id, story_id: scope.story_id }, select: { id: true }, })`: `throw new NotFoundException('Chapter resource not found.');`
- When `graph.story_id !== scope.story_id || graph.kind !== scope.kind || graph.owner_id !== scope.owner_id || graph.deleted_at`: `throw new NotFoundException('Graph not found.');`
- When `targets.some(target => target.story_id !== story_id)`: `throw new NotFoundException();`
- When `input.nodes.some((node) => node.graph_id !== input.graph_id || !Number.isFinite(node.position.x) || !Number.isFinite(node.position.y)) || input.connections.some((link) => link.graph_id !== input.graph_id)`: `throw new BadRequestException('Invalid graph membership or position.');`
- When `ids.size !== input.nodes.length || new Set(input.connections.map((link) => link.id)).size !== input.connections.length || input.connections.some((link) => !ids.has(link.source_node_id) || !ids.has(link.target_node_id))`: `throw new BadRequestException('Invalid graph connections.');`
- When `node.graph_id !== input.graph_id`: `throw new BadRequestException('Node belongs to another graph.');`
- When `link.graph_id !== input.graph_id`: `throw new BadRequestException('Connection belongs to another graph.');`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/conversation/ConversationsController.ts:85`.

### POST `/stories/{story_id}/conversations`

Operation ID: `server_ConversationsController_create`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerConversationsControllerCreateRequest {
  path: {
    story_id: string;
  };
  body: {
    links: {
      one_way_source_handle?: string;
      two_way?: boolean;
      id: string;
      source: string;
      target: string;
      source_handle?: string;
      target_handle?: string;
      traversal?: "normal" | "once" | "else";
      once_key?: string;
    }[];
    name: string;
    nodes: {
      gate_spacing?: number;
      created_at?: string;
      meta_state?: {
        state: Validator_20__Schema0;
        include_other?: boolean;
        branch_value_ids?: string[];
        /**
         * @minItems 2
         */
        inputs: Validator_20__Schema0[];
      } | null;
      state_change_mode?: "multiple" | "single";
      state_change_state_id?: string;
      state_change_value_ids?: string[];
      state_change_from?: {
        [k: string]: string[];
      };
      state_changes?: {
        [k: string]: string | number;
      };
      character_actions?: {
        observer_id: string;
        subject_id: string;
        regard_delta?: number;
        regard_limit?: number;
        once_per_story?: boolean;
        characteristics?: {
          [k: string]: number;
        };
        consequence_id: string;
        establish?: boolean;
        orientation?: -1 | 0 | 1;
        reason?: string;
        significance?: number;
        source: {
          id: string;
          kind: "conversation" | "story";
        };
      }[];
      image_node?: {
        byte_size: number;
        height: number;
        id: string;
        maturity_level?: number;
        name: string;
        url: string;
        width: number;
        [k: string]: unknown;
      } | null;
      chapter_id?: string;
      conversation_id?: string;
      part_id?: string;
      character_id: string | null;
      condition?: {
        source_condition_id?: string;
        source_output_id?: string;
        source_condition_name?: string;
        links: {
          id: string;
          source: string;
          source_handle: string;
          target: string;
          [k: string]: unknown;
        }[];
        nodes: {
          branches: {
            enabled?: boolean;
            unavailable?: boolean;
            id: string;
            label: string;
            numeric_value?: number;
            value?: string | number | boolean;
            [k: string]: unknown;
          }[];
          unavailable?: boolean;
          label_from_state?: boolean;
          image_node?: {
            byte_size: number;
            height: number;
            id: string;
            maturity_level?: number;
            name: string;
            url: string;
            width: number;
            [k: string]: unknown;
          } | null;
          id: string;
          include_other?: boolean;
          kind:
            | "start"
            | "connector"
            | "predicate"
            | "state"
            | "regard"
            | "test"
            | "and"
            | "or"
            | "sum"
            | "exit";
          name: string;
          output_mode?: "gates" | "value";
          position: {
            x: number;
            y: number;
            [k: string]: unknown;
          };
          predicate?: {
            id: string;
            key: string;
            kind:
              "subject" | "trait" | "skill" | "item_quality" | "tag" | "state";
            operator:
              | "="
              | "!="
              | ">"
              | ">="
              | "<"
              | "<="
              | "exists"
              | "!exists"
              | "earned";
            value: string | number | boolean;
            [k: string]: unknown;
          };
          regard?: {
            observer_id: string;
            subject_id: string;
            [k: string]: unknown;
          };
          state_id?: string;
          test_operator?: "=" | "!=" | ">" | ">=" | "<" | "<=";
          [k: string]: unknown;
        }[];
        [k: string]: unknown;
      };
      id: string;
      isNarration?: boolean;
      kind:
        | "avatar_branch"
        | "entry"
        | "statement"
        | "conversation"
        | "chapter"
        | "conversation_link"
        | "condition"
        | "result"
        | "regard_change"
        | "connector"
        | "once"
        | "else"
        | "end"
        | "exit";
      position: {
        x: number;
        y: number;
      };
      text: string;
    }[];
  };
}

export interface ServerConversationsControllerCreateResponse {
  links: Server_26093;
  name: string;
  nodes: Server_9800;
  id: string;
  story_id: string;
  dependencies: Server_26155;
  can_undo_layout?: Server_516;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/conversations",
    "body": {
      "name": "Arrival",
      "links": [
        {
          "id": "00000000-0000-4000-8000-000000000104",
          "source": "00000000-0000-4000-8000-000000000101",
          "target": "00000000-0000-4000-8000-000000000102",
          "source_handle": "responses"
        },
        {
          "id": "00000000-0000-4000-8000-000000000105",
          "source": "00000000-0000-4000-8000-000000000102",
          "target": "00000000-0000-4000-8000-000000000103",
          "source_handle": "responses"
        }
      ],
      "nodes": [
        {
          "id": "00000000-0000-4000-8000-000000000101",
          "kind": "entry",
          "character_id": null,
          "position": {
            "x": 0,
            "y": 0
          },
          "text": ""
        },
        {
          "id": "00000000-0000-4000-8000-000000000102",
          "kind": "statement",
          "character_id": null,
          "isNarration": true,
          "position": {
            "x": 200,
            "y": 0
          },
          "text": "{\"root\":{\"type\":\"root\",\"version\":1,\"format\":\"\",\"indent\":0,\"direction\":null,\"children\":[{\"type\":\"paragraph\",\"version\":1,\"format\":\"\",\"indent\":0,\"direction\":null,\"textFormat\":0,\"textStyle\":\"\",\"children\":[{\"type\":\"text\",\"version\":1,\"text\":\"Welcome to the valley.\",\"detail\":0,\"format\":0,\"mode\":\"normal\",\"style\":\"\"}]}]}}"
        },
        {
          "id": "00000000-0000-4000-8000-000000000103",
          "kind": "end",
          "character_id": null,
          "position": {
            "x": 400,
            "y": 0
          },
          "text": ""
        }
      ]
    }
  },
  "response": {
    "status": 201,
    "body": {
      "links": [],
      "name": "Arrival",
      "nodes": [],
      "id": "00000000-0000-4000-8000-000000000001",
      "story_id": "00000000-0000-4000-8000-000000000001",
      "dependencies": {
        "characters": [],
        "conversations": [],
        "embedded_states": [],
        "states": []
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

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_ConversationsController_create`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `conversation_data_schema`, `conversation_record_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `!parsed.success`: `throw new BadRequestException(text.invalid);`
- When `!refreshed`: `throw new BadRequestException(text.invalid);`
- When `character_ids.length`: `throw new BadRequestException(text.invalid_character);`
- When `count !== character_ids.length`: `throw new BadRequestException(text.invalid_character);`
- When `changes.length`: `throw new BadRequestException(text.invalid);`
- When `changes.some(([id, value]) => { const state = states.find((item) => item.id === id); return !state || state.meta || !state.state_values.some((option) => option.id === value || option.numeric_value === value); }) || data.nodes.some((node) => Object.entries(node.state_change_from ?? {}).some(([id, values]) => { const state = states.find((item) => item.id === id); return !Object.hasOwn(node.state_changes ?? {}, id) || !state || values.some((value) => !state.state_values.some((option) => option.id === value)); }))`: `throw new BadRequestException(text.invalid);`
- When `utilities.length`: `throw new BadRequestException(text.invalid);`
- When `!state || state.meta || node.state_change_value_ids?.some((id) => !state.state_values.some((option) => option.id === id)) || data.links.some((link) => link.target === node.id && !state.state_values.some((option) => link.target_handle === 'in:${option.id}' && (node.state_change_value_ids === undefined || node.state_change_value_ids.includes(option.id))))`: `throw new BadRequestException(text.invalid);`
- When `chapters.length !== ids.length || chapters.some((chapter) => !chapter.updates[0] || chapter.updates[0].is_deleted || chapter.updates[0].kind !== 'section')`: `throw new BadRequestException(text.invalid_chapter);`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `existing?.deleted_at`: `throw new ConflictException();`
- When `!routing_kinds.has(node.kind)`: `throw new BadRequestException(text.invalid);`; `throw new ConflictException(text.statement_changed);`; `throw new BadRequestException(text.invalid);`
- When `resource`: `throw new BadRequestException(text.invalid);`; `throw new ConflictException(text.statement_changed);`
- When `!resource_data || resource_data.kind !== node.kind`: `throw new BadRequestException(text.invalid);`
- When `!equal(resource_data, content)`: `throw new ConflictException(text.statement_changed);`
- When `previous && !equal(previous, content)`: `throw new ConflictException(text.statement_changed);`
- When `requested_id || old?.part_id`: `throw new BadRequestException(text.invalid);`
- When `part_id && ['condition', 'result'].includes(node.kind)`: `throw new ConflictException(text.statement_changed);`
- When `branch_changes.has(part_id) && branch_changes.get(part_id) !== signature`: `throw new ConflictException(text.statement_changed);`
- When `data.links.some(link => link.source === node.id && (!handles.has(link.source_handle) || link.two_way))`: `throw new Error(text.invalid);`
- When `scope.kind === 'story' && scope.owner_id !== scope.story_id`: `throw new BadRequestException('Invalid story graph owner.');`
- When `scope.kind === 'chapter' && !await database.part.findFirst({ where: { id: scope.owner_id, story_id: scope.story_id }, select: { id: true }, })`: `throw new NotFoundException('Chapter resource not found.');`
- When `graph.story_id !== scope.story_id || graph.kind !== scope.kind || graph.owner_id !== scope.owner_id || graph.deleted_at`: `throw new NotFoundException('Graph not found.');`
- When `targets.some(target => target.story_id !== story_id)`: `throw new NotFoundException();`
- When `input.nodes.some((node) => node.graph_id !== input.graph_id || !Number.isFinite(node.position.x) || !Number.isFinite(node.position.y)) || input.connections.some((link) => link.graph_id !== input.graph_id)`: `throw new BadRequestException('Invalid graph membership or position.');`
- When `ids.size !== input.nodes.length || new Set(input.connections.map((link) => link.id)).size !== input.connections.length || input.connections.some((link) => !ids.has(link.source_node_id) || !ids.has(link.target_node_id))`: `throw new BadRequestException('Invalid graph connections.');`
- When `node.graph_id !== input.graph_id`: `throw new BadRequestException('Node belongs to another graph.');`
- When `link.graph_id !== input.graph_id`: `throw new BadRequestException('Connection belongs to another graph.');`
- When `row.graph?.deleted_at`: `throw new NotFoundException(text.missing);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/conversation/ConversationsController.ts:96`.

### PUT `/stories/{story_id}/conversations/{conversation_id}`

Operation ID: `server_ConversationsController_save`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerConversationsControllerSaveRequest {
  path: {
    story_id: string;
    conversation_id: string;
  };
  body: {
    links: {
      one_way_source_handle?: string;
      two_way?: boolean;
      id: string;
      source: string;
      target: string;
      source_handle?: string;
      target_handle?: string;
      traversal?: "normal" | "once" | "else";
      once_key?: string;
    }[];
    name: string;
    nodes: {
      gate_spacing?: number;
      created_at?: string;
      meta_state?: {
        state: Validator_20__Schema0;
        include_other?: boolean;
        branch_value_ids?: string[];
        /**
         * @minItems 2
         */
        inputs: Validator_20__Schema0[];
      } | null;
      state_change_mode?: "multiple" | "single";
      state_change_state_id?: string;
      state_change_value_ids?: string[];
      state_change_from?: {
        [k: string]: string[];
      };
      state_changes?: {
        [k: string]: string | number;
      };
      character_actions?: {
        observer_id: string;
        subject_id: string;
        regard_delta?: number;
        regard_limit?: number;
        once_per_story?: boolean;
        characteristics?: {
          [k: string]: number;
        };
        consequence_id: string;
        establish?: boolean;
        orientation?: -1 | 0 | 1;
        reason?: string;
        significance?: number;
        source: {
          id: string;
          kind: "conversation" | "story";
        };
      }[];
      image_node?: {
        byte_size: number;
        height: number;
        id: string;
        maturity_level?: number;
        name: string;
        url: string;
        width: number;
        [k: string]: unknown;
      } | null;
      chapter_id?: string;
      conversation_id?: string;
      part_id?: string;
      character_id: string | null;
      condition?: {
        source_condition_id?: string;
        source_output_id?: string;
        source_condition_name?: string;
        links: {
          id: string;
          source: string;
          source_handle: string;
          target: string;
          [k: string]: unknown;
        }[];
        nodes: {
          branches: {
            enabled?: boolean;
            unavailable?: boolean;
            id: string;
            label: string;
            numeric_value?: number;
            value?: string | number | boolean;
            [k: string]: unknown;
          }[];
          unavailable?: boolean;
          label_from_state?: boolean;
          image_node?: {
            byte_size: number;
            height: number;
            id: string;
            maturity_level?: number;
            name: string;
            url: string;
            width: number;
            [k: string]: unknown;
          } | null;
          id: string;
          include_other?: boolean;
          kind:
            | "start"
            | "connector"
            | "predicate"
            | "state"
            | "regard"
            | "test"
            | "and"
            | "or"
            | "sum"
            | "exit";
          name: string;
          output_mode?: "gates" | "value";
          position: {
            x: number;
            y: number;
            [k: string]: unknown;
          };
          predicate?: {
            id: string;
            key: string;
            kind:
              "subject" | "trait" | "skill" | "item_quality" | "tag" | "state";
            operator:
              | "="
              | "!="
              | ">"
              | ">="
              | "<"
              | "<="
              | "exists"
              | "!exists"
              | "earned";
            value: string | number | boolean;
            [k: string]: unknown;
          };
          regard?: {
            observer_id: string;
            subject_id: string;
            [k: string]: unknown;
          };
          state_id?: string;
          test_operator?: "=" | "!=" | ">" | ">=" | "<" | "<=";
          [k: string]: unknown;
        }[];
        [k: string]: unknown;
      };
      id: string;
      isNarration?: boolean;
      kind:
        | "avatar_branch"
        | "entry"
        | "statement"
        | "conversation"
        | "chapter"
        | "conversation_link"
        | "condition"
        | "result"
        | "regard_change"
        | "connector"
        | "once"
        | "else"
        | "end"
        | "exit";
      position: {
        x: number;
        y: number;
      };
      text: string;
    }[];
  };
}

export interface ServerConversationsControllerSaveResponse {
  links: Server_26093;
  name: string;
  nodes: Server_9800;
  id: string;
  story_id: string;
  dependencies: Server_26155;
  can_undo_layout?: Server_516;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "PUT",
    "path": "/stories/00000000-0000-4000-8000-000000000001/conversations/00000000-0000-4000-8000-000000000001",
    "body": {
      "name": "Arrival",
      "links": [
        {
          "id": "00000000-0000-4000-8000-000000000104",
          "source": "00000000-0000-4000-8000-000000000101",
          "target": "00000000-0000-4000-8000-000000000102",
          "source_handle": "responses"
        },
        {
          "id": "00000000-0000-4000-8000-000000000105",
          "source": "00000000-0000-4000-8000-000000000102",
          "target": "00000000-0000-4000-8000-000000000103",
          "source_handle": "responses"
        }
      ],
      "nodes": [
        {
          "id": "00000000-0000-4000-8000-000000000101",
          "kind": "entry",
          "character_id": null,
          "position": {
            "x": 0,
            "y": 0
          },
          "text": ""
        },
        {
          "id": "00000000-0000-4000-8000-000000000102",
          "kind": "statement",
          "character_id": null,
          "isNarration": true,
          "position": {
            "x": 200,
            "y": 0
          },
          "text": "{\"root\":{\"type\":\"root\",\"version\":1,\"format\":\"\",\"indent\":0,\"direction\":null,\"children\":[{\"type\":\"paragraph\",\"version\":1,\"format\":\"\",\"indent\":0,\"direction\":null,\"textFormat\":0,\"textStyle\":\"\",\"children\":[{\"type\":\"text\",\"version\":1,\"text\":\"Welcome to the valley.\",\"detail\":0,\"format\":0,\"mode\":\"normal\",\"style\":\"\"}]}]}}"
        },
        {
          "id": "00000000-0000-4000-8000-000000000103",
          "kind": "end",
          "character_id": null,
          "position": {
            "x": 400,
            "y": 0
          },
          "text": ""
        }
      ]
    }
  },
  "response": {
    "status": 200,
    "body": {
      "links": [],
      "name": "Arrival",
      "nodes": [],
      "id": "00000000-0000-4000-8000-000000000001",
      "story_id": "00000000-0000-4000-8000-000000000001",
      "dependencies": {
        "characters": [],
        "conversations": [],
        "embedded_states": [],
        "states": []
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
| `conversation_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_ConversationsController_save`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `conversation_record_schema`, `conversation_data_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!conversation`: `throw new NotFoundException(text.missing);`
- When `chapters.length !== ids.length || chapters.some((chapter) => !chapter.updates[0] || chapter.updates[0].is_deleted || chapter.updates[0].kind !== 'section')`: `throw new BadRequestException(text.invalid_chapter);`
- When `row.graph?.deleted_at`: `throw new NotFoundException(text.missing);`
- When `!parsed.success`: `throw new BadRequestException(text.invalid);`
- When `!refreshed`: `throw new BadRequestException(text.invalid);`
- When `character_ids.length`: `throw new BadRequestException(text.invalid_character);`
- When `count !== character_ids.length`: `throw new BadRequestException(text.invalid_character);`
- When `changes.length`: `throw new BadRequestException(text.invalid);`
- When `changes.some(([id, value]) => { const state = states.find((item) => item.id === id); return !state || state.meta || !state.state_values.some((option) => option.id === value || option.numeric_value === value); }) || data.nodes.some((node) => Object.entries(node.state_change_from ?? {}).some(([id, values]) => { const state = states.find((item) => item.id === id); return !Object.hasOwn(node.state_changes ?? {}, id) || !state || values.some((value) => !state.state_values.some((option) => option.id === value)); }))`: `throw new BadRequestException(text.invalid);`
- When `utilities.length`: `throw new BadRequestException(text.invalid);`
- When `!state || state.meta || node.state_change_value_ids?.some((id) => !state.state_values.some((option) => option.id === id)) || data.links.some((link) => link.target === node.id && !state.state_values.some((option) => link.target_handle === 'in:${option.id}' && (node.state_change_value_ids === undefined || node.state_change_value_ids.includes(option.id))))`: `throw new BadRequestException(text.invalid);`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `existing?.deleted_at`: `throw new ConflictException();`
- When `!routing_kinds.has(node.kind)`: `throw new BadRequestException(text.invalid);`; `throw new ConflictException(text.statement_changed);`; `throw new BadRequestException(text.invalid);`
- When `resource`: `throw new BadRequestException(text.invalid);`; `throw new ConflictException(text.statement_changed);`
- When `!resource_data || resource_data.kind !== node.kind`: `throw new BadRequestException(text.invalid);`
- When `!equal(resource_data, content)`: `throw new ConflictException(text.statement_changed);`
- When `previous && !equal(previous, content)`: `throw new ConflictException(text.statement_changed);`
- When `requested_id || old?.part_id`: `throw new BadRequestException(text.invalid);`
- When `part_id && ['condition', 'result'].includes(node.kind)`: `throw new ConflictException(text.statement_changed);`
- When `branch_changes.has(part_id) && branch_changes.get(part_id) !== signature`: `throw new ConflictException(text.statement_changed);`
- When `data.links.some(link => link.source === node.id && (!handles.has(link.source_handle) || link.two_way))`: `throw new Error(text.invalid);`
- When `scope.kind === 'story' && scope.owner_id !== scope.story_id`: `throw new BadRequestException('Invalid story graph owner.');`
- When `scope.kind === 'chapter' && !await database.part.findFirst({ where: { id: scope.owner_id, story_id: scope.story_id }, select: { id: true }, })`: `throw new NotFoundException('Chapter resource not found.');`
- When `graph.story_id !== scope.story_id || graph.kind !== scope.kind || graph.owner_id !== scope.owner_id || graph.deleted_at`: `throw new NotFoundException('Graph not found.');`
- When `targets.some(target => target.story_id !== story_id)`: `throw new NotFoundException();`
- When `input.nodes.some((node) => node.graph_id !== input.graph_id || !Number.isFinite(node.position.x) || !Number.isFinite(node.position.y)) || input.connections.some((link) => link.graph_id !== input.graph_id)`: `throw new BadRequestException('Invalid graph membership or position.');`
- When `ids.size !== input.nodes.length || new Set(input.connections.map((link) => link.id)).size !== input.connections.length || input.connections.some((link) => !ids.has(link.source_node_id) || !ids.has(link.target_node_id))`: `throw new BadRequestException('Invalid graph connections.');`
- When `node.graph_id !== input.graph_id`: `throw new BadRequestException('Node belongs to another graph.');`
- When `link.graph_id !== input.graph_id`: `throw new BadRequestException('Connection belongs to another graph.');`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/conversation/ConversationsController.ts:107`.

### GET `/stories/{story_id}/conversations/{conversation_id}/nodes/{node_id}/text`

Operation ID: `server_ConversationsController_read_statement`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerConversationsControllerReadStatementRequest {
  path: {
    story_id: string;
    conversation_id: string;
    node_id: string;
  };
}

export interface ServerConversationsControllerReadStatementResponse {
  text: string;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/conversations/00000000-0000-4000-8000-000000000001/nodes/00000000-0000-4000-8000-000000000001/text"
  },
  "response": {
    "status": 200,
    "body": {
      "text": "{\"root\":{\"type\":\"root\",\"version\":1,\"format\":\"\",\"indent\":0,\"direction\":null,\"children\":[{\"type\":\"paragraph\",\"version\":1,\"format\":\"\",\"indent\":0,\"direction\":null,\"textFormat\":0,\"textStyle\":\"\",\"children\":[{\"type\":\"text\",\"version\":1,\"text\":\"Welcome to the valley.\",\"detail\":0,\"format\":0,\"mode\":\"normal\",\"style\":\"\"}]}]}}"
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
| `conversation_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `node_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_ConversationsController_read_statement`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `conversation_record_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!node`: `throw new NotFoundException(text.missing);`
- When `!conversation`: `throw new NotFoundException(text.missing);`
- When `chapters.length !== ids.length || chapters.some((chapter) => !chapter.updates[0] || chapter.updates[0].is_deleted || chapter.updates[0].kind !== 'section')`: `throw new BadRequestException(text.invalid_chapter);`
- When `row.graph?.deleted_at`: `throw new NotFoundException(text.missing);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/conversation/ConversationsController.ts:119`.

### PUT `/stories/{story_id}/conversations/{conversation_id}/nodes/{node_id}/text`

Operation ID: `server_ConversationsController_save_statement`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerConversationsControllerSaveStatementRequest {
  path: {
    story_id: string;
    conversation_id: string;
    node_id: string;
  };
  body: StatementTextInput;
}

export interface ServerConversationsControllerSaveStatementResponse {
  text: string;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "PUT",
    "path": "/stories/00000000-0000-4000-8000-000000000001/conversations/00000000-0000-4000-8000-000000000001/nodes/00000000-0000-4000-8000-000000000001/text",
    "body": {
      "expected_text": "example",
      "text": "{\"root\":{\"type\":\"root\",\"version\":1,\"format\":\"\",\"indent\":0,\"direction\":null,\"children\":[{\"type\":\"paragraph\",\"version\":1,\"format\":\"\",\"indent\":0,\"direction\":null,\"textFormat\":0,\"textStyle\":\"\",\"children\":[{\"type\":\"text\",\"version\":1,\"text\":\"Welcome to the valley.\",\"detail\":0,\"format\":0,\"mode\":\"normal\",\"style\":\"\"}]}]}}"
    }
  },
  "response": {
    "status": 200,
    "body": {
      "text": "{\"root\":{\"type\":\"root\",\"version\":1,\"format\":\"\",\"indent\":0,\"direction\":null,\"children\":[{\"type\":\"paragraph\",\"version\":1,\"format\":\"\",\"indent\":0,\"direction\":null,\"textFormat\":0,\"textStyle\":\"\",\"children\":[{\"type\":\"text\",\"version\":1,\"text\":\"Welcome to the valley.\",\"detail\":0,\"format\":0,\"mode\":\"normal\",\"style\":\"\"}]}]}}"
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
| `conversation_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `node_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_ConversationsController_save_statement`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `conversation_data_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!patch || typeof patch.text !== 'string' || typeof patch.expected_text !== 'string'`: `throw new BadRequestException(text.invalid);`
- When `!placement || placement.deleted_at || placement.type !== 'statement' || !placement.part_id`: `throw new NotFoundException(text.missing);`
- When `!conversation || !node`: `throw new NotFoundException(text.missing);`
- When `node.text !== patch.expected_text`: `throw new ConflictException(text.statement_changed);`
- When `!parsed.success`: `throw new BadRequestException(text.invalid);`
- When `existing?.deleted_at`: `throw new ConflictException();`
- When `!routing_kinds.has(node.kind)`: `throw new BadRequestException(text.invalid);`; `throw new ConflictException(text.statement_changed);`; `throw new BadRequestException(text.invalid);`
- When `resource`: `throw new BadRequestException(text.invalid);`; `throw new ConflictException(text.statement_changed);`
- When `!resource_data || resource_data.kind !== node.kind`: `throw new BadRequestException(text.invalid);`
- When `!equal(resource_data, content)`: `throw new ConflictException(text.statement_changed);`
- When `previous && !equal(previous, content)`: `throw new ConflictException(text.statement_changed);`
- When `requested_id || old?.part_id`: `throw new BadRequestException(text.invalid);`
- When `part_id && ['condition', 'result'].includes(node.kind)`: `throw new ConflictException(text.statement_changed);`
- When `branch_changes.has(part_id) && branch_changes.get(part_id) !== signature`: `throw new ConflictException(text.statement_changed);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/conversation/ConversationsController.ts:131`.

### DELETE `/stories/{story_id}/conversations/{conversation_id}`

Operation ID: `server_ConversationsController_remove`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerConversationsControllerRemoveRequest {
  path: {
    story_id: string;
    conversation_id: string;
  };
}

export interface ServerConversationsControllerRemoveResponse {
  id: string;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "DELETE",
    "path": "/stories/00000000-0000-4000-8000-000000000001/conversations/00000000-0000-4000-8000-000000000001"
  },
  "response": {
    "status": 200,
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



Uses the [record concurrency contract](../concurrency).

**Parameters**

| Name | Location | Required | Schema |
| --- | --- | --- | --- |
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `conversation_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_ConversationsController_remove`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `conversation_record_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `placements.length`: `throw new BadRequestException(text.in_use);`
- When `!conversation`: `throw new NotFoundException(text.missing);`
- When `chapters.length !== ids.length || chapters.some((chapter) => !chapter.updates[0] || chapter.updates[0].is_deleted || chapter.updates[0].kind !== 'section')`: `throw new BadRequestException(text.invalid_chapter);`
- When `row.graph?.deleted_at`: `throw new NotFoundException(text.missing);`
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

Source: `apps/server/src/stories/conversation/ConversationsController.ts:144`.

