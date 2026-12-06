# Author Tokens (story service)

<!-- compatibility-profile -->

> Compatibility reference: these retained controller contracts are not the dedicated native `/v5/` API. Use [native v5](/api/native-v5), [resource catalog](/api/native-resources) and [MCP](/api/mcp) for current authoring. A document schema version does not change an endpoint family.

<!-- /compatibility-profile -->

HTTP contracts for external content clients. Choose the matching source
profile; source availability is separate from deployment. Read
[versioning](../versioning) and [errors](../errors) first.

## main source profile

Pinned source: `ba4b9b0a848b721283f48c514d67d3c7182f7d26`.

### GET `/studio-api/stories/{story_id}/author-tokens`

Operation ID: `story-server_AuthorTokensController_list`.

Signed-in story-service session and story authorization.

**TypeScript request and response**

```ts
export interface StoryServerAuthorTokensControllerListRequest {
  path: {
    story_id: string;
  };
}

export interface StoryServerAuthorTokensControllerListResponse {
  tokens: StoryServer_3130;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/studio-api/stories/00000000-0000-4000-8000-000000000001/author-tokens"
  },
  "response": {
    "status": 200,
    "body": {
      "tokens": []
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

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `story-server_AuthorTokensController_list`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `request.headers.authorization`: `fail("403", "errors.denied")`
- When `story.creator_id !== user.id`: `fail("403", "errors.denied")`
- When `context.authorization !== undefined`: `fail("401", "errors.invalid")`; `fail("401", "errors.invalid")`
- When `!match`: `fail("401", "errors.invalid")`
- When `!user`: `fail("401", "errors.invalid")`
- When `context.origin && !this.config.origins.includes(context.origin)`: `fail("403", "forbidden")`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/story-server/src/author-tokens/AuthorTokensController.ts:26`.

### POST `/studio-api/stories/{story_id}/author-tokens`

Operation ID: `story-server_AuthorTokensController_create`.

Signed-in story-service session and story authorization.

**TypeScript request and response**

```ts
export interface StoryServerAuthorTokensControllerCreateRequest {
  path: {
    story_id: string;
  };
  body: {
    hours: 1 | 8 | 24;
    /**
     * Trimmed label must contain 1–100 characters.
     */
    label: string;
    [k: string]: unknown;
  };
}

export interface StoryServerAuthorTokensControllerCreateResponse {
  created_at: string;
  expires_at: string;
  id: string;
  label: string;
  token: string;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/studio-api/stories/00000000-0000-4000-8000-000000000001/author-tokens",
    "body": {
      "hours": 1,
      "label": "0"
    }
  },
  "response": {
    "status": 201,
    "body": {
      "created_at": "example",
      "expires_at": "example",
      "id": "00000000-0000-4000-8000-000000000001",
      "label": "Continue",
      "token": "example"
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

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `story-server_AuthorTokensController_create`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `request.headers.authorization`: `fail("403", "errors.denied")`
- When `story.creator_id !== user.id`: `fail("403", "errors.denied")`
- When `context.authorization !== undefined`: `fail("401", "errors.invalid")`; `fail("401", "errors.invalid")`
- When `!match`: `fail("401", "errors.invalid")`
- When `!user`: `fail("401", "errors.invalid")`
- When `context.origin && !this.config.origins.includes(context.origin)`: `fail("403", "forbidden")`
- When `!value || typeof value !== 'object' || Array.isArray(value)`: `fail("422", "invalid_document")`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/story-server/src/author-tokens/AuthorTokensController.ts:31`.

### DELETE `/studio-api/stories/{story_id}/author-tokens/{token_id}`

Operation ID: `story-server_AuthorTokensController_revoke`.

Signed-in story-service session and story authorization.

**TypeScript request and response**

```ts
export interface StoryServerAuthorTokensControllerRevokeRequest {
  path: {
    story_id: string;
    token_id: string;
  };
}

export interface StoryServerAuthorTokensControllerRevokeResponse {
  tokens: StoryServer_3130;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "DELETE",
    "path": "/studio-api/stories/00000000-0000-4000-8000-000000000001/author-tokens/00000000-0000-4000-8000-000000000001"
  },
  "response": {
    "status": 200,
    "body": {
      "tokens": []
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
| `token_id` | path | yes | `{"type":"string"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `story-server_AuthorTokensController_revoke`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `request.headers.authorization`: `fail("403", "errors.denied")`
- When `story.creator_id !== user.id`: `fail("403", "errors.denied")`
- When `context.authorization !== undefined`: `fail("401", "errors.invalid")`; `fail("401", "errors.invalid")`
- When `!match`: `fail("401", "errors.invalid")`
- When `!user`: `fail("401", "errors.invalid")`
- When `context.origin && !this.config.origins.includes(context.origin)`: `fail("403", "forbidden")`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/story-server/src/author-tokens/AuthorTokensController.ts:39`.

