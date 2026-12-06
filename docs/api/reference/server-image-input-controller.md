# Image Input

<!-- compatibility-profile -->

> Compatibility reference: these retained controller contracts are not the dedicated native `/v5/` API. Use [native v5](/api/native-v5), [resource catalog](/api/native-resources) and [MCP](/api/mcp) for current authoring. A document schema version does not change an endpoint family.

<!-- /compatibility-profile -->

HTTP contracts for external content clients. Choose the matching source
profile; source availability is separate from deployment. Read
[versioning](../versioning) and [errors](../errors) first.

## compatible source profile

Pinned source: `b0a23791ec265d1b8b6e9d72a355c27ad51ae656`.

### GET `/image-input/catalog`

Operation ID: `server_ImageInputController_catalog`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerImageInputControllerCatalogRequest {}

export type ServerImageInputControllerCatalogResponse = StoryImageRecord[];
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/image-input/catalog"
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

No explicit path or named query parameters.

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_ImageInputController_catalog`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!user_id || !await this.users.active(user_id)`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/image-catalog/ImageInputController.ts:33`.

### POST `/image-input/generate`

Operation ID: `server_ImageInputController_generate`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerImageInputControllerGenerateRequest {
  body: {
    prompt: string;
  };
}

export interface ServerImageInputControllerGenerateResponse {
  name: string;
  data_url: string;
  height: number;
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  usage: {
    [k: string]: unknown;
  };
  width: number;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/image-input/generate",
    "body": {
      "prompt": "example"
    }
  },
  "response": {
    "status": 201,
    "body": {
      "name": "Arrival",
      "data_url": "https://media.example.invalid/example.webp",
      "height": 0,
      "usage": {},
      "width": 0
    }
  }
}
```

Example IDs are synthetic. Substitute authorized existing IDs and
the native records you actually read; do not submit fixtures over real
content. Examples are schema-checked; server reference/permission and
cross-field rules still apply.



**Parameters**

No explicit path or named query parameters.

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_ImageInputController_generate`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `creation_portrait_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!parsed.success`: `throw new BadRequestException(text.invalid_prompt);`
- When `!await this.users.can(user_id, accessActions.story_create)`: `throw new UnauthorizedException();`
- When `!user_id || !await this.users.active(user_id)`: `throw new UnauthorizedException();`
- When `!key`: `throw new ServiceUnavailableException(text.key_missing);`
- When `!response.ok`: `throw new Error(text.failed);`
- When `!base64`: `throw new Error(text.failed);`
- When `!metadata.width || !metadata.height`: `throw new Error(text.failed);`
- When `!unlimited && available < creditDefaults.image_reservation`: `throw new HttpException( 'Image generation requires 1,000 available AI tokens. ' + 'Unused reserved tokens are returned.', HttpStatus.PAYMENT_REQUIRED, );`
- When `!reservation || reservation.account_id !== account.id || released || reservation.amount !== -input.reservation_credits`: `throw new ServiceUnavailableException('Image reservation unavailable.');`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/image-catalog/ImageInputController.ts:38`.

## main source profile

Pinned source: `ba4b9b0a848b721283f48c514d67d3c7182f7d26`.

### GET `/image-input/catalog`

Operation ID: `server_ImageInputController_catalog`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerImageInputControllerCatalogRequest {}

export type ServerImageInputControllerCatalogResponse = StoryImageRecord[];
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/image-input/catalog"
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

No explicit path or named query parameters.

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_ImageInputController_catalog`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!user_id || !await this.users.active(user_id)`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/image-catalog/ImageInputController.ts:33`.

### POST `/image-input/generate`

Operation ID: `server_ImageInputController_generate`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerImageInputControllerGenerateRequest {
  body: {
    prompt: string;
  };
}

export interface ServerImageInputControllerGenerateResponse {
  name: string;
  data_url: string;
  height: number;
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  usage: {
    [k: string]: unknown;
  };
  width: number;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/image-input/generate",
    "body": {
      "prompt": "example"
    }
  },
  "response": {
    "status": 201,
    "body": {
      "name": "Arrival",
      "data_url": "https://media.example.invalid/example.webp",
      "height": 0,
      "usage": {},
      "width": 0
    }
  }
}
```

Example IDs are synthetic. Substitute authorized existing IDs and
the native records you actually read; do not submit fixtures over real
content. Examples are schema-checked; server reference/permission and
cross-field rules still apply.



**Parameters**

No explicit path or named query parameters.

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_ImageInputController_generate`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `creation_portrait_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!parsed.success`: `throw new BadRequestException(text.invalid_prompt);`
- When `!await this.users.can(user_id, accessActions.story_create)`: `throw new UnauthorizedException();`
- When `!user_id || !await this.users.active(user_id)`: `throw new UnauthorizedException();`
- When `!key`: `throw new ServiceUnavailableException(text.key_missing);`
- When `!response.ok`: `throw new Error(text.failed);`
- When `!base64`: `throw new Error(text.failed);`
- When `!metadata.width || !metadata.height`: `throw new Error(text.failed);`
- When `!unlimited && available < creditDefaults.image_reservation`: `throw new HttpException( 'Image generation requires 1,000 available AI tokens. ' + 'Unused reserved tokens are returned.', HttpStatus.PAYMENT_REQUIRED, );`
- When `!reservation || reservation.account_id !== account.id || released || reservation.amount !== -input.reservation_credits`: `throw new ServiceUnavailableException('Image reservation unavailable.');`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/image-catalog/ImageInputController.ts:38`.

