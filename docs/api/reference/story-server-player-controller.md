# Player (story service)

<!-- compatibility-profile -->

> Compatibility reference: these retained controller contracts are not the dedicated native `/v5/` API. Use [native v5](/api/native-v5), [resource catalog](/api/native-resources) and [MCP](/api/mcp) for current authoring. A document schema version does not change an endpoint family.

<!-- /compatibility-profile -->

HTTP contracts for external content clients. Choose the matching source
profile; source availability is separate from deployment. Read
[versioning](../versioning) and [errors](../errors) first.

## compatible source profile

Pinned source: `b0a23791ec265d1b8b6e9d72a355c27ad51ae656`.

### GET `/story/{story_id}/user/{user_id}`

Operation ID: `story-server_PlayerController_read`.

Signed-in story-service session and story authorization.

**TypeScript request and response**

```ts
export interface StoryServerPlayerControllerReadRequest {
  path: {
    story_id: string;
    user_id: string;
  };
  query?: {
    /**
     * Clamped to 5 for content, 12 for history.
     */
    count?: number;
    from?: number;
    prefetch?: "1";
  };
  headers?: {
    "If-Match"?: string;
  };
}

export interface StoryServerPlayerControllerReadResponse {
  session?: PlayerSnapshot;
  content: StoryServer_294;
  count: number;
  from: number;
  next_from: StoryServer_89;
  story_title: string;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/story/00000000-0000-4000-8000-000000000001/user/00000000-0000-4000-8000-000000000001"
  },
  "response": {
    "status": 200,
    "body": {
      "content": [],
      "count": 1,
      "from": 0,
      "next_from": 0,
      "story_title": "Arrival"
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
| `story_id` | path | yes | `{"type":"string"}` |
| `user_id` | path | yes | `{"type":"string"}` |
| `count` | query | no | `{"type":"integer","minimum":1,"default":5,"description":"Clamped to 5 for content, 12 for history."}` |
| `from` | query | no | `{"type":"integer","minimum":0,"default":0}` |
| `prefetch` | query | no | `{"type":"string","enum":["1"]}` |
| `If-Match` | header | no | `{"type":"string"}` |

Query object schema:

```json
{
  "title": "Record",
  "type": "object",
  "properties": {},
  "additionalProperties": {
    "description": "Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.",
    "x-typescript": "unknown"
  }
}
```

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `story-server_PlayerController_read`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `user.id !== user_id`: `fail("403", "forbidden")`
- When `!value || typeof value !== 'object' || Array.isArray(value)`: `fail("422", "invalid_document")`
- When `context.origin && !this.config.origins.includes(context.origin)`: `fail("403", "forbidden")`
- When `mode === 'advance' && (typeof input.choice !== 'string' || !input.choice || input.choice.length > 256)`: `fail("422", "choice_required")`
- When `mode !== 'advance' && input.choice !== undefined`: `fail("422", "invalid_choice")`
- When `mode === 'command' && !valid_session_command(input.command)`: `fail("422", "invalid_command")`
- When `!/^\d+$/.test(String(value)) || !Number.isSafeInteger(Number(value))`: `fail("400", "invalid_pagination")`
- When `!count || (!history && from > page_limits.offset)`: `fail("400", "invalid_pagination")`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/story-server/src/player/PlayerController.ts:22`.

### POST `/story/{story_id}/user/{user_id}`

Operation ID: `story-server_PlayerController_advance`.

Signed-in story-service session and story authorization.

**TypeScript request and response**

```ts
export interface StoryServerPlayerControllerAdvanceRequest {
  path: {
    story_id: string;
    user_id: string;
  };
  query?: {
    /**
     * Clamped to 5 for content, 12 for history.
     */
    count?: number;
    from?: number;
    prefetch?: "1";
  };
  headers?: {
    "If-Match"?: string;
  };
  body: {
    choice: string;
  };
}

export interface StoryServerPlayerControllerAdvanceResponse {
  session?: PlayerSnapshot;
  content: StoryServer_294;
  count: number;
  from: number;
  next_from: StoryServer_89;
  story_title: string;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/story/00000000-0000-4000-8000-000000000001/user/00000000-0000-4000-8000-000000000001",
    "body": {
      "choice": "example"
    }
  },
  "response": {
    "status": 201,
    "body": {
      "content": [],
      "count": 1,
      "from": 0,
      "next_from": 0,
      "story_title": "Arrival"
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
| `story_id` | path | yes | `{"type":"string"}` |
| `user_id` | path | yes | `{"type":"string"}` |
| `count` | query | no | `{"type":"integer","minimum":1,"default":5,"description":"Clamped to 5 for content, 12 for history."}` |
| `from` | query | no | `{"type":"integer","minimum":0,"default":0}` |
| `prefetch` | query | no | `{"type":"string","enum":["1"]}` |
| `If-Match` | header | no | `{"type":"string"}` |

Query object schema:

```json
{
  "title": "Record",
  "type": "object",
  "properties": {},
  "additionalProperties": {
    "description": "Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.",
    "x-typescript": "unknown"
  }
}
```

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `story-server_PlayerController_advance`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!request.headers['content-type']?.startsWith('application/json')`: `fail("415", "json_required")`
- When `Object.keys(input).length !== 1`: `fail("422", "choice_required")`
- When `!value || typeof value !== 'object' || Array.isArray(value)`: `fail("422", "invalid_document")`
- When `user.id !== user_id`: `fail("403", "forbidden")`
- When `context.origin && !this.config.origins.includes(context.origin)`: `fail("403", "forbidden")`
- When `mode === 'advance' && (typeof input.choice !== 'string' || !input.choice || input.choice.length > 256)`: `fail("422", "choice_required")`
- When `mode !== 'advance' && input.choice !== undefined`: `fail("422", "invalid_choice")`
- When `mode === 'command' && !valid_session_command(input.command)`: `fail("422", "invalid_command")`
- When `!/^\d+$/.test(String(value)) || !Number.isSafeInteger(Number(value))`: `fail("400", "invalid_pagination")`
- When `!count || (!history && from > page_limits.offset)`: `fail("400", "invalid_pagination")`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/story-server/src/player/PlayerController.ts:37`.

### POST `/story/{story_id}/user/{user_id}/command`

Operation ID: `story-server_PlayerController_command`.

Signed-in story-service session and story authorization.

**TypeScript request and response**

```ts
export interface StoryServerPlayerControllerCommandRequest {
  path: {
    story_id: string;
    user_id: string;
  };
  query?: {
    /**
     * Clamped to 5 for content, 12 for history.
     */
    count?: number;
    from?: number;
    prefetch?: "1";
  };
  headers?: {
    "If-Match"?: string;
  };
  body: {
    action_id: string;
    expected_revision: number;
    request_id: string;
    input?: {
      avatar_id: string;
    };
  };
}

export interface StoryServerPlayerControllerCommandResponse {
  session?: PlayerSnapshot;
  content: StoryServer_294;
  count: number;
  from: number;
  next_from: StoryServer_89;
  story_title: string;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/story/00000000-0000-4000-8000-000000000001/user/00000000-0000-4000-8000-000000000001/command",
    "body": {
      "action_id": "00000000-0000-4000-8000-000000000001",
      "expected_revision": 1,
      "request_id": "00000000-0000-4000-8000-000000000001"
    }
  },
  "response": {
    "status": 201,
    "body": {
      "content": [],
      "count": 1,
      "from": 0,
      "next_from": 0,
      "story_title": "Arrival"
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
| `story_id` | path | yes | `{"type":"string"}` |
| `user_id` | path | yes | `{"type":"string"}` |
| `count` | query | no | `{"type":"integer","minimum":1,"default":5,"description":"Clamped to 5 for content, 12 for history."}` |
| `from` | query | no | `{"type":"integer","minimum":0,"default":0}` |
| `prefetch` | query | no | `{"type":"string","enum":["1"]}` |
| `If-Match` | header | no | `{"type":"string"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `story-server_PlayerController_command`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!request.headers['content-type']?.startsWith('application/json')`: `fail("415", "json_required")`
- When `user.id !== user_id`: `fail("403", "forbidden")`
- When `!value || typeof value !== 'object' || Array.isArray(value)`: `fail("422", "invalid_document")`
- When `context.origin && !this.config.origins.includes(context.origin)`: `fail("403", "forbidden")`
- When `mode === 'advance' && (typeof input.choice !== 'string' || !input.choice || input.choice.length > 256)`: `fail("422", "choice_required")`
- When `mode !== 'advance' && input.choice !== undefined`: `fail("422", "invalid_choice")`
- When `mode === 'command' && !valid_session_command(input.command)`: `fail("422", "invalid_command")`
- When `!/^\d+$/.test(String(value)) || !Number.isSafeInteger(Number(value))`: `fail("400", "invalid_pagination")`
- When `!count || (!history && from > page_limits.offset)`: `fail("400", "invalid_pagination")`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/story-server/src/player/PlayerController.ts:64`.

### GET `/story/{story_id}/user/{user_id}/history`

Operation ID: `story-server_PlayerController_history`.

Signed-in story-service session and story authorization.

**TypeScript request and response**

```ts
export interface StoryServerPlayerControllerHistoryRequest {
  path: {
    story_id: string;
    user_id: string;
  };
  query?: {
    /**
     * Clamped to 5 for content, 12 for history.
     */
    count?: number;
    from?: number;
    prefetch?: "1";
  };
  headers?: {
    "If-Match"?: string;
  };
}

export interface StoryServerPlayerControllerHistoryResponse {
  content: StoryServer_376;
  count: number;
  from: number;
  steps: number;
  total: number;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/story/00000000-0000-4000-8000-000000000001/user/00000000-0000-4000-8000-000000000001/history"
  },
  "response": {
    "status": 200,
    "body": {
      "content": [],
      "count": 1,
      "from": 0,
      "steps": 0,
      "total": 0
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
| `story_id` | path | yes | `{"type":"string"}` |
| `user_id` | path | yes | `{"type":"string"}` |
| `count` | query | no | `{"type":"integer","minimum":1,"default":5,"description":"Clamped to 5 for content, 12 for history."}` |
| `from` | query | no | `{"type":"integer","minimum":0,"default":0}` |
| `prefetch` | query | no | `{"type":"string","enum":["1"]}` |
| `If-Match` | header | no | `{"type":"string"}` |

Query object schema:

```json
{
  "title": "Record",
  "type": "object",
  "properties": {},
  "additionalProperties": {
    "description": "Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.",
    "x-typescript": "unknown"
  }
}
```

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `story-server_PlayerController_history`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `user.id !== user_id`: `fail("403", "forbidden")`
- When `!value || typeof value !== 'object' || Array.isArray(value)`: `fail("422", "invalid_document")`
- When `context.origin && !this.config.origins.includes(context.origin)`: `fail("403", "forbidden")`
- When `mode === 'advance' && (typeof input.choice !== 'string' || !input.choice || input.choice.length > 256)`: `fail("422", "choice_required")`
- When `mode !== 'advance' && input.choice !== undefined`: `fail("422", "invalid_choice")`
- When `mode === 'command' && !valid_session_command(input.command)`: `fail("422", "invalid_command")`
- When `!/^\d+$/.test(String(value)) || !Number.isSafeInteger(Number(value))`: `fail("400", "invalid_pagination")`
- When `!count || (!history && from > page_limits.offset)`: `fail("400", "invalid_pagination")`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/story-server/src/player/PlayerController.ts:79`.

## main source profile

Pinned source: `ba4b9b0a848b721283f48c514d67d3c7182f7d26`.

### GET `/story/{story_id}/user/{user_id}`

Operation ID: `story-server_PlayerController_read`.

Signed-in story-service session and story authorization.

**TypeScript request and response**

```ts
export interface StoryServerPlayerControllerReadRequest {
  path: {
    story_id: string;
    user_id: string;
  };
  query?: {
    /**
     * Clamped to 5 for content, 12 for history.
     */
    count?: number;
    from?: number;
    prefetch?: "1";
  };
  headers?: {
    "If-Match"?: string;
  };
}

export interface StoryServerPlayerControllerReadResponse {
  prefetch?: StoryServer_128;
  session?: PlayerSnapshot;
  content: StoryServer_392;
  count: number;
  from: number;
  next_from: StoryServer_89;
  story_title: string;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/story/00000000-0000-4000-8000-000000000001/user/00000000-0000-4000-8000-000000000001"
  },
  "response": {
    "status": 200,
    "body": {
      "content": [],
      "count": 1,
      "from": 0,
      "next_from": 0,
      "story_title": "Arrival"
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
| `story_id` | path | yes | `{"type":"string"}` |
| `user_id` | path | yes | `{"type":"string"}` |
| `count` | query | no | `{"type":"integer","minimum":1,"default":5,"description":"Clamped to 5 for content, 12 for history."}` |
| `from` | query | no | `{"type":"integer","minimum":0,"default":0}` |
| `prefetch` | query | no | `{"type":"string","enum":["1"]}` |
| `If-Match` | header | no | `{"type":"string"}` |

Query object schema:

```json
{
  "title": "Record",
  "type": "object",
  "properties": {},
  "additionalProperties": {
    "description": "Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.",
    "x-typescript": "unknown"
  }
}
```

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `story-server_PlayerController_read`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `user.id !== user_id`: `fail("403", "forbidden")`
- When `!value || typeof value !== 'object' || Array.isArray(value)`: `fail("422", "invalid_document")`
- When `context.authorization !== undefined`: `fail("401", "errors.invalid")`; `fail("401", "errors.invalid")`
- When `!match`: `fail("401", "errors.invalid")`
- When `!user`: `fail("401", "errors.invalid")`
- When `context.origin && !this.config.origins.includes(context.origin)`: `fail("403", "forbidden")`
- When `mode === 'advance' && (typeof input.choice !== 'string' || !input.choice || input.choice.length > 256)`: `fail("422", "choice_required")`
- When `mode !== 'advance' && input.choice !== undefined`: `fail("422", "invalid_choice")`
- When `mode === 'command' && !valid_session_command(input.command)`: `fail("422", "invalid_command")`
- When `!/^\d+$/.test(String(value)) || !Number.isSafeInteger(Number(value))`: `fail("400", "invalid_pagination")`
- When `!count || (!history && from > page_limits.offset)`: `fail("400", "invalid_pagination")`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/story-server/src/player/PlayerController.ts:22`.

### POST `/story/{story_id}/user/{user_id}`

Operation ID: `story-server_PlayerController_advance`.

Signed-in story-service session and story authorization.

**TypeScript request and response**

```ts
export interface StoryServerPlayerControllerAdvanceRequest {
  path: {
    story_id: string;
    user_id: string;
  };
  query?: {
    /**
     * Clamped to 5 for content, 12 for history.
     */
    count?: number;
    from?: number;
    prefetch?: "1";
  };
  headers?: {
    "If-Match"?: string;
  };
  body: {
    choice: string;
  };
}

export interface StoryServerPlayerControllerAdvanceResponse {
  prefetch?: StoryServer_128;
  session?: PlayerSnapshot;
  content: StoryServer_392;
  count: number;
  from: number;
  next_from: StoryServer_89;
  story_title: string;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/story/00000000-0000-4000-8000-000000000001/user/00000000-0000-4000-8000-000000000001",
    "body": {
      "choice": "example"
    }
  },
  "response": {
    "status": 201,
    "body": {
      "content": [],
      "count": 1,
      "from": 0,
      "next_from": 0,
      "story_title": "Arrival"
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
| `story_id` | path | yes | `{"type":"string"}` |
| `user_id` | path | yes | `{"type":"string"}` |
| `count` | query | no | `{"type":"integer","minimum":1,"default":5,"description":"Clamped to 5 for content, 12 for history."}` |
| `from` | query | no | `{"type":"integer","minimum":0,"default":0}` |
| `prefetch` | query | no | `{"type":"string","enum":["1"]}` |
| `If-Match` | header | no | `{"type":"string"}` |

Query object schema:

```json
{
  "title": "Record",
  "type": "object",
  "properties": {},
  "additionalProperties": {
    "description": "Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.",
    "x-typescript": "unknown"
  }
}
```

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `story-server_PlayerController_advance`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!request.headers['content-type']?.startsWith('application/json')`: `fail("415", "json_required")`
- When `Object.keys(input).length !== 1`: `fail("422", "choice_required")`
- When `!value || typeof value !== 'object' || Array.isArray(value)`: `fail("422", "invalid_document")`
- When `user.id !== user_id`: `fail("403", "forbidden")`
- When `context.authorization !== undefined`: `fail("401", "errors.invalid")`; `fail("401", "errors.invalid")`
- When `!match`: `fail("401", "errors.invalid")`
- When `!user`: `fail("401", "errors.invalid")`
- When `context.origin && !this.config.origins.includes(context.origin)`: `fail("403", "forbidden")`
- When `mode === 'advance' && (typeof input.choice !== 'string' || !input.choice || input.choice.length > 256)`: `fail("422", "choice_required")`
- When `mode !== 'advance' && input.choice !== undefined`: `fail("422", "invalid_choice")`
- When `mode === 'command' && !valid_session_command(input.command)`: `fail("422", "invalid_command")`
- When `!/^\d+$/.test(String(value)) || !Number.isSafeInteger(Number(value))`: `fail("400", "invalid_pagination")`
- When `!count || (!history && from > page_limits.offset)`: `fail("400", "invalid_pagination")`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/story-server/src/player/PlayerController.ts:37`.

### POST `/story/{story_id}/user/{user_id}/command`

Operation ID: `story-server_PlayerController_command`.

Signed-in story-service session and story authorization.

**TypeScript request and response**

```ts
export interface StoryServerPlayerControllerCommandRequest {
  path: {
    story_id: string;
    user_id: string;
  };
  query?: {
    /**
     * Clamped to 5 for content, 12 for history.
     */
    count?: number;
    from?: number;
    prefetch?: "1";
  };
  headers?: {
    "If-Match"?: string;
  };
  body: {
    action_id: string;
    expected_revision: number;
    request_id: string;
    input?: {
      avatar_id: string;
    };
  };
}

export interface StoryServerPlayerControllerCommandResponse {
  prefetch?: StoryServer_128;
  session?: PlayerSnapshot;
  content: StoryServer_392;
  count: number;
  from: number;
  next_from: StoryServer_89;
  story_title: string;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/story/00000000-0000-4000-8000-000000000001/user/00000000-0000-4000-8000-000000000001/command",
    "body": {
      "action_id": "00000000-0000-4000-8000-000000000001",
      "expected_revision": 1,
      "request_id": "00000000-0000-4000-8000-000000000001"
    }
  },
  "response": {
    "status": 201,
    "body": {
      "content": [],
      "count": 1,
      "from": 0,
      "next_from": 0,
      "story_title": "Arrival"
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
| `story_id` | path | yes | `{"type":"string"}` |
| `user_id` | path | yes | `{"type":"string"}` |
| `count` | query | no | `{"type":"integer","minimum":1,"default":5,"description":"Clamped to 5 for content, 12 for history."}` |
| `from` | query | no | `{"type":"integer","minimum":0,"default":0}` |
| `prefetch` | query | no | `{"type":"string","enum":["1"]}` |
| `If-Match` | header | no | `{"type":"string"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `story-server_PlayerController_command`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!request.headers['content-type']?.startsWith('application/json')`: `fail("415", "json_required")`
- When `user.id !== user_id`: `fail("403", "forbidden")`
- When `!value || typeof value !== 'object' || Array.isArray(value)`: `fail("422", "invalid_document")`
- When `context.authorization !== undefined`: `fail("401", "errors.invalid")`; `fail("401", "errors.invalid")`
- When `!match`: `fail("401", "errors.invalid")`
- When `!user`: `fail("401", "errors.invalid")`
- When `context.origin && !this.config.origins.includes(context.origin)`: `fail("403", "forbidden")`
- When `mode === 'advance' && (typeof input.choice !== 'string' || !input.choice || input.choice.length > 256)`: `fail("422", "choice_required")`
- When `mode !== 'advance' && input.choice !== undefined`: `fail("422", "invalid_choice")`
- When `mode === 'command' && !valid_session_command(input.command)`: `fail("422", "invalid_command")`
- When `!/^\d+$/.test(String(value)) || !Number.isSafeInteger(Number(value))`: `fail("400", "invalid_pagination")`
- When `!count || (!history && from > page_limits.offset)`: `fail("400", "invalid_pagination")`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/story-server/src/player/PlayerController.ts:64`.

### GET `/story/{story_id}/user/{user_id}/history`

Operation ID: `story-server_PlayerController_history`.

Signed-in story-service session and story authorization.

**TypeScript request and response**

```ts
export interface StoryServerPlayerControllerHistoryRequest {
  path: {
    story_id: string;
    user_id: string;
  };
  query?: {
    /**
     * Clamped to 5 for content, 12 for history.
     */
    count?: number;
    from?: number;
    prefetch?: "1";
  };
  headers?: {
    "If-Match"?: string;
  };
}

export interface StoryServerPlayerControllerHistoryResponse {
  content: StoryServer_416;
  count: number;
  from: number;
  steps: number;
  total: number;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/story/00000000-0000-4000-8000-000000000001/user/00000000-0000-4000-8000-000000000001/history"
  },
  "response": {
    "status": 200,
    "body": {
      "content": [],
      "count": 1,
      "from": 0,
      "steps": 0,
      "total": 0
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
| `story_id` | path | yes | `{"type":"string"}` |
| `user_id` | path | yes | `{"type":"string"}` |
| `count` | query | no | `{"type":"integer","minimum":1,"default":5,"description":"Clamped to 5 for content, 12 for history."}` |
| `from` | query | no | `{"type":"integer","minimum":0,"default":0}` |
| `prefetch` | query | no | `{"type":"string","enum":["1"]}` |
| `If-Match` | header | no | `{"type":"string"}` |

Query object schema:

```json
{
  "title": "Record",
  "type": "object",
  "properties": {},
  "additionalProperties": {
    "description": "Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.",
    "x-typescript": "unknown"
  }
}
```

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `story-server_PlayerController_history`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `user.id !== user_id`: `fail("403", "forbidden")`
- When `!value || typeof value !== 'object' || Array.isArray(value)`: `fail("422", "invalid_document")`
- When `context.authorization !== undefined`: `fail("401", "errors.invalid")`; `fail("401", "errors.invalid")`
- When `!match`: `fail("401", "errors.invalid")`
- When `!user`: `fail("401", "errors.invalid")`
- When `context.origin && !this.config.origins.includes(context.origin)`: `fail("403", "forbidden")`
- When `mode === 'advance' && (typeof input.choice !== 'string' || !input.choice || input.choice.length > 256)`: `fail("422", "choice_required")`
- When `mode !== 'advance' && input.choice !== undefined`: `fail("422", "invalid_choice")`
- When `mode === 'command' && !valid_session_command(input.command)`: `fail("422", "invalid_command")`
- When `!/^\d+$/.test(String(value)) || !Number.isSafeInteger(Number(value))`: `fail("400", "invalid_pagination")`
- When `!count || (!history && from > page_limits.offset)`: `fail("400", "invalid_pagination")`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/story-server/src/player/PlayerController.ts:79`.

