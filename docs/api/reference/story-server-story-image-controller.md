# Story Image (story service)

<!-- compatibility-profile -->

> Compatibility reference: these retained controller contracts are not the dedicated native `/v5/` API. Use [native v5](/api/native-v5), [resource catalog](/api/native-resources) and [MCP](/api/mcp) for current authoring. A document schema version does not change an endpoint family.

<!-- /compatibility-profile -->

HTTP contracts for external content clients. Choose the matching source
profile; source availability is separate from deployment. Read
[versioning](../versioning) and [errors](../errors) first.

## compatible source profile

Pinned source: `b0a23791ec265d1b8b6e9d72a355c27ad51ae656`.

### GET `/studio-api/stories/{story_id}/images/{type}/{image_id}`

Operation ID: `story-server_StoryImageController_image`.

Signed-in story-service session and story authorization.

**TypeScript request and response**

```ts
export interface StoryServerStoryImageControllerImageRequest {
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

export type StoryServerStoryImageControllerImageResponse = ArrayBuffer;
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/studio-api/stories/00000000-0000-4000-8000-000000000001/images/00000000-0000-4000-8000-000000000001/00000000-0000-4000-8000-000000000001"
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

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `story-server_StoryImageController_image`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!['blob', 'page', 'option', 'inline'].includes(type)`: `fail("422", "invalid_image_query")`
- When `path !== undefined && (typeof path !== 'string' || !/^\d+(?:\.\d+){0,63}$/.test(path))`: `fail("422", "invalid_image_query")`
- When `!image`: `fail("404", "resource_missing")`
- When `!match`: `fail("422", "invalid_image")`
- When `context.origin && !this.config.origins.includes(context.origin)`: `fail("403", "forbidden")`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/story-server/src/stories/StoryImageController.ts:15`.

