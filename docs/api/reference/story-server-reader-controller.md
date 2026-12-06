# Reader (story service)

<!-- compatibility-profile -->

> Compatibility reference: these retained controller contracts are not the dedicated native `/v5/` API. Use [native v5](/api/native-v5), [resource catalog](/api/native-resources) and [MCP](/api/mcp) for current authoring. A document schema version does not change an endpoint family.

<!-- /compatibility-profile -->

HTTP contracts for external content clients. Choose the matching source
profile; source availability is separate from deployment. Read
[versioning](../versioning) and [errors](../errors) first.

## compatible source profile

Pinned source: `b0a23791ec265d1b8b6e9d72a355c27ad51ae656`.

### GET `/studio-api/public/stories/{story_id}/session`

Operation ID: `story-server_ReaderController_session`.

Eligible published edition; origin and story player policy. Reader session identity must match playback user_id.

**TypeScript request and response**

```ts
export interface StoryServerReaderControllerSessionRequest {
  path: {
    story_id: string;
  };
}

export interface StoryServerReaderControllerSessionResponse {
  user: StoryServer_2103;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/studio-api/public/stories/00000000-0000-4000-8000-000000000001/session"
  },
  "response": {
    "status": 200,
    "body": {
      "user": {
        "id": "00000000-0000-4000-8000-000000000001"
      }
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

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `story-server_ReaderController_session`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `context.origin && !this.config.origins.includes(context.origin)`: `fail("403", "forbidden")`
- When `!edition || !(await this.repositories.documents.exists(edition.id))`: `fail("404", "publication_missing")`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/story-server/src/reader/ReaderController.ts:29`.

### GET `/studio-api/public/stories/{story_id}/user/{user_id}`

Operation ID: `story-server_ReaderController_read_0_read`.

Eligible published edition; origin and story player policy. Reader session identity must match playback user_id.

**TypeScript request and response**

```ts
export interface StoryServerReaderControllerRead_0ReadRequest {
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
    delivery?: "s3";
  };
  headers?: {
    "If-Match"?: string;
  };
}

export interface StoryServerReaderControllerRead_0ReadResponse {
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
    "path": "/studio-api/public/stories/00000000-0000-4000-8000-000000000001/user/00000000-0000-4000-8000-000000000001"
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
| `delivery` | query | no | `{"type":"string","enum":["s3"]}` |
| `If-Match` | header | no | `{"type":"string"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `story-server_ReaderController_read_0_read`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `assert_uuid(user_id) !== identity.id`: `fail("403", "forbidden")`
- When `!['GET', 'POST'].includes(request.method)`: `fail("405", "method_not_allowed")`
- When `operation && !['command', 'history'].includes(operation)`: `fail("404", "not_found")`
- When `(operation === 'command' && request.method !== 'POST') || (operation === 'history' && request.method !== 'GET')`: `fail("405", "method_not_allowed")`
- When `posting && !request.headers['content-type']?.startsWith('application/json')`: `fail("415", "json_required")`
- When `posting && !operation && Object.keys(body).length !== 1`: `fail("422", "choice_required")`
- When `context.origin && !this.config.origins.includes(context.origin)`: `fail("403", "forbidden")`
- When `!edition || !(await this.repositories.documents.exists(edition.id))`: `fail("404", "publication_missing")`
- When `!value || typeof value !== 'object' || Array.isArray(value)`: `fail("422", "invalid_document")`
- When `mode === 'advance' && (typeof input.choice !== 'string' || !input.choice || input.choice.length > 256)`: `fail("422", "choice_required")`
- When `mode !== 'advance' && input.choice !== undefined`: `fail("422", "invalid_choice")`
- When `mode === 'command' && !valid_session_command(input.command)`: `fail("422", "invalid_command")`
- When `!/^\d+$/.test(String(value)) || !Number.isSafeInteger(Number(value))`: `fail("400", "invalid_pagination")`
- When `!count || (!history && from > page_limits.offset)`: `fail("400", "invalid_pagination")`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/story-server/src/reader/ReaderController.ts:55`.

### POST `/studio-api/public/stories/{story_id}/user/{user_id}`

Operation ID: `story-server_ReaderController_read_0_advance`.

Eligible published edition; origin and story player policy. Reader session identity must match playback user_id.

**TypeScript request and response**

```ts
export interface StoryServerReaderControllerRead_0AdvanceRequest {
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
    delivery?: "s3";
  };
  headers?: {
    "If-Match"?: string;
  };
  body: {
    choice: string;
  };
}

export interface StoryServerReaderControllerRead_0AdvanceResponse {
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
    "path": "/studio-api/public/stories/00000000-0000-4000-8000-000000000001/user/00000000-0000-4000-8000-000000000001",
    "body": {
      "choice": "example"
    }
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
| `delivery` | query | no | `{"type":"string","enum":["s3"]}` |
| `If-Match` | header | no | `{"type":"string"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `story-server_ReaderController_read_0_advance`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `assert_uuid(user_id) !== identity.id`: `fail("403", "forbidden")`
- When `!['GET', 'POST'].includes(request.method)`: `fail("405", "method_not_allowed")`
- When `operation && !['command', 'history'].includes(operation)`: `fail("404", "not_found")`
- When `(operation === 'command' && request.method !== 'POST') || (operation === 'history' && request.method !== 'GET')`: `fail("405", "method_not_allowed")`
- When `posting && !request.headers['content-type']?.startsWith('application/json')`: `fail("415", "json_required")`
- When `posting && !operation && Object.keys(body).length !== 1`: `fail("422", "choice_required")`
- When `context.origin && !this.config.origins.includes(context.origin)`: `fail("403", "forbidden")`
- When `!edition || !(await this.repositories.documents.exists(edition.id))`: `fail("404", "publication_missing")`
- When `!value || typeof value !== 'object' || Array.isArray(value)`: `fail("422", "invalid_document")`
- When `mode === 'advance' && (typeof input.choice !== 'string' || !input.choice || input.choice.length > 256)`: `fail("422", "choice_required")`
- When `mode !== 'advance' && input.choice !== undefined`: `fail("422", "invalid_choice")`
- When `mode === 'command' && !valid_session_command(input.command)`: `fail("422", "invalid_command")`
- When `!/^\d+$/.test(String(value)) || !Number.isSafeInteger(Number(value))`: `fail("400", "invalid_pagination")`
- When `!count || (!history && from > page_limits.offset)`: `fail("400", "invalid_pagination")`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/story-server/src/reader/ReaderController.ts:55`.

### POST `/studio-api/public/stories/{story_id}/user/{user_id}/command`

Operation ID: `story-server_ReaderController_read_1_command`.

Eligible published edition; origin and story player policy. Reader session identity must match playback user_id.

**TypeScript request and response**

```ts
export interface StoryServerReaderControllerRead_1CommandRequest {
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
    delivery?: "s3";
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

export interface StoryServerReaderControllerRead_1CommandResponse {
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
    "path": "/studio-api/public/stories/00000000-0000-4000-8000-000000000001/user/00000000-0000-4000-8000-000000000001/command",
    "body": {
      "action_id": "00000000-0000-4000-8000-000000000001",
      "expected_revision": 1,
      "request_id": "00000000-0000-4000-8000-000000000001"
    }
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
| `delivery` | query | no | `{"type":"string","enum":["s3"]}` |
| `If-Match` | header | no | `{"type":"string"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `story-server_ReaderController_read_1_command`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `assert_uuid(user_id) !== identity.id`: `fail("403", "forbidden")`
- When `!['GET', 'POST'].includes(request.method)`: `fail("405", "method_not_allowed")`
- When `operation && !['command', 'history'].includes(operation)`: `fail("404", "not_found")`
- When `(operation === 'command' && request.method !== 'POST') || (operation === 'history' && request.method !== 'GET')`: `fail("405", "method_not_allowed")`
- When `posting && !request.headers['content-type']?.startsWith('application/json')`: `fail("415", "json_required")`
- When `posting && !operation && Object.keys(body).length !== 1`: `fail("422", "choice_required")`
- When `context.origin && !this.config.origins.includes(context.origin)`: `fail("403", "forbidden")`
- When `!edition || !(await this.repositories.documents.exists(edition.id))`: `fail("404", "publication_missing")`
- When `!value || typeof value !== 'object' || Array.isArray(value)`: `fail("422", "invalid_document")`
- When `mode === 'advance' && (typeof input.choice !== 'string' || !input.choice || input.choice.length > 256)`: `fail("422", "choice_required")`
- When `mode !== 'advance' && input.choice !== undefined`: `fail("422", "invalid_choice")`
- When `mode === 'command' && !valid_session_command(input.command)`: `fail("422", "invalid_command")`
- When `!/^\d+$/.test(String(value)) || !Number.isSafeInteger(Number(value))`: `fail("400", "invalid_pagination")`
- When `!count || (!history && from > page_limits.offset)`: `fail("400", "invalid_pagination")`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/story-server/src/reader/ReaderController.ts:55`.

### GET `/studio-api/public/stories/{story_id}/user/{user_id}/history`

Operation ID: `story-server_ReaderController_read_1_history`.

Eligible published edition; origin and story player policy. Reader session identity must match playback user_id.

**TypeScript request and response**

```ts
export interface StoryServerReaderControllerRead_1HistoryRequest {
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
    delivery?: "s3";
  };
  headers?: {
    "If-Match"?: string;
  };
}

export interface StoryServerReaderControllerRead_1HistoryResponse {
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
    "path": "/studio-api/public/stories/00000000-0000-4000-8000-000000000001/user/00000000-0000-4000-8000-000000000001/history"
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
| `delivery` | query | no | `{"type":"string","enum":["s3"]}` |
| `If-Match` | header | no | `{"type":"string"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `story-server_ReaderController_read_1_history`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `assert_uuid(user_id) !== identity.id`: `fail("403", "forbidden")`
- When `!['GET', 'POST'].includes(request.method)`: `fail("405", "method_not_allowed")`
- When `operation && !['command', 'history'].includes(operation)`: `fail("404", "not_found")`
- When `(operation === 'command' && request.method !== 'POST') || (operation === 'history' && request.method !== 'GET')`: `fail("405", "method_not_allowed")`
- When `posting && !request.headers['content-type']?.startsWith('application/json')`: `fail("415", "json_required")`
- When `posting && !operation && Object.keys(body).length !== 1`: `fail("422", "choice_required")`
- When `context.origin && !this.config.origins.includes(context.origin)`: `fail("403", "forbidden")`
- When `!edition || !(await this.repositories.documents.exists(edition.id))`: `fail("404", "publication_missing")`
- When `!value || typeof value !== 'object' || Array.isArray(value)`: `fail("422", "invalid_document")`
- When `mode === 'advance' && (typeof input.choice !== 'string' || !input.choice || input.choice.length > 256)`: `fail("422", "choice_required")`
- When `mode !== 'advance' && input.choice !== undefined`: `fail("422", "invalid_choice")`
- When `mode === 'command' && !valid_session_command(input.command)`: `fail("422", "invalid_command")`
- When `!/^\d+$/.test(String(value)) || !Number.isSafeInteger(Number(value))`: `fail("400", "invalid_pagination")`
- When `!count || (!history && from > page_limits.offset)`: `fail("400", "invalid_pagination")`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/story-server/src/reader/ReaderController.ts:55`.

### GET `/studio-api/public/stories/{story_id}/images/{type}/{image_id}`

Operation ID: `story-server_ReaderController_image`.

Eligible published edition; origin and story player policy. Reader session identity must match playback user_id.

**TypeScript request and response**

```ts
export interface StoryServerReaderControllerImageRequest {
  path: {
    story_id: string;
    type: string;
    image_id: string;
  };
  query?: {
    slot?: "display" | "source";
    path?: string;
    v?: string;
  };
}

export type StoryServerReaderControllerImageResponse = ArrayBuffer;
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/studio-api/public/stories/00000000-0000-4000-8000-000000000001/images/00000000-0000-4000-8000-000000000001/00000000-0000-4000-8000-000000000001"
  },
  "response": {
    "status": 200,
    "headers": {
      "Content-Type": "image/*"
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
| `type` | path | yes | `{"type":"string"}` |
| `image_id` | path | yes | `{"type":"string"}` |
| `slot` | query | no | `{"type":"string","enum":["display","source"]}` |
| `path` | query | no | `{"type":"string","pattern":"^\\d+(?:\\.\\d+){0,63}$"}` |
| `v` | query | no | `{"type":"string","pattern":"^\\d+$"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `story-server_ReaderController_image`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!['blob', 'page', 'option', 'inline'].includes(type)`: `fail("422", "invalid_image_query")`
- When `path !== undefined && (typeof path !== 'string' || !/^\d+(?:\.\d+){0,63}$/.test(path))`: `fail("422", "invalid_image_query")`
- When `!image`: `fail("404", "resource_missing")`
- When `!match`: `fail("422", "invalid_image")`
- When `context.origin && !this.config.origins.includes(context.origin)`: `fail("403", "forbidden")`
- When `!edition || !(await this.repositories.documents.exists(edition.id))`: `fail("404", "publication_missing")`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/story-server/src/reader/ReaderController.ts:112`.

## main source profile

Pinned source: `ba4b9b0a848b721283f48c514d67d3c7182f7d26`.

### GET `/studio-api/public/stories/{story_id}/session`

Operation ID: `story-server_ReaderController_session`.

Eligible published edition; origin and story player policy. Reader session identity must match playback user_id.

**TypeScript request and response**

```ts
export interface StoryServerReaderControllerSessionRequest {
  path: {
    story_id: string;
  };
}

export interface StoryServerReaderControllerSessionResponse {
  user: StoryServer_2610;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/studio-api/public/stories/00000000-0000-4000-8000-000000000001/session"
  },
  "response": {
    "status": 200,
    "body": {
      "user": {
        "id": "00000000-0000-4000-8000-000000000001"
      }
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

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `story-server_ReaderController_session`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `context.origin && !this.config.origins.includes(context.origin)`: `fail("403", "forbidden")`
- When `!edition || !(await this.repositories.documents.exists(edition.id))`: `fail("404", "publication_missing")`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/story-server/src/reader/ReaderController.ts:29`.

### GET `/studio-api/public/stories/{story_id}/user/{user_id}`

Operation ID: `story-server_ReaderController_read_0_read`.

Eligible published edition; origin and story player policy. Reader session identity must match playback user_id.

**TypeScript request and response**

```ts
export interface StoryServerReaderControllerRead_0ReadRequest {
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
    delivery?: "s3";
  };
  headers?: {
    "If-Match"?: string;
  };
}

export interface StoryServerReaderControllerRead_0ReadResponse {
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
    "path": "/studio-api/public/stories/00000000-0000-4000-8000-000000000001/user/00000000-0000-4000-8000-000000000001"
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
| `delivery` | query | no | `{"type":"string","enum":["s3"]}` |
| `If-Match` | header | no | `{"type":"string"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `story-server_ReaderController_read_0_read`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `assert_uuid(user_id) !== identity.id`: `fail("403", "forbidden")`
- When `!['GET', 'POST'].includes(request.method)`: `fail("405", "method_not_allowed")`
- When `operation && !['command', 'history'].includes(operation)`: `fail("404", "not_found")`
- When `(operation === 'command' && request.method !== 'POST') || (operation === 'history' && request.method !== 'GET')`: `fail("405", "method_not_allowed")`
- When `posting && !request.headers['content-type']?.startsWith('application/json')`: `fail("415", "json_required")`
- When `posting && !operation && Object.keys(body).length !== 1`: `fail("422", "choice_required")`
- When `context.origin && !this.config.origins.includes(context.origin)`: `fail("403", "forbidden")`
- When `!edition || !(await this.repositories.documents.exists(edition.id))`: `fail("404", "publication_missing")`
- When `!value || typeof value !== 'object' || Array.isArray(value)`: `fail("422", "invalid_document")`
- When `mode === 'advance' && (typeof input.choice !== 'string' || !input.choice || input.choice.length > 256)`: `fail("422", "choice_required")`
- When `mode !== 'advance' && input.choice !== undefined`: `fail("422", "invalid_choice")`
- When `mode === 'command' && !valid_session_command(input.command)`: `fail("422", "invalid_command")`
- When `!/^\d+$/.test(String(value)) || !Number.isSafeInteger(Number(value))`: `fail("400", "invalid_pagination")`
- When `!count || (!history && from > page_limits.offset)`: `fail("400", "invalid_pagination")`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/story-server/src/reader/ReaderController.ts:55`.

### POST `/studio-api/public/stories/{story_id}/user/{user_id}`

Operation ID: `story-server_ReaderController_read_0_advance`.

Eligible published edition; origin and story player policy. Reader session identity must match playback user_id.

**TypeScript request and response**

```ts
export interface StoryServerReaderControllerRead_0AdvanceRequest {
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
    delivery?: "s3";
  };
  headers?: {
    "If-Match"?: string;
  };
  body: {
    choice: string;
  };
}

export interface StoryServerReaderControllerRead_0AdvanceResponse {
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
    "path": "/studio-api/public/stories/00000000-0000-4000-8000-000000000001/user/00000000-0000-4000-8000-000000000001",
    "body": {
      "choice": "example"
    }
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
| `delivery` | query | no | `{"type":"string","enum":["s3"]}` |
| `If-Match` | header | no | `{"type":"string"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `story-server_ReaderController_read_0_advance`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `assert_uuid(user_id) !== identity.id`: `fail("403", "forbidden")`
- When `!['GET', 'POST'].includes(request.method)`: `fail("405", "method_not_allowed")`
- When `operation && !['command', 'history'].includes(operation)`: `fail("404", "not_found")`
- When `(operation === 'command' && request.method !== 'POST') || (operation === 'history' && request.method !== 'GET')`: `fail("405", "method_not_allowed")`
- When `posting && !request.headers['content-type']?.startsWith('application/json')`: `fail("415", "json_required")`
- When `posting && !operation && Object.keys(body).length !== 1`: `fail("422", "choice_required")`
- When `context.origin && !this.config.origins.includes(context.origin)`: `fail("403", "forbidden")`
- When `!edition || !(await this.repositories.documents.exists(edition.id))`: `fail("404", "publication_missing")`
- When `!value || typeof value !== 'object' || Array.isArray(value)`: `fail("422", "invalid_document")`
- When `mode === 'advance' && (typeof input.choice !== 'string' || !input.choice || input.choice.length > 256)`: `fail("422", "choice_required")`
- When `mode !== 'advance' && input.choice !== undefined`: `fail("422", "invalid_choice")`
- When `mode === 'command' && !valid_session_command(input.command)`: `fail("422", "invalid_command")`
- When `!/^\d+$/.test(String(value)) || !Number.isSafeInteger(Number(value))`: `fail("400", "invalid_pagination")`
- When `!count || (!history && from > page_limits.offset)`: `fail("400", "invalid_pagination")`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/story-server/src/reader/ReaderController.ts:55`.

### POST `/studio-api/public/stories/{story_id}/user/{user_id}/command`

Operation ID: `story-server_ReaderController_read_1_command`.

Eligible published edition; origin and story player policy. Reader session identity must match playback user_id.

**TypeScript request and response**

```ts
export interface StoryServerReaderControllerRead_1CommandRequest {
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
    delivery?: "s3";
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

export interface StoryServerReaderControllerRead_1CommandResponse {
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
    "path": "/studio-api/public/stories/00000000-0000-4000-8000-000000000001/user/00000000-0000-4000-8000-000000000001/command",
    "body": {
      "action_id": "00000000-0000-4000-8000-000000000001",
      "expected_revision": 1,
      "request_id": "00000000-0000-4000-8000-000000000001"
    }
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
| `delivery` | query | no | `{"type":"string","enum":["s3"]}` |
| `If-Match` | header | no | `{"type":"string"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `story-server_ReaderController_read_1_command`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `assert_uuid(user_id) !== identity.id`: `fail("403", "forbidden")`
- When `!['GET', 'POST'].includes(request.method)`: `fail("405", "method_not_allowed")`
- When `operation && !['command', 'history'].includes(operation)`: `fail("404", "not_found")`
- When `(operation === 'command' && request.method !== 'POST') || (operation === 'history' && request.method !== 'GET')`: `fail("405", "method_not_allowed")`
- When `posting && !request.headers['content-type']?.startsWith('application/json')`: `fail("415", "json_required")`
- When `posting && !operation && Object.keys(body).length !== 1`: `fail("422", "choice_required")`
- When `context.origin && !this.config.origins.includes(context.origin)`: `fail("403", "forbidden")`
- When `!edition || !(await this.repositories.documents.exists(edition.id))`: `fail("404", "publication_missing")`
- When `!value || typeof value !== 'object' || Array.isArray(value)`: `fail("422", "invalid_document")`
- When `mode === 'advance' && (typeof input.choice !== 'string' || !input.choice || input.choice.length > 256)`: `fail("422", "choice_required")`
- When `mode !== 'advance' && input.choice !== undefined`: `fail("422", "invalid_choice")`
- When `mode === 'command' && !valid_session_command(input.command)`: `fail("422", "invalid_command")`
- When `!/^\d+$/.test(String(value)) || !Number.isSafeInteger(Number(value))`: `fail("400", "invalid_pagination")`
- When `!count || (!history && from > page_limits.offset)`: `fail("400", "invalid_pagination")`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/story-server/src/reader/ReaderController.ts:55`.

### GET `/studio-api/public/stories/{story_id}/user/{user_id}/history`

Operation ID: `story-server_ReaderController_read_1_history`.

Eligible published edition; origin and story player policy. Reader session identity must match playback user_id.

**TypeScript request and response**

```ts
export interface StoryServerReaderControllerRead_1HistoryRequest {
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
    delivery?: "s3";
  };
  headers?: {
    "If-Match"?: string;
  };
}

export interface StoryServerReaderControllerRead_1HistoryResponse {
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
    "path": "/studio-api/public/stories/00000000-0000-4000-8000-000000000001/user/00000000-0000-4000-8000-000000000001/history"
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
| `delivery` | query | no | `{"type":"string","enum":["s3"]}` |
| `If-Match` | header | no | `{"type":"string"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `story-server_ReaderController_read_1_history`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `assert_uuid(user_id) !== identity.id`: `fail("403", "forbidden")`
- When `!['GET', 'POST'].includes(request.method)`: `fail("405", "method_not_allowed")`
- When `operation && !['command', 'history'].includes(operation)`: `fail("404", "not_found")`
- When `(operation === 'command' && request.method !== 'POST') || (operation === 'history' && request.method !== 'GET')`: `fail("405", "method_not_allowed")`
- When `posting && !request.headers['content-type']?.startsWith('application/json')`: `fail("415", "json_required")`
- When `posting && !operation && Object.keys(body).length !== 1`: `fail("422", "choice_required")`
- When `context.origin && !this.config.origins.includes(context.origin)`: `fail("403", "forbidden")`
- When `!edition || !(await this.repositories.documents.exists(edition.id))`: `fail("404", "publication_missing")`
- When `!value || typeof value !== 'object' || Array.isArray(value)`: `fail("422", "invalid_document")`
- When `mode === 'advance' && (typeof input.choice !== 'string' || !input.choice || input.choice.length > 256)`: `fail("422", "choice_required")`
- When `mode !== 'advance' && input.choice !== undefined`: `fail("422", "invalid_choice")`
- When `mode === 'command' && !valid_session_command(input.command)`: `fail("422", "invalid_command")`
- When `!/^\d+$/.test(String(value)) || !Number.isSafeInteger(Number(value))`: `fail("400", "invalid_pagination")`
- When `!count || (!history && from > page_limits.offset)`: `fail("400", "invalid_pagination")`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/story-server/src/reader/ReaderController.ts:55`.

### GET `/studio-api/public/stories/{story_id}/images/{type}/{image_id}`

Operation ID: `story-server_ReaderController_image`.

Eligible published edition; origin and story player policy. Reader session identity must match playback user_id.

**TypeScript request and response**

```ts
export interface StoryServerReaderControllerImageRequest {
  path: {
    story_id: string;
    type: string;
    image_id: string;
  };
  query?: {
    slot?: "display" | "source";
    path?: string;
    v?: string;
  };
}

export type StoryServerReaderControllerImageResponse = ArrayBuffer;
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/studio-api/public/stories/00000000-0000-4000-8000-000000000001/images/00000000-0000-4000-8000-000000000001/00000000-0000-4000-8000-000000000001"
  },
  "response": {
    "status": 200,
    "headers": {
      "Content-Type": "image/*"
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
| `type` | path | yes | `{"type":"string"}` |
| `image_id` | path | yes | `{"type":"string"}` |
| `slot` | query | no | `{"type":"string","enum":["display","source"]}` |
| `path` | query | no | `{"type":"string","pattern":"^\\d+(?:\\.\\d+){0,63}$"}` |
| `v` | query | no | `{"type":"string","pattern":"^\\d+$"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `story-server_ReaderController_image`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!['blob', 'page', 'option', 'inline'].includes(type)`: `fail("422", "invalid_image_query")`
- When `path !== undefined && (typeof path !== 'string' || !/^\d+(?:\.\d+){0,63}$/.test(path))`: `fail("422", "invalid_image_query")`
- When `!image`: `fail("404", "resource_missing")`
- When `!match`: `fail("422", "invalid_image")`
- When `context.origin && !this.config.origins.includes(context.origin)`: `fail("403", "forbidden")`
- When `!edition || !(await this.repositories.documents.exists(edition.id))`: `fail("404", "publication_missing")`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/story-server/src/reader/ReaderController.ts:113`.

