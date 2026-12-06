# Story Export

<!-- compatibility-profile -->

> Compatibility reference: these retained controller contracts are not the dedicated native `/v5/` API. Use [native v5](/api/native-v5), [resource catalog](/api/native-resources) and [MCP](/api/mcp) for current authoring. A document schema version does not change an endpoint family.

<!-- /compatibility-profile -->

HTTP contracts for external content clients. Choose the matching source
profile; source availability is separate from deployment. Read
[versioning](../versioning) and [errors](../errors) first.

## compatible source profile

Pinned source: `b0a23791ec265d1b8b6e9d72a355c27ad51ae656`.

### GET `/stories/{story_id}/export.zip`

Operation ID: `server_StoryExportController_download`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerStoryExportControllerDownloadRequest {
  path: {
    story_id: string;
  };
  query?: {
    /**
     * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
     */
    include?: {
      [k: string]: unknown;
    };
  };
}

export type ServerStoryExportControllerDownloadResponse = ArrayBuffer;
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/export.zip"
  },
  "response": {
    "status": 200,
    "headers": {
      "Content-Type": "application/zip"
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
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `include` | query | no | `{"description":"Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.","x-typescript":"unknown"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_StoryExportController_download`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `conversation_record_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!user_id`: `throw new UnauthorizedException(text.unauthorized);`
- When `!allowed?.updates[0] || allowed.updates[0].is_deleted`: `throw new NotFoundException(text.missing);`
- When `!Array.isArray(value) || !value.length || value.some((option) => !allowed.includes(option))`: `throw new BadRequestException(text.invalid_options);`
- When `!story?.updates[0] || story.updates[0].is_deleted`: `throw new NotFoundException(text.missing);`
- When `!block || block.kind.system_key !== kind || block.part_id !== part.id || block.story_id !== part.story_id`: `throw new ConflictException( 'Block kind association is inconsistent.', );`
- When `kind === story_section_kinds.choice`: `throw new ConflictException('Choice association is missing.');`
- When `!snapshot || !choice`: `throw new ConflictException('Choice association is missing.');`
- When `!condition`: `throw new ConflictException('Condition association is missing.');`
- When `row.graph?.deleted_at`: `throw new NotFoundException(text.missing);`
- When `!file || image?.updates[0]?.is_deleted`: `throw new Error(text.missing_image);`
- When `file_provider_kind() === file_providers.local`: `throw new Error(text.invalid_path);`
- When `!target.startsWith(root + sep)`: `throw new Error(text.invalid_path);`
- When `!response.ok || !response.body`: `throw new Error(text.request_failed);`
- When `!document || typeof document !== 'object' || !('root' in document)`: `throw new Error('Invalid Lexical document in story export.');`
- When `root.type !== 'root' || !Array.isArray(root.children)`: `throw new Error('Invalid Lexical root in story export.');`
- When `typeof value !== 'string'`: `throw new BadRequestException(text.invalid_options);`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/export/StoryExportController.ts:19`.

## main source profile

Pinned source: `ba4b9b0a848b721283f48c514d67d3c7182f7d26`.

### GET `/stories/{story_id}/export.zip`

Operation ID: `server_StoryExportController_download`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerStoryExportControllerDownloadRequest {
  path: {
    story_id: string;
  };
  query?: {
    /**
     * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
     */
    include?: {
      [k: string]: unknown;
    };
  };
}

export type ServerStoryExportControllerDownloadResponse = ArrayBuffer;
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/export.zip"
  },
  "response": {
    "status": 200,
    "headers": {
      "Content-Type": "application/zip"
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
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `include` | query | no | `{"description":"Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.","x-typescript":"unknown"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_StoryExportController_download`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `conversation_record_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!user_id`: `throw new UnauthorizedException(text.unauthorized);`
- When `!allowed?.updates[0] || allowed.updates[0].is_deleted`: `throw new NotFoundException(text.missing);`
- When `!Array.isArray(value) || !value.length || value.some((option) => !allowed.includes(option))`: `throw new BadRequestException(text.invalid_options);`
- When `!story?.updates[0] || story.updates[0].is_deleted`: `throw new NotFoundException(text.missing);`
- When `!block || block.kind.system_key !== kind || block.part_id !== part.id || block.story_id !== part.story_id`: `throw new ConflictException( 'Block kind association is inconsistent.', );`
- When `kind === story_section_kinds.choice`: `throw new ConflictException('Choice association is missing.');`
- When `!snapshot || !choice`: `throw new ConflictException('Choice association is missing.');`
- When `!condition`: `throw new ConflictException('Condition association is missing.');`
- When `row.graph?.deleted_at`: `throw new NotFoundException(text.missing);`
- When `!file || image?.updates[0]?.is_deleted`: `throw new Error(text.missing_image);`
- When `file_provider_kind() === file_providers.local`: `throw new Error(text.invalid_path);`
- When `!target.startsWith(root + sep)`: `throw new Error(text.invalid_path);`
- When `!response.ok || !response.body`: `throw new Error(text.request_failed);`
- When `!document || typeof document !== 'object' || !('root' in document)`: `throw new Error('Invalid Lexical document in story export.');`
- When `root.type !== 'root' || !Array.isArray(root.children)`: `throw new Error('Invalid Lexical root in story export.');`
- When `typeof value !== 'string'`: `throw new BadRequestException(text.invalid_options);`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/export/StoryExportController.ts:19`.

