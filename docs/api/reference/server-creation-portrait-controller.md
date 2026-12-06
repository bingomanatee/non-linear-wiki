# Creation Portrait

<!-- compatibility-profile -->

> Compatibility reference: these retained controller contracts are not the dedicated native `/v5/` API. Use [native v5](/api/native-v5), [resource catalog](/api/native-resources) and [MCP](/api/mcp) for current authoring. A document schema version does not change an endpoint family.

<!-- /compatibility-profile -->

HTTP contracts for external content clients. Choose the matching source
profile; source availability is separate from deployment. Read
[versioning](../versioning) and [errors](../errors) first.

## compatible source profile

Pinned source: `b0a23791ec265d1b8b6e9d72a355c27ad51ae656`.

### POST `/stories/creation/portrait`

Operation ID: `server_CreationPortraitController_generate`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerCreationPortraitControllerGenerateRequest {
  body: {
    prompt: string;
  };
}

export interface ServerCreationPortraitControllerGenerateResponse {
  data_url: string;
  height: number;
  name: string;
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
    "path": "/stories/creation/portrait",
    "body": {
      "prompt": "example"
    }
  },
  "response": {
    "status": 201,
    "body": {
      "data_url": "https://media.example.invalid/example.webp",
      "height": 0,
      "name": "Arrival",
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

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_CreationPortraitController_generate`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `creation_portrait_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!user_id`: `throw new UnauthorizedException();`
- When `!parsed.success`: `throw new BadRequestException(text.generation_invalid);`
- When `!await this.users.active(user_id) || !await this.users.can(user_id, accessActions.story_create)`: `throw new UnauthorizedException(text.creation_denied);`
- When `!update`: `throw new Error('User has no updates.');`
- When `!key`: `throw new ServiceUnavailableException(text.key_missing);`
- When `!response.ok`: `throw new Error(text.failed);`
- When `!base64`: `throw new Error(text.failed);`
- When `!metadata.width || !metadata.height`: `throw new Error(text.failed);`
- When `!unlimited && available < creditDefaults.image_reservation`: `throw new HttpException( 'Image generation requires 1,000 available AI tokens. ' + 'Unused reserved tokens are returned.', HttpStatus.PAYMENT_REQUIRED, );`
- When `!reservation || reservation.account_id !== account.id || released || reservation.amount !== -input.reservation_credits`: `throw new ServiceUnavailableException('Image reservation unavailable.');`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/creation/CreationPortraitController.ts:23`.

## main source profile

Pinned source: `ba4b9b0a848b721283f48c514d67d3c7182f7d26`.

### POST `/stories/creation/portrait`

Operation ID: `server_CreationPortraitController_generate`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerCreationPortraitControllerGenerateRequest {
  body: {
    prompt: string;
  };
}

export interface ServerCreationPortraitControllerGenerateResponse {
  data_url: string;
  height: number;
  name: string;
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
    "path": "/stories/creation/portrait",
    "body": {
      "prompt": "example"
    }
  },
  "response": {
    "status": 201,
    "body": {
      "data_url": "https://media.example.invalid/example.webp",
      "height": 0,
      "name": "Arrival",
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

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_CreationPortraitController_generate`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `creation_portrait_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!user_id`: `throw new UnauthorizedException();`
- When `!parsed.success`: `throw new BadRequestException(text.generation_invalid);`
- When `!await this.users.active(user_id) || !await this.users.can(user_id, accessActions.story_create)`: `throw new UnauthorizedException(text.creation_denied);`
- When `!update`: `throw new Error('User has no updates.');`
- When `!key`: `throw new ServiceUnavailableException(text.key_missing);`
- When `!response.ok`: `throw new Error(text.failed);`
- When `!base64`: `throw new Error(text.failed);`
- When `!metadata.width || !metadata.height`: `throw new Error(text.failed);`
- When `!unlimited && available < creditDefaults.image_reservation`: `throw new HttpException( 'Image generation requires 1,000 available AI tokens. ' + 'Unused reserved tokens are returned.', HttpStatus.PAYMENT_REQUIRED, );`
- When `!reservation || reservation.account_id !== account.id || released || reservation.amount !== -input.reservation_credits`: `throw new ServiceUnavailableException('Image reservation unavailable.');`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/creation/CreationPortraitController.ts:23`.

