# Publication (story service)

<!-- compatibility-profile -->

> Compatibility reference: these retained controller contracts are not the dedicated native `/v5/` API. Use [native v5](/api/native-v5), [resource catalog](/api/native-resources) and [MCP](/api/mcp) for current authoring. A document schema version does not change an endpoint family.

<!-- /compatibility-profile -->

HTTP contracts for external content clients. Choose the matching source
profile; source availability is separate from deployment. Read
[versioning](../versioning) and [errors](../errors) first.

## compatible source profile

Pinned source: `b0a23791ec265d1b8b6e9d72a355c27ad51ae656`.

### POST `/studio-api/stories/{story_id}/editions/{edition_id}/capture`

Operation ID: `story-server_PublicationController_capture`.

Signed-in story-service session and story authorization.

**TypeScript request and response**

```ts
export interface StoryServerPublicationControllerCaptureRequest {
  path: {
    story_id: string;
    edition_id: string;
  };
}

export interface StoryServerPublicationControllerCaptureResponse {
  edition_id: string;
  revision: number;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/studio-api/stories/00000000-0000-4000-8000-000000000001/editions/00000000-0000-4000-8000-000000000001/capture"
  },
  "response": {
    "status": 201,
    "body": {
      "edition_id": "00000000-0000-4000-8000-000000000001",
      "revision": 1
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
| `edition_id` | path | yes | `{"type":"string"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `story-server_PublicationController_capture`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `story.creator_id !== user.id`: `fail("403", "forbidden")`
- When `!edition || edition.story_id !== story_id`: `fail("404", "edition_missing")`
- When `edition!.status === 'published' || edition!.review_status !== 'draft'`: `fail("409", "edition_already_reviewed")`
- When `!document`: `fail("404", "content_missing")`
- When `!reading || (await document_hash(reading)) !== (await document_hash(document!))`: `fail("500", "edition_capture_mismatch")`
- When `context.origin && !this.config.origins.includes(context.origin)`: `fail("403", "forbidden")`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/story-server/src/reader/PublicationController.ts:12`.

## main source profile

Pinned source: `ba4b9b0a848b721283f48c514d67d3c7182f7d26`.

### POST `/studio-api/stories/{story_id}/editions/{edition_id}/capture`

Operation ID: `story-server_PublicationController_capture`.

Signed-in story-service session and story authorization.

**TypeScript request and response**

```ts
export interface StoryServerPublicationControllerCaptureRequest {
  path: {
    story_id: string;
    edition_id: string;
  };
}

export interface StoryServerPublicationControllerCaptureResponse {
  edition_id: string;
  revision: number;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/studio-api/stories/00000000-0000-4000-8000-000000000001/editions/00000000-0000-4000-8000-000000000001/capture"
  },
  "response": {
    "status": 201,
    "body": {
      "edition_id": "00000000-0000-4000-8000-000000000001",
      "revision": 1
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
| `edition_id` | path | yes | `{"type":"string"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `story-server_PublicationController_capture`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `user.token_story_id`: `fail("403", "forbidden")`
- When `story.creator_id !== user.id`: `fail("403", "forbidden")`
- When `!edition || edition.story_id !== story_id`: `fail("404", "edition_missing")`
- When `edition!.status === 'published' || edition!.review_status !== 'draft'`: `fail("409", "edition_already_reviewed")`
- When `!document`: `fail("404", "content_missing")`
- When `!reading || (await document_hash(reading)) !== (await document_hash(document!))`: `fail("500", "edition_capture_mismatch")`
- When `context.authorization !== undefined`: `fail("401", "errors.invalid")`; `fail("401", "errors.invalid")`
- When `!match`: `fail("401", "errors.invalid")`
- When `!user`: `fail("401", "errors.invalid")`
- When `context.origin && !this.config.origins.includes(context.origin)`: `fail("403", "forbidden")`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/story-server/src/reader/PublicationController.ts:12`.

