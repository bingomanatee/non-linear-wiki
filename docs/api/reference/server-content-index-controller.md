# Content Index

<!-- compatibility-profile -->

> Compatibility reference: these retained controller contracts are not the dedicated native `/v5/` API. Use [native v5](/api/native-v5), [resource catalog](/api/native-resources) and [MCP](/api/mcp) for current authoring. A document schema version does not change an endpoint family.

<!-- /compatibility-profile -->

HTTP contracts for external content clients. Choose the matching source
profile; source availability is separate from deployment. Read
[versioning](../versioning) and [errors](../errors) first.

## compatible source profile

Pinned source: `b0a23791ec265d1b8b6e9d72a355c27ad51ae656`.

### GET `/stories/{story_id}/content-index`

Operation ID: `server_ContentIndexController_read`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerContentIndexControllerReadRequest {
  path: {
    story_id: string;
  };
}

export type ServerContentIndexControllerReadResponse = ContentCatalogEntry[];
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/content-index"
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

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_ContentIndexController_read`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!user_id`: `throw new UnauthorizedException();`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/content-search/ContentIndexController.ts:30`.

### GET `/stories/{story_id}/content-index/pages`

Operation ID: `server_ContentIndexController_pages`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerContentIndexControllerPagesRequest {
  path: {
    story_id: string;
  };
}

export type ServerContentIndexControllerPagesResponse = ContentPageRecord[];
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/content-index/pages"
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

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_ContentIndexController_pages`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!user_id`: `throw new UnauthorizedException();`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/content-search/ContentIndexController.ts:40`.

### GET `/stories/{story_id}/content-index/chapters/{chapter_id}/appearances`

Operation ID: `server_ContentIndexController_appearances`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerContentIndexControllerAppearancesRequest {
  path: {
    story_id: string;
    chapter_id: string;
  };
}

export type ServerContentIndexControllerAppearancesResponse =
  ChapterAppearance[];
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/content-index/chapters/00000000-0000-4000-8000-000000000001/appearances"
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
| `chapter_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_ContentIndexController_appearances`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!user_id`: `throw new UnauthorizedException();`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `!source || !['section', 'container'].includes(source.kind) || reference(source.data)`: `throw new NotFoundException(text.missing);`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/content-search/ContentIndexController.ts:50`.

### GET `/stories/{story_id}/content-index/info/{category}/{id}`

Operation ID: `server_ContentIndexController_info`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerContentIndexControllerInfoRequest {
  path: {
    story_id: string;
    category: string;
    id: string;
  };
}

export interface ServerContentIndexControllerInfoResponse {
  description: string;
  title: string;
  usages: Server_16305;
  usage_summary?: Server_16307;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/content-index/info/00000000-0000-4000-8000-000000000001/00000000-0000-4000-8000-000000000001"
  },
  "response": {
    "status": 200,
    "body": {
      "description": "The reader arrives in the valley.",
      "title": "Arrival",
      "usages": []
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
| `category` | path | yes | `{"type":"string"}` |
| `id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_ContentIndexController_info`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!user_id`: `throw new UnauthorizedException();`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `!Object.values(content_types).some(type => type === category)`: `throw new BadRequestException();`
- When `category === content_types.states || category === content_types.meta_states`: `throw new NotFoundException();`
- When `!state`: `throw new NotFoundException();`
- When `category === content_types.characters`: `throw new NotFoundException();`
- When `!character`: `throw new NotFoundException();`
- When `category === content_types.conversations`: `throw new NotFoundException();`
- When `!conversation`: `throw new NotFoundException();`
- When `category === content_types.images`: `throw new NotFoundException();`
- When `!latest || latest.is_deleted`: `throw new NotFoundException();`
- When `!latest || latest.is_deleted || !expected.includes(latest.kind)`: `throw new NotFoundException();`
- When `!source || !['section', 'container'].includes(source.kind) || reference(source.data)`: `throw new NotFoundException(text.missing);`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/content-search/ContentIndexController.ts:61`.

### POST `/stories/{story_id}/content-index/match`

Operation ID: `server_ContentIndexController_match`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerContentIndexControllerMatchRequest {
  path: {
    story_id: string;
  };
  body: {
    query: string;
    mode?: "choices" | "conversations" | "graph" | "text";
    /**
     * @maxItems 2000
     */
    items: {
      id: string;
      value?: unknown;
      [k: string]: unknown;
    }[];
    [k: string]: unknown;
  };
}

export interface ServerContentIndexControllerMatchResponse {
  ids: Server_176;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/content-index/match",
    "body": {
      "query": "arrival",
      "items": []
    }
  },
  "response": {
    "status": 201,
    "body": {
      "ids": []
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

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_ContentIndexController_match`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!user_id`: `throw new UnauthorizedException();`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `!value || typeof value !== 'object'`: `throw new BadRequestException();`
- When `typeof input.query !== 'string' || input.query.length > search_query_limit || !Array.isArray(input.items) || input.items.length > search_candidate_limit || input.items.some(item => !item || typeof item.id !== 'string' || item.id.length > 300) || (input.mode !== undefined && !Object.values(search_modes).includes(input.mode))`: `throw new BadRequestException();`
- When `!document`: `throw new Error(section_content_errors.missing);`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/content-search/ContentIndexController.ts:73`.

### GET `/stories/{story_id}/content-index/search`

Operation ID: `server_ContentIndexController_search`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerContentIndexControllerSearchRequest {
  path: {
    story_id: string;
  };
  query: {
    /**
     * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
     */
    query: {
      [k: string]: unknown;
    };
    /**
     * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
     */
    offset: {
      [k: string]: unknown;
    };
    /**
     * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
     */
    sort: {
      [k: string]: unknown;
    };
  };
}

export interface ServerContentIndexControllerSearchResponse {
  hits?: Server_16982;
  offset: number;
  page_size: number;
  results: Server_16985;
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
    "path": "/stories/00000000-0000-4000-8000-000000000001/content-index/search",
    "query": {
      "query": {},
      "offset": {},
      "sort": {}
    }
  },
  "response": {
    "status": 200,
    "body": {
      "offset": 0,
      "page_size": 0,
      "results": [],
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
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `query` | query | yes | `{"description":"Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.","x-typescript":"unknown"}` |
| `offset` | query | yes | `{"description":"Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.","x-typescript":"unknown"}` |
| `sort` | query | yes | `{"description":"Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.","x-typescript":"unknown"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_ContentIndexController_search`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!user_id`: `throw new UnauthorizedException();`
- When `typeof query !== 'string' || query.length > search_query_limit`: `throw new BadRequestException();`
- When `!Number.isSafeInteger(page_offset) || page_offset < 0 || page_offset % search_page_size !== 0 || (sort !== undefined && sort !== search_sorts.type && sort !== search_sorts.recent)`: `throw new BadRequestException();`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/content-search/ContentIndexController.ts:85`.

## main source profile

Pinned source: `ba4b9b0a848b721283f48c514d67d3c7182f7d26`.

### GET `/stories/{story_id}/content-index`

Operation ID: `server_ContentIndexController_read`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerContentIndexControllerReadRequest {
  path: {
    story_id: string;
  };
}

export type ServerContentIndexControllerReadResponse = ContentCatalogEntry[];
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/content-index"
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

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_ContentIndexController_read`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!user_id`: `throw new UnauthorizedException();`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/content-search/ContentIndexController.ts:30`.

### GET `/stories/{story_id}/content-index/pages`

Operation ID: `server_ContentIndexController_pages`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerContentIndexControllerPagesRequest {
  path: {
    story_id: string;
  };
}

export type ServerContentIndexControllerPagesResponse = ContentPageRecord[];
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/content-index/pages"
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

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_ContentIndexController_pages`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!user_id`: `throw new UnauthorizedException();`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/content-search/ContentIndexController.ts:40`.

### GET `/stories/{story_id}/content-index/chapters/{chapter_id}/appearances`

Operation ID: `server_ContentIndexController_appearances`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerContentIndexControllerAppearancesRequest {
  path: {
    story_id: string;
    chapter_id: string;
  };
}

export type ServerContentIndexControllerAppearancesResponse =
  ChapterAppearance[];
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/content-index/chapters/00000000-0000-4000-8000-000000000001/appearances"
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
| `chapter_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_ContentIndexController_appearances`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!user_id`: `throw new UnauthorizedException();`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `!source || !['section', 'container'].includes(source.kind) || reference(source.data)`: `throw new NotFoundException(text.missing);`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/content-search/ContentIndexController.ts:50`.

### GET `/stories/{story_id}/content-index/info/{category}/{id}`

Operation ID: `server_ContentIndexController_info`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerContentIndexControllerInfoRequest {
  path: {
    story_id: string;
    category: string;
    id: string;
  };
}

export interface ServerContentIndexControllerInfoResponse {
  description: string;
  title: string;
  usages: Server_16305;
  usage_summary?: Server_16307;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/content-index/info/00000000-0000-4000-8000-000000000001/00000000-0000-4000-8000-000000000001"
  },
  "response": {
    "status": 200,
    "body": {
      "description": "The reader arrives in the valley.",
      "title": "Arrival",
      "usages": []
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
| `category` | path | yes | `{"type":"string"}` |
| `id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_ContentIndexController_info`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!user_id`: `throw new UnauthorizedException();`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `!Object.values(content_types).some(type => type === category)`: `throw new BadRequestException();`
- When `category === content_types.states || category === content_types.meta_states`: `throw new NotFoundException();`
- When `!state`: `throw new NotFoundException();`
- When `category === content_types.characters`: `throw new NotFoundException();`
- When `!character`: `throw new NotFoundException();`
- When `category === content_types.conversations`: `throw new NotFoundException();`
- When `!conversation`: `throw new NotFoundException();`
- When `category === content_types.images`: `throw new NotFoundException();`
- When `!latest || latest.is_deleted`: `throw new NotFoundException();`
- When `!latest || latest.is_deleted || !expected.includes(latest.kind)`: `throw new NotFoundException();`
- When `!source || !['section', 'container'].includes(source.kind) || reference(source.data)`: `throw new NotFoundException(text.missing);`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/content-search/ContentIndexController.ts:61`.

### POST `/stories/{story_id}/content-index/match`

Operation ID: `server_ContentIndexController_match`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerContentIndexControllerMatchRequest {
  path: {
    story_id: string;
  };
  body: {
    query: string;
    mode?: "choices" | "conversations" | "graph" | "text";
    /**
     * @maxItems 2000
     */
    items: {
      id: string;
      value?: unknown;
      [k: string]: unknown;
    }[];
    [k: string]: unknown;
  };
}

export interface ServerContentIndexControllerMatchResponse {
  ids: Server_176;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/content-index/match",
    "body": {
      "query": "arrival",
      "items": []
    }
  },
  "response": {
    "status": 201,
    "body": {
      "ids": []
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

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_ContentIndexController_match`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!user_id`: `throw new UnauthorizedException();`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `!value || typeof value !== 'object'`: `throw new BadRequestException();`
- When `typeof input.query !== 'string' || input.query.length > search_query_limit || !Array.isArray(input.items) || input.items.length > search_candidate_limit || input.items.some(item => !item || typeof item.id !== 'string' || item.id.length > 300) || (input.mode !== undefined && !Object.values(search_modes).includes(input.mode))`: `throw new BadRequestException();`
- When `!document`: `throw new Error(section_content_errors.missing);`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/content-search/ContentIndexController.ts:73`.

### GET `/stories/{story_id}/content-index/search`

Operation ID: `server_ContentIndexController_search`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerContentIndexControllerSearchRequest {
  path: {
    story_id: string;
  };
  query: {
    /**
     * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
     */
    query: {
      [k: string]: unknown;
    };
    /**
     * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
     */
    offset: {
      [k: string]: unknown;
    };
    /**
     * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
     */
    sort: {
      [k: string]: unknown;
    };
  };
}

export interface ServerContentIndexControllerSearchResponse {
  hits?: Server_16982;
  offset: number;
  page_size: number;
  results: Server_16985;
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
    "path": "/stories/00000000-0000-4000-8000-000000000001/content-index/search",
    "query": {
      "query": {},
      "offset": {},
      "sort": {}
    }
  },
  "response": {
    "status": 200,
    "body": {
      "offset": 0,
      "page_size": 0,
      "results": [],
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
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `query` | query | yes | `{"description":"Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.","x-typescript":"unknown"}` |
| `offset` | query | yes | `{"description":"Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.","x-typescript":"unknown"}` |
| `sort` | query | yes | `{"description":"Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.","x-typescript":"unknown"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_ContentIndexController_search`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!user_id`: `throw new UnauthorizedException();`
- When `typeof query !== 'string' || query.length > search_query_limit`: `throw new BadRequestException();`
- When `!Number.isSafeInteger(page_offset) || page_offset < 0 || page_offset % search_page_size !== 0 || (sort !== undefined && sort !== search_sorts.type && sort !== search_sorts.recent)`: `throw new BadRequestException();`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/content-search/ContentIndexController.ts:85`.

