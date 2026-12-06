# Image Records

<!-- compatibility-profile -->

> Compatibility reference: these retained controller contracts are not the dedicated native `/v5/` API. Use [native v5](/api/native-v5), [resource catalog](/api/native-resources) and [MCP](/api/mcp) for current authoring. A document schema version does not change an endpoint family.

<!-- /compatibility-profile -->

HTTP contracts for external content clients. Choose the matching source
profile; source availability is separate from deployment. Read
[versioning](../versioning) and [errors](../errors) first.

## compatible source profile

Pinned source: `b0a23791ec265d1b8b6e9d72a355c27ad51ae656`.

### GET `/image-input/records`

Operation ID: `server_ImageRecordsController_catalog`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerImageRecordsControllerCatalogRequest {}

export type ServerImageRecordsControllerCatalogResponse = ImageInputRecord1[];
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/image-input/records"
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



Uses the [record concurrency contract](../concurrency).

**Parameters**

No explicit path or named query parameters.

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_ImageRecordsController_catalog`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!user_id || !await this.users.active(user_id)`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/image-catalog/ImageRecordsController.ts:29`.

### POST `/image-input/records`

Operation ID: `server_ImageRecordsController_create`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerImageRecordsControllerCreateRequest {
  body: {
    filename?: string;
    origin?: "upload" | "generated";
    retained?: boolean;
    appearance?: {
      crop: boolean;
      crop_bottom: number;
      crop_left: number;
      crop_right: number;
      crop_top: number;
      fill: boolean;
      fill_color: string;
      fit?: "contain" | "cover";
      height: number;
      horizontal?: "left" | "center" | "right";
      stroke: boolean;
      stroke_color: string;
      stroke_width: number;
      vertical?: "top" | "center" | "bottom";
      width: number;
    };
    context_id: string;
    data_url?: string;
    maturity_level?: number;
    name?: string;
    source_data_url?: string;
    story_id?: string;
  };
}

export interface ServerImageRecordsControllerCreateResponse {
  usage?: AiGenerationUsage;
  filename?: Server_95;
  origin?: Server_19879;
  appearance?: ImageAppearance;
  source_height: number;
  source_url: string;
  source_width: number;
  story_id: Server_517;
  maturity_level?: Server_622;
  byte_size: number;
  height: number;
  id: string;
  name: string;
  url: string;
  width: number;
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
    "path": "/image-input/records",
    "body": {
      "context_id": "00000000-0000-4000-8000-000000000001"
    }
  },
  "response": {
    "status": 201,
    "body": {
      "source_height": 0,
      "source_url": "https://media.example.invalid/example.webp",
      "source_width": 0,
      "story_id": "00000000-0000-4000-8000-000000000001",
      "byte_size": 0,
      "height": 0,
      "id": "00000000-0000-4000-8000-000000000001",
      "name": "Arrival",
      "url": "https://media.example.invalid/example.webp",
      "width": 0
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

No explicit path or named query parameters.

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_ImageRecordsController_create`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `image_record_write_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!parsed.success`: `throw new BadRequestException(text.invalid_image);`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `context?.released_at`: `throw new ForbiddenException();`
- When `!image || image.updates[0]?.is_deleted`: `throw new NotFoundException();`
- When `image.creator_id !== user_id || image.blocked_at || image.flagged_pornography`: `throw new ForbiddenException();`
- When `image.blocked_at || image.flagged_pornography || image.updates[0]?.is_deleted`: `throw new ForbiddenException();`
- When `!bytes?.length || bytes.length > 12 * 1024 * 1024`: `throw new BadRequestException(text.invalid_image);`
- When `!/^[a-z_]+$/.test(lock.source)`: `throw new TypeError('Invalid record lock source.');`
- When `keys.some((key) => !/^[a-z_]+$/.test(key))`: `throw new TypeError('Invalid record lock key.');`
- When `!Number.isInteger(level) || Number(level) < 1 || Number(level) > 4`: `throw new BadRequestException(text.image_rating_invalid);`
- When `!image`: `throw new NotFoundException();`
- When `!admin && (image.blocked_at || (image.creator_id !== user_id && image.story?.creator_id !== user_id))`: `throw new ForbiddenException();`
- When `image.blocked_at || image.flagged_pornography || image.maturity_level === 5`: `throw new ForbiddenException(text.image_rating_moderated);`
- When `!admin && maturity_level < image.maturity_level`: `throw new ForbiddenException(text.image_rating_moderated);`
- When `maturity_level < decision.to_level`: `throw new ForbiddenException(text.image_rating_moderated);`
- When `!user_id || !await this.users.active(user_id)`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/image-catalog/ImageRecordsController.ts:34`.

### GET `/image-input/records/{image_id}`

Operation ID: `server_ImageRecordsController_read`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerImageRecordsControllerReadRequest {
  path: {
    image_id: string;
  };
}

export interface ServerImageRecordsControllerReadResponse {
  usage?: AiGenerationUsage;
  filename?: Server_95;
  origin?: Server_19879;
  appearance?: ImageAppearance;
  source_height: number;
  source_url: string;
  source_width: number;
  story_id: Server_517;
  maturity_level?: Server_622;
  byte_size: number;
  height: number;
  id: string;
  name: string;
  url: string;
  width: number;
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
    "method": "GET",
    "path": "/image-input/records/00000000-0000-4000-8000-000000000001"
  },
  "response": {
    "status": 200,
    "body": {
      "source_height": 0,
      "source_url": "https://media.example.invalid/example.webp",
      "source_width": 0,
      "story_id": "00000000-0000-4000-8000-000000000001",
      "byte_size": 0,
      "height": 0,
      "id": "00000000-0000-4000-8000-000000000001",
      "name": "Arrival",
      "url": "https://media.example.invalid/example.webp",
      "width": 0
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
| `image_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_ImageRecordsController_read`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!image || image.updates[0]?.is_deleted`: `throw new NotFoundException();`
- When `image.creator_id !== user_id || image.blocked_at || image.flagged_pornography`: `throw new ForbiddenException();`
- When `!user_id || !await this.users.active(user_id)`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/image-catalog/ImageRecordsController.ts:41`.

### GET `/image-input/records/{image_id}/events`

Operation ID: `server_ImageRecordsController_events`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerImageRecordsControllerEventsRequest {
  path: {
    image_id: string;
  };
}

export interface ServerImageRecordsControllerEventsResponse {
  data: ImageInputRecord;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/image-input/records/00000000-0000-4000-8000-000000000001/events"
  },
  "response": {
    "status": 200,
    "events": [
      {
        "data": {
          "source_height": 0,
          "source_url": "https://media.example.invalid/example.webp",
          "source_width": 0,
          "story_id": "00000000-0000-4000-8000-000000000001",
          "byte_size": 0,
          "height": 0,
          "id": "00000000-0000-4000-8000-000000000001",
          "name": "Arrival",
          "url": "https://media.example.invalid/example.webp",
          "width": 0
        }
      }
    ]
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
| `image_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_ImageRecordsController_events`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!image || image.updates[0]?.is_deleted`: `throw new NotFoundException();`
- When `image.creator_id !== user_id || image.blocked_at || image.flagged_pornography`: `throw new ForbiddenException();`
- When `!user_id || !await this.users.active(user_id)`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/image-catalog/ImageRecordsController.ts:47`.

### PATCH `/image-input/records/{image_id}`

Operation ID: `server_ImageRecordsController_write`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerImageRecordsControllerWriteRequest {
  path: {
    image_id: string;
  };
  body: {
    filename?: string;
    origin?: "upload" | "generated";
    retained?: boolean;
    appearance?: {
      crop: boolean;
      crop_bottom: number;
      crop_left: number;
      crop_right: number;
      crop_top: number;
      fill: boolean;
      fill_color: string;
      fit?: "contain" | "cover";
      height: number;
      horizontal?: "left" | "center" | "right";
      stroke: boolean;
      stroke_color: string;
      stroke_width: number;
      vertical?: "top" | "center" | "bottom";
      width: number;
    };
    context_id: string;
    data_url?: string;
    maturity_level?: number;
    name?: string;
    source_data_url?: string;
    story_id?: string;
  };
}

export interface ServerImageRecordsControllerWriteResponse {
  usage?: AiGenerationUsage;
  filename?: Server_95;
  origin?: Server_19879;
  appearance?: ImageAppearance;
  source_height: number;
  source_url: string;
  source_width: number;
  story_id: Server_517;
  maturity_level?: Server_622;
  byte_size: number;
  height: number;
  id: string;
  name: string;
  url: string;
  width: number;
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
    "method": "PATCH",
    "path": "/image-input/records/00000000-0000-4000-8000-000000000001",
    "body": {
      "context_id": "00000000-0000-4000-8000-000000000001"
    }
  },
  "response": {
    "status": 200,
    "body": {
      "source_height": 0,
      "source_url": "https://media.example.invalid/example.webp",
      "source_width": 0,
      "story_id": "00000000-0000-4000-8000-000000000001",
      "byte_size": 0,
      "height": 0,
      "id": "00000000-0000-4000-8000-000000000001",
      "name": "Arrival",
      "url": "https://media.example.invalid/example.webp",
      "width": 0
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
| `image_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_ImageRecordsController_write`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `image_record_write_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!parsed.success`: `throw new BadRequestException(text.invalid_image);`
- When `image.blocked_at || image.flagged_pornography || image.updates[0]?.is_deleted`: `throw new ForbiddenException();`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `!image || image.updates[0]?.is_deleted`: `throw new NotFoundException();`
- When `image.creator_id !== user_id || image.blocked_at || image.flagged_pornography`: `throw new ForbiddenException();`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `context?.released_at`: `throw new ForbiddenException();`
- When `!bytes?.length || bytes.length > 12 * 1024 * 1024`: `throw new BadRequestException(text.invalid_image);`
- When `after > before && after > cap_mb * storage_bytes_per_mb`: `throw new ForbiddenException(text.cap_reached);`
- When `!/^[a-z_]+$/.test(lock.source)`: `throw new TypeError('Invalid record lock source.');`
- When `keys.some((key) => !/^[a-z_]+$/.test(key))`: `throw new TypeError('Invalid record lock key.');`
- When `!current`: `throw new HttpException( { code: 'record_deleted', current: null, message: text.deleted }, 410, );`
- When `typeof expected !== 'string' || !expected`: `throw new HttpException( { code: 'version_required', message: text.required, current, version_id }, 428, );`
- When `expected !== version_id || (expected_key && expected_key !== key)`: `throw new HttpException( { code: 'version_conflict', current, message: text.conflict, version_id }, 409, );`
- When `!Number.isInteger(level) || Number(level) < 1 || Number(level) > 4`: `throw new BadRequestException(text.image_rating_invalid);`
- When `!image`: `throw new NotFoundException();`
- When `!admin && (image.blocked_at || (image.creator_id !== user_id && image.story?.creator_id !== user_id))`: `throw new ForbiddenException();`
- When `image.blocked_at || image.flagged_pornography || image.maturity_level === 5`: `throw new ForbiddenException(text.image_rating_moderated);`
- When `!admin && maturity_level < image.maturity_level`: `throw new ForbiddenException(text.image_rating_moderated);`
- When `maturity_level < decision.to_level`: `throw new ForbiddenException(text.image_rating_moderated);`
- When `deleted.some(result => !result.ok)`: `throw new Error(text.cleanup_failed);`
- When `!user_id || !await this.users.active(user_id)`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/image-catalog/ImageRecordsController.ts:55`.

### POST `/image-input/records/{image_id}/lease`

Operation ID: `server_ImageRecordsController_lease`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerImageRecordsControllerLeaseRequest {
  path: {
    image_id: string;
  };
  body: {
    context_id: string;
  };
}

export interface ServerImageRecordsControllerLeaseResponse {
  usage?: AiGenerationUsage;
  filename?: Server_95;
  origin?: Server_19879;
  appearance?: ImageAppearance;
  source_height: number;
  source_url: string;
  source_width: number;
  story_id: Server_517;
  maturity_level?: Server_622;
  byte_size: number;
  height: number;
  id: string;
  name: string;
  url: string;
  width: number;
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
    "path": "/image-input/records/00000000-0000-4000-8000-000000000001/lease",
    "body": {
      "context_id": "00000000-0000-4000-8000-000000000001"
    }
  },
  "response": {
    "status": 201,
    "body": {
      "source_height": 0,
      "source_url": "https://media.example.invalid/example.webp",
      "source_width": 0,
      "story_id": "00000000-0000-4000-8000-000000000001",
      "byte_size": 0,
      "height": 0,
      "id": "00000000-0000-4000-8000-000000000001",
      "name": "Arrival",
      "url": "https://media.example.invalid/example.webp",
      "width": 0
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
| `image_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_ImageRecordsController_lease`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `image_context_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!parsed.success`: `throw new BadRequestException();`
- When `!image || image.updates[0]?.is_deleted`: `throw new NotFoundException();`
- When `image.creator_id !== user_id || image.blocked_at || image.flagged_pornography`: `throw new ForbiddenException();`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `context?.released_at`: `throw new ForbiddenException();`
- When `!user_id || !await this.users.active(user_id)`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/image-catalog/ImageRecordsController.ts:63`.

### POST `/image-input/records/{image_id}/generate`

Operation ID: `server_ImageRecordsController_generate`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerImageRecordsControllerGenerateRequest {
  path: {
    image_id: string;
  };
  body: {
    context_id: string;
    prompt: string;
    /**
     * @maxItems 3
     */
    reference_image_ids?: string[];
  };
}

export interface ServerImageRecordsControllerGenerateResponse {
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  usage: {
    [k: string]: unknown;
  };
  filename?: Server_95;
  origin?: Server_19879;
  appearance?: ImageAppearance;
  source_height: number;
  source_url: string;
  source_width: number;
  story_id: Server_517;
  maturity_level?: Server_622;
  byte_size: number;
  height: number;
  id: string;
  name: string;
  url: string;
  width: number;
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
    "path": "/image-input/records/00000000-0000-4000-8000-000000000001/generate",
    "body": {
      "context_id": "00000000-0000-4000-8000-000000000001",
      "prompt": "example"
    }
  },
  "response": {
    "status": 201,
    "body": {
      "usage": {},
      "source_height": 0,
      "source_url": "https://media.example.invalid/example.webp",
      "source_width": 0,
      "story_id": "00000000-0000-4000-8000-000000000001",
      "byte_size": 0,
      "height": 0,
      "id": "00000000-0000-4000-8000-000000000001",
      "name": "Arrival",
      "url": "https://media.example.invalid/example.webp",
      "width": 0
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
| `image_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_ImageRecordsController_generate`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `image_record_generate_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!parsed.success`: `throw new BadRequestException(text.invalid_prompt);`
- When `!await this.users.can(user_id, accessActions.story_create)`: `throw new ForbiddenException();`
- When `!image || image.updates[0]?.is_deleted`: `throw new NotFoundException();`
- When `image.creator_id !== user_id || image.blocked_at || image.flagged_pornography`: `throw new ForbiddenException();`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `context?.released_at`: `throw new ForbiddenException();`
- When `!current`: `throw new HttpException( { code: 'record_deleted', current: null, message: text.deleted }, 410, );`
- When `typeof expected !== 'string' || !expected`: `throw new HttpException( { code: 'version_required', message: text.required, current, version_id }, 428, );`
- When `expected !== version_id || (expected_key && expected_key !== key)`: `throw new HttpException( { code: 'version_conflict', current, message: text.conflict, version_id }, 409, );`
- When `!path`: `throw new NotFoundException();`
- When `!key`: `throw new ServiceUnavailableException(text.key_missing);`
- When `!response.ok`: `throw new Error(text.failed);`
- When `!base64`: `throw new Error(text.failed);`
- When `!metadata.width || !metadata.height`: `throw new Error(text.failed);`
- When `image.blocked_at || image.flagged_pornography || image.updates[0]?.is_deleted`: `throw new ForbiddenException();`
- When `!bytes?.length || bytes.length > 12 * 1024 * 1024`: `throw new BadRequestException(text.invalid_image);`
- When `!/^[a-z_]+$/.test(lock.source)`: `throw new TypeError('Invalid record lock source.');`
- When `keys.some((key) => !/^[a-z_]+$/.test(key))`: `throw new TypeError('Invalid record lock key.');`
- When `!Number.isInteger(level) || Number(level) < 1 || Number(level) > 4`: `throw new BadRequestException(text.image_rating_invalid);`
- When `!image`: `throw new NotFoundException();`
- When `!admin && (image.blocked_at || (image.creator_id !== user_id && image.story?.creator_id !== user_id))`: `throw new ForbiddenException();`
- When `image.blocked_at || image.flagged_pornography || image.maturity_level === 5`: `throw new ForbiddenException(text.image_rating_moderated);`
- When `!admin && maturity_level < image.maturity_level`: `throw new ForbiddenException(text.image_rating_moderated);`
- When `maturity_level < decision.to_level`: `throw new ForbiddenException(text.image_rating_moderated);`
- When `!user_id || !await this.users.active(user_id)`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/image-catalog/ImageRecordsController.ts:72`.

### GET `/image-input/records/{image_id}/public`

Operation ID: `server_ImageRecordsController_public_file`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerImageRecordsControllerPublicFileRequest {
  path: {
    image_id: string;
  };
}

export type ServerImageRecordsControllerPublicFileResponse = ArrayBuffer;
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/image-input/records/00000000-0000-4000-8000-000000000001/public"
  },
  "response": {
    "status": 200,
    "headers": {
      "Content-Type": "image/webp"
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
| `image_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_ImageRecordsController_public_file`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!image || image.updates[0]?.is_deleted`: `throw new NotFoundException();`
- When `!linked && image.creator_id !== user_id`: `throw new NotFoundException();`
- When `!posts.some((post) => post.published_maturity_level <= reader.level)`: `throw new NotFoundException();`
- When `image.blocked_at && (!user_id || !await prisma.userRole.findFirst({ where: { user_id, role: { actions: { some: { action: accessActions.admin_access } } }, } }))`: `throw new ForbiddenException('This image is blocked.');`
- When `rating > reader.level`: `throw new ForbiddenException('This image is restricted.');`
- When `!path`: `throw new NotFoundException();`
- When `image.creator_id !== user_id || image.blocked_at || image.flagged_pornography`: `throw new ForbiddenException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/image-catalog/ImageRecordsController.ts:80`.

### GET `/image-input/records/{image_id}/file`

Operation ID: `server_ImageRecordsController_file`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerImageRecordsControllerFileRequest {
  path: {
    image_id: string;
  };
}

export type ServerImageRecordsControllerFileResponse = ArrayBuffer;
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/image-input/records/00000000-0000-4000-8000-000000000001/file"
  },
  "response": {
    "status": 200,
    "headers": {
      "Content-Type": "image/webp"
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
| `image_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_ImageRecordsController_file`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!path`: `throw new NotFoundException();`
- When `!image || image.updates[0]?.is_deleted`: `throw new NotFoundException();`
- When `image.creator_id !== user_id || image.blocked_at || image.flagged_pornography`: `throw new ForbiddenException();`
- When `!user_id || !await this.users.active(user_id)`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/image-catalog/ImageRecordsController.ts:88`.

### GET `/image-input/records/{image_id}/source`

Operation ID: `server_ImageRecordsController_source`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerImageRecordsControllerSourceRequest {
  path: {
    image_id: string;
  };
}

export type ServerImageRecordsControllerSourceResponse = ArrayBuffer;
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/image-input/records/00000000-0000-4000-8000-000000000001/source"
  },
  "response": {
    "status": 200,
    "headers": {
      "Content-Type": "image/webp"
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
| `image_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_ImageRecordsController_source`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!path`: `throw new NotFoundException();`
- When `!image || image.updates[0]?.is_deleted`: `throw new NotFoundException();`
- When `image.creator_id !== user_id || image.blocked_at || image.flagged_pornography`: `throw new ForbiddenException();`
- When `!user_id || !await this.users.active(user_id)`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/image-catalog/ImageRecordsController.ts:95`.

### DELETE `/image-input/records/contexts/{context_id}`

Operation ID: `server_ImageRecordsController_release`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerImageRecordsControllerReleaseRequest {
  path: {
    context_id: string;
  };
}

export interface ServerImageRecordsControllerReleaseResponse {
  removed: Server_176;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "DELETE",
    "path": "/image-input/records/contexts/00000000-0000-4000-8000-000000000001"
  },
  "response": {
    "status": 200,
    "body": {
      "removed": []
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
| `context_id` | path | yes | `{"type":"string"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_ImageRecordsController_release`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `image_context_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!parsed.success`: `throw new BadRequestException();`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!user_id || !await this.users.active(user_id)`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/image-catalog/ImageRecordsController.ts:102`.

## main source profile

Pinned source: `ba4b9b0a848b721283f48c514d67d3c7182f7d26`.

### GET `/image-input/records`

Operation ID: `server_ImageRecordsController_catalog`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerImageRecordsControllerCatalogRequest {}

export type ServerImageRecordsControllerCatalogResponse = ImageInputRecord1[];
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/image-input/records"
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



Uses the [record concurrency contract](../concurrency).

**Parameters**

No explicit path or named query parameters.

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_ImageRecordsController_catalog`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!user_id || !await this.users.active(user_id)`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/image-catalog/ImageRecordsController.ts:29`.

### POST `/image-input/records`

Operation ID: `server_ImageRecordsController_create`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerImageRecordsControllerCreateRequest {
  body: {
    filename?: string;
    origin?: "upload" | "generated";
    retained?: boolean;
    appearance?: {
      max_height?: number;
      crop: boolean;
      crop_bottom: number;
      crop_left: number;
      crop_right: number;
      crop_top: number;
      fill: boolean;
      fill_color: string;
      fit?: "contain" | "cover";
      height: number;
      horizontal?: "left" | "center" | "right";
      stroke: boolean;
      stroke_color: string;
      stroke_width: number;
      vertical?: "top" | "center" | "bottom";
      width: number;
    };
    context_id: string;
    data_url?: string;
    maturity_level?: number;
    name?: string;
    source_data_url?: string;
    story_id?: string;
  };
}

export interface ServerImageRecordsControllerCreateResponse {
  usage?: AiGenerationUsage;
  filename?: Server_95;
  origin?: Server_19879;
  appearance?: ImageAppearance;
  source_height: number;
  source_url: string;
  source_width: number;
  story_id: Server_517;
  maturity_level?: Server_622;
  byte_size: number;
  height: number;
  id: string;
  name: string;
  url: string;
  width: number;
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
    "path": "/image-input/records",
    "body": {
      "context_id": "00000000-0000-4000-8000-000000000001"
    }
  },
  "response": {
    "status": 201,
    "body": {
      "source_height": 0,
      "source_url": "https://media.example.invalid/example.webp",
      "source_width": 0,
      "story_id": "00000000-0000-4000-8000-000000000001",
      "byte_size": 0,
      "height": 0,
      "id": "00000000-0000-4000-8000-000000000001",
      "name": "Arrival",
      "url": "https://media.example.invalid/example.webp",
      "width": 0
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

No explicit path or named query parameters.

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_ImageRecordsController_create`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `image_record_write_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!parsed.success`: `throw new BadRequestException(text.invalid_image);`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `context?.released_at`: `throw new ForbiddenException();`
- When `!image || image.updates[0]?.is_deleted`: `throw new NotFoundException();`
- When `image.creator_id !== user_id || image.blocked_at || image.flagged_pornography`: `throw new ForbiddenException();`
- When `image.blocked_at || image.flagged_pornography || image.updates[0]?.is_deleted`: `throw new ForbiddenException();`
- When `!bytes?.length || bytes.length > 12 * 1024 * 1024`: `throw new BadRequestException(text.invalid_image);`
- When `!/^[a-z_]+$/.test(lock.source)`: `throw new TypeError('Invalid record lock source.');`
- When `keys.some((key) => !/^[a-z_]+$/.test(key))`: `throw new TypeError('Invalid record lock key.');`
- When `!Number.isInteger(level) || Number(level) < 1 || Number(level) > 4`: `throw new BadRequestException(text.image_rating_invalid);`
- When `!image`: `throw new NotFoundException();`
- When `!admin && (image.blocked_at || (image.creator_id !== user_id && image.story?.creator_id !== user_id))`: `throw new ForbiddenException();`
- When `image.blocked_at || image.flagged_pornography || image.maturity_level === 5`: `throw new ForbiddenException(text.image_rating_moderated);`
- When `!admin && maturity_level < image.maturity_level`: `throw new ForbiddenException(text.image_rating_moderated);`
- When `maturity_level < decision.to_level`: `throw new ForbiddenException(text.image_rating_moderated);`
- When `!user_id || !await this.users.active(user_id)`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/image-catalog/ImageRecordsController.ts:34`.

### GET `/image-input/records/{image_id}`

Operation ID: `server_ImageRecordsController_read`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerImageRecordsControllerReadRequest {
  path: {
    image_id: string;
  };
}

export interface ServerImageRecordsControllerReadResponse {
  usage?: AiGenerationUsage;
  filename?: Server_95;
  origin?: Server_19879;
  appearance?: ImageAppearance;
  source_height: number;
  source_url: string;
  source_width: number;
  story_id: Server_517;
  maturity_level?: Server_622;
  byte_size: number;
  height: number;
  id: string;
  name: string;
  url: string;
  width: number;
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
    "method": "GET",
    "path": "/image-input/records/00000000-0000-4000-8000-000000000001"
  },
  "response": {
    "status": 200,
    "body": {
      "source_height": 0,
      "source_url": "https://media.example.invalid/example.webp",
      "source_width": 0,
      "story_id": "00000000-0000-4000-8000-000000000001",
      "byte_size": 0,
      "height": 0,
      "id": "00000000-0000-4000-8000-000000000001",
      "name": "Arrival",
      "url": "https://media.example.invalid/example.webp",
      "width": 0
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
| `image_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_ImageRecordsController_read`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!image || image.updates[0]?.is_deleted`: `throw new NotFoundException();`
- When `image.creator_id !== user_id || image.blocked_at || image.flagged_pornography`: `throw new ForbiddenException();`
- When `!user_id || !await this.users.active(user_id)`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/image-catalog/ImageRecordsController.ts:41`.

### GET `/image-input/records/{image_id}/events`

Operation ID: `server_ImageRecordsController_events`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerImageRecordsControllerEventsRequest {
  path: {
    image_id: string;
  };
}

export interface ServerImageRecordsControllerEventsResponse {
  data: ImageInputRecord;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/image-input/records/00000000-0000-4000-8000-000000000001/events"
  },
  "response": {
    "status": 200,
    "events": [
      {
        "data": {
          "source_height": 0,
          "source_url": "https://media.example.invalid/example.webp",
          "source_width": 0,
          "story_id": "00000000-0000-4000-8000-000000000001",
          "byte_size": 0,
          "height": 0,
          "id": "00000000-0000-4000-8000-000000000001",
          "name": "Arrival",
          "url": "https://media.example.invalid/example.webp",
          "width": 0
        }
      }
    ]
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
| `image_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_ImageRecordsController_events`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!image || image.updates[0]?.is_deleted`: `throw new NotFoundException();`
- When `image.creator_id !== user_id || image.blocked_at || image.flagged_pornography`: `throw new ForbiddenException();`
- When `!user_id || !await this.users.active(user_id)`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/image-catalog/ImageRecordsController.ts:47`.

### PATCH `/image-input/records/{image_id}`

Operation ID: `server_ImageRecordsController_write`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerImageRecordsControllerWriteRequest {
  path: {
    image_id: string;
  };
  body: {
    filename?: string;
    origin?: "upload" | "generated";
    retained?: boolean;
    appearance?: {
      max_height?: number;
      crop: boolean;
      crop_bottom: number;
      crop_left: number;
      crop_right: number;
      crop_top: number;
      fill: boolean;
      fill_color: string;
      fit?: "contain" | "cover";
      height: number;
      horizontal?: "left" | "center" | "right";
      stroke: boolean;
      stroke_color: string;
      stroke_width: number;
      vertical?: "top" | "center" | "bottom";
      width: number;
    };
    context_id: string;
    data_url?: string;
    maturity_level?: number;
    name?: string;
    source_data_url?: string;
    story_id?: string;
  };
}

export interface ServerImageRecordsControllerWriteResponse {
  usage?: AiGenerationUsage;
  filename?: Server_95;
  origin?: Server_19879;
  appearance?: ImageAppearance;
  source_height: number;
  source_url: string;
  source_width: number;
  story_id: Server_517;
  maturity_level?: Server_622;
  byte_size: number;
  height: number;
  id: string;
  name: string;
  url: string;
  width: number;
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
    "method": "PATCH",
    "path": "/image-input/records/00000000-0000-4000-8000-000000000001",
    "body": {
      "context_id": "00000000-0000-4000-8000-000000000001"
    }
  },
  "response": {
    "status": 200,
    "body": {
      "source_height": 0,
      "source_url": "https://media.example.invalid/example.webp",
      "source_width": 0,
      "story_id": "00000000-0000-4000-8000-000000000001",
      "byte_size": 0,
      "height": 0,
      "id": "00000000-0000-4000-8000-000000000001",
      "name": "Arrival",
      "url": "https://media.example.invalid/example.webp",
      "width": 0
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
| `image_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_ImageRecordsController_write`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `image_record_write_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!parsed.success`: `throw new BadRequestException(text.invalid_image);`
- When `image.blocked_at || image.flagged_pornography || image.updates[0]?.is_deleted`: `throw new ForbiddenException();`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `!image || image.updates[0]?.is_deleted`: `throw new NotFoundException();`
- When `image.creator_id !== user_id || image.blocked_at || image.flagged_pornography`: `throw new ForbiddenException();`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `context?.released_at`: `throw new ForbiddenException();`
- When `!bytes?.length || bytes.length > 12 * 1024 * 1024`: `throw new BadRequestException(text.invalid_image);`
- When `after > before && after > cap_mb * storage_bytes_per_mb`: `throw new ForbiddenException(text.cap_reached);`
- When `!/^[a-z_]+$/.test(lock.source)`: `throw new TypeError('Invalid record lock source.');`
- When `keys.some((key) => !/^[a-z_]+$/.test(key))`: `throw new TypeError('Invalid record lock key.');`
- When `!current`: `throw new HttpException( { code: 'record_deleted', current: null, message: text.deleted }, 410, );`
- When `typeof expected !== 'string' || !expected`: `throw new HttpException( { code: 'version_required', message: text.required, current, version_id }, 428, );`
- When `expected !== version_id || (expected_key && expected_key !== key)`: `throw new HttpException( { code: 'version_conflict', current, message: text.conflict, version_id }, 409, );`
- When `!Number.isInteger(level) || Number(level) < 1 || Number(level) > 4`: `throw new BadRequestException(text.image_rating_invalid);`
- When `!image`: `throw new NotFoundException();`
- When `!admin && (image.blocked_at || (image.creator_id !== user_id && image.story?.creator_id !== user_id))`: `throw new ForbiddenException();`
- When `image.blocked_at || image.flagged_pornography || image.maturity_level === 5`: `throw new ForbiddenException(text.image_rating_moderated);`
- When `!admin && maturity_level < image.maturity_level`: `throw new ForbiddenException(text.image_rating_moderated);`
- When `maturity_level < decision.to_level`: `throw new ForbiddenException(text.image_rating_moderated);`
- When `deleted.some(result => !result.ok)`: `throw new Error(text.cleanup_failed);`
- When `!user_id || !await this.users.active(user_id)`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/image-catalog/ImageRecordsController.ts:55`.

### POST `/image-input/records/{image_id}/lease`

Operation ID: `server_ImageRecordsController_lease`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerImageRecordsControllerLeaseRequest {
  path: {
    image_id: string;
  };
  body: {
    context_id: string;
  };
}

export interface ServerImageRecordsControllerLeaseResponse {
  usage?: AiGenerationUsage;
  filename?: Server_95;
  origin?: Server_19879;
  appearance?: ImageAppearance;
  source_height: number;
  source_url: string;
  source_width: number;
  story_id: Server_517;
  maturity_level?: Server_622;
  byte_size: number;
  height: number;
  id: string;
  name: string;
  url: string;
  width: number;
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
    "path": "/image-input/records/00000000-0000-4000-8000-000000000001/lease",
    "body": {
      "context_id": "00000000-0000-4000-8000-000000000001"
    }
  },
  "response": {
    "status": 201,
    "body": {
      "source_height": 0,
      "source_url": "https://media.example.invalid/example.webp",
      "source_width": 0,
      "story_id": "00000000-0000-4000-8000-000000000001",
      "byte_size": 0,
      "height": 0,
      "id": "00000000-0000-4000-8000-000000000001",
      "name": "Arrival",
      "url": "https://media.example.invalid/example.webp",
      "width": 0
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
| `image_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_ImageRecordsController_lease`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `image_context_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!parsed.success`: `throw new BadRequestException();`
- When `!image || image.updates[0]?.is_deleted`: `throw new NotFoundException();`
- When `image.creator_id !== user_id || image.blocked_at || image.flagged_pornography`: `throw new ForbiddenException();`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `context?.released_at`: `throw new ForbiddenException();`
- When `!user_id || !await this.users.active(user_id)`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/image-catalog/ImageRecordsController.ts:63`.

### POST `/image-input/records/{image_id}/generate`

Operation ID: `server_ImageRecordsController_generate`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerImageRecordsControllerGenerateRequest {
  path: {
    image_id: string;
  };
  body: {
    context_id: string;
    prompt: string;
    /**
     * @maxItems 3
     */
    reference_image_ids?: string[];
  };
}

export interface ServerImageRecordsControllerGenerateResponse {
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  usage: {
    [k: string]: unknown;
  };
  filename?: Server_95;
  origin?: Server_19879;
  appearance?: ImageAppearance;
  source_height: number;
  source_url: string;
  source_width: number;
  story_id: Server_517;
  maturity_level?: Server_622;
  byte_size: number;
  height: number;
  id: string;
  name: string;
  url: string;
  width: number;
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
    "path": "/image-input/records/00000000-0000-4000-8000-000000000001/generate",
    "body": {
      "context_id": "00000000-0000-4000-8000-000000000001",
      "prompt": "example"
    }
  },
  "response": {
    "status": 201,
    "body": {
      "usage": {},
      "source_height": 0,
      "source_url": "https://media.example.invalid/example.webp",
      "source_width": 0,
      "story_id": "00000000-0000-4000-8000-000000000001",
      "byte_size": 0,
      "height": 0,
      "id": "00000000-0000-4000-8000-000000000001",
      "name": "Arrival",
      "url": "https://media.example.invalid/example.webp",
      "width": 0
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
| `image_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_ImageRecordsController_generate`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `image_record_generate_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!parsed.success`: `throw new BadRequestException(text.invalid_prompt);`
- When `!await this.users.can(user_id, accessActions.story_create)`: `throw new ForbiddenException();`
- When `!image || image.updates[0]?.is_deleted`: `throw new NotFoundException();`
- When `image.creator_id !== user_id || image.blocked_at || image.flagged_pornography`: `throw new ForbiddenException();`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `context?.released_at`: `throw new ForbiddenException();`
- When `!current`: `throw new HttpException( { code: 'record_deleted', current: null, message: text.deleted }, 410, );`
- When `typeof expected !== 'string' || !expected`: `throw new HttpException( { code: 'version_required', message: text.required, current, version_id }, 428, );`
- When `expected !== version_id || (expected_key && expected_key !== key)`: `throw new HttpException( { code: 'version_conflict', current, message: text.conflict, version_id }, 409, );`
- When `!path`: `throw new NotFoundException();`
- When `!key`: `throw new ServiceUnavailableException(text.key_missing);`
- When `!response.ok`: `throw new Error(text.failed);`
- When `!base64`: `throw new Error(text.failed);`
- When `!metadata.width || !metadata.height`: `throw new Error(text.failed);`
- When `image.blocked_at || image.flagged_pornography || image.updates[0]?.is_deleted`: `throw new ForbiddenException();`
- When `!bytes?.length || bytes.length > 12 * 1024 * 1024`: `throw new BadRequestException(text.invalid_image);`
- When `!/^[a-z_]+$/.test(lock.source)`: `throw new TypeError('Invalid record lock source.');`
- When `keys.some((key) => !/^[a-z_]+$/.test(key))`: `throw new TypeError('Invalid record lock key.');`
- When `!Number.isInteger(level) || Number(level) < 1 || Number(level) > 4`: `throw new BadRequestException(text.image_rating_invalid);`
- When `!image`: `throw new NotFoundException();`
- When `!admin && (image.blocked_at || (image.creator_id !== user_id && image.story?.creator_id !== user_id))`: `throw new ForbiddenException();`
- When `image.blocked_at || image.flagged_pornography || image.maturity_level === 5`: `throw new ForbiddenException(text.image_rating_moderated);`
- When `!admin && maturity_level < image.maturity_level`: `throw new ForbiddenException(text.image_rating_moderated);`
- When `maturity_level < decision.to_level`: `throw new ForbiddenException(text.image_rating_moderated);`
- When `!user_id || !await this.users.active(user_id)`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/image-catalog/ImageRecordsController.ts:72`.

### GET `/image-input/records/{image_id}/public`

Operation ID: `server_ImageRecordsController_public_file`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerImageRecordsControllerPublicFileRequest {
  path: {
    image_id: string;
  };
}

export type ServerImageRecordsControllerPublicFileResponse = ArrayBuffer;
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/image-input/records/00000000-0000-4000-8000-000000000001/public"
  },
  "response": {
    "status": 200,
    "headers": {
      "Content-Type": "image/webp"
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
| `image_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_ImageRecordsController_public_file`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!image || image.updates[0]?.is_deleted`: `throw new NotFoundException();`
- When `!linked && image.creator_id !== user_id`: `throw new NotFoundException();`
- When `!posts.some((post) => post.published_maturity_level <= reader.level)`: `throw new NotFoundException();`
- When `image.blocked_at && (!user_id || !await prisma.userRole.findFirst({ where: { user_id, role: { actions: { some: { action: accessActions.admin_access } } }, } }))`: `throw new ForbiddenException('This image is blocked.');`
- When `rating > reader.level`: `throw new ForbiddenException('This image is restricted.');`
- When `!path`: `throw new NotFoundException();`
- When `image.creator_id !== user_id || image.blocked_at || image.flagged_pornography`: `throw new ForbiddenException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/image-catalog/ImageRecordsController.ts:80`.

### GET `/image-input/records/{image_id}/file`

Operation ID: `server_ImageRecordsController_file`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerImageRecordsControllerFileRequest {
  path: {
    image_id: string;
  };
}

export type ServerImageRecordsControllerFileResponse = ArrayBuffer;
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/image-input/records/00000000-0000-4000-8000-000000000001/file"
  },
  "response": {
    "status": 200,
    "headers": {
      "Content-Type": "image/webp"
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
| `image_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_ImageRecordsController_file`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!path`: `throw new NotFoundException();`
- When `!image || image.updates[0]?.is_deleted`: `throw new NotFoundException();`
- When `image.creator_id !== user_id || image.blocked_at || image.flagged_pornography`: `throw new ForbiddenException();`
- When `!user_id || !await this.users.active(user_id)`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/image-catalog/ImageRecordsController.ts:88`.

### GET `/image-input/records/{image_id}/source`

Operation ID: `server_ImageRecordsController_source`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerImageRecordsControllerSourceRequest {
  path: {
    image_id: string;
  };
}

export type ServerImageRecordsControllerSourceResponse = ArrayBuffer;
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/image-input/records/00000000-0000-4000-8000-000000000001/source"
  },
  "response": {
    "status": 200,
    "headers": {
      "Content-Type": "image/webp"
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
| `image_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_ImageRecordsController_source`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!path`: `throw new NotFoundException();`
- When `!image || image.updates[0]?.is_deleted`: `throw new NotFoundException();`
- When `image.creator_id !== user_id || image.blocked_at || image.flagged_pornography`: `throw new ForbiddenException();`
- When `!user_id || !await this.users.active(user_id)`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/image-catalog/ImageRecordsController.ts:95`.

### DELETE `/image-input/records/contexts/{context_id}`

Operation ID: `server_ImageRecordsController_release`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerImageRecordsControllerReleaseRequest {
  path: {
    context_id: string;
  };
}

export interface ServerImageRecordsControllerReleaseResponse {
  removed: Server_176;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "DELETE",
    "path": "/image-input/records/contexts/00000000-0000-4000-8000-000000000001"
  },
  "response": {
    "status": 200,
    "body": {
      "removed": []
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
| `context_id` | path | yes | `{"type":"string"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_ImageRecordsController_release`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `image_context_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!parsed.success`: `throw new BadRequestException();`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!user_id || !await this.users.active(user_id)`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/image-catalog/ImageRecordsController.ts:102`.

