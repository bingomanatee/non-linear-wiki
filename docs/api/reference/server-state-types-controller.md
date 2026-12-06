# State Types

<!-- compatibility-profile -->

> Compatibility reference: these retained controller contracts are not the dedicated native `/v5/` API. Use [native v5](/api/native-v5), [resource catalog](/api/native-resources) and [MCP](/api/mcp) for current authoring. A document schema version does not change an endpoint family.

<!-- /compatibility-profile -->

HTTP contracts for external content clients. Choose the matching source
profile; source availability is separate from deployment. Read
[versioning](../versioning) and [errors](../errors) first.

## compatible source profile

Pinned source: `b0a23791ec265d1b8b6e9d72a355c27ad51ae656`.

### GET `/state-types`

Operation ID: `server_StateTypesController_list`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerStateTypesControllerListRequest {
  query?: {
    story_id?: Server_95;
  };
}

export type ServerStateTypesControllerListResponse = StateType[];
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/state-types"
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
| `story_id` | query | no | `{"$ref":"#/components/schemas/server_95"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_StateTypesController_list`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `state_type_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!id`: `throw new UnauthorizedException();`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `level > Math.min(permission.level, 4)`: `throw new ForbiddenException(writing_maturity_message( level, permission.level, ));`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/state/StateTypesController.ts:28`.

### POST `/state-types`

Operation ID: `server_StateTypesController_save`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerStateTypesControllerSaveRequest {
  query?: {
    story_id?: Server_95;
  };
  body: {
    id: string;
    name: string;
    start_value_id: string;
    /**
     * @minItems 1
     */
    state_values: {
      unavailable?: boolean;
      id: string;
      key?: string;
      rename_scope?: "all" | "diverge";
      name: string;
      numeric_value?: number;
    }[];
  };
}

export interface ServerStateTypesControllerSaveResponse {
  id: string;
  name: string;
  start_value_id: string;
  state_values: Server_10772;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/state-types",
    "body": {
      "id": "00000000-0000-4000-8000-000000000200",
      "name": "readiness",
      "start_value_id": "00000000-0000-4000-8000-000000000201",
      "state_values": [
        {
          "id": "00000000-0000-4000-8000-000000000201",
          "name": "ready",
          "key": "ready"
        }
      ]
    }
  },
  "response": {
    "status": 201,
    "body": {
      "id": "00000000-0000-4000-8000-000000000001",
      "name": "Arrival",
      "start_value_id": "00000000-0000-4000-8000-000000000001",
      "state_values": []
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
| `story_id` | query | no | `{"$ref":"#/components/schemas/server_95"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_StateTypesController_save`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `state_type_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!parsed.success`: `throw new BadRequestException(parsed.error.issues);`
- When `boolean && (state_option_label(option.name) !== boolean.name || (option.numeric_value !== undefined && option.numeric_value !== boolean.numeric_value))`: `throw new BadRequestException(text.boolean_readonly);`
- When `cause instanceof Prisma.PrismaClientKnownRequestError && cause.code === 'P2002'`: `throw new ConflictException(text.type_exists);`
- When `!id`: `throw new UnauthorizedException();`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `level > Math.min(permission.level, 4)`: `throw new ForbiddenException(writing_maturity_message( level, permission.level, ));`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/state/StateTypesController.ts:37`.

## main source profile

Pinned source: `ba4b9b0a848b721283f48c514d67d3c7182f7d26`.

### GET `/state-types`

Operation ID: `server_StateTypesController_list`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerStateTypesControllerListRequest {
  query?: {
    story_id?: Server_95;
  };
}

export type ServerStateTypesControllerListResponse = StateType[];
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/state-types"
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
| `story_id` | query | no | `{"$ref":"#/components/schemas/server_95"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_StateTypesController_list`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `state_type_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!id`: `throw new UnauthorizedException();`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `level > Math.min(permission.level, 4)`: `throw new ForbiddenException(writing_maturity_message( level, permission.level, ));`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/state/StateTypesController.ts:28`.

### POST `/state-types`

Operation ID: `server_StateTypesController_save`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerStateTypesControllerSaveRequest {
  query?: {
    story_id?: Server_95;
  };
  body: {
    id: string;
    name: string;
    start_value_id: string;
    /**
     * @minItems 1
     */
    state_values: {
      unavailable?: boolean;
      id: string;
      key?: string;
      rename_scope?: "all" | "diverge";
      name: string;
      numeric_value?: number;
    }[];
  };
}

export interface ServerStateTypesControllerSaveResponse {
  id: string;
  name: string;
  start_value_id: string;
  state_values: Server_10772;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/state-types",
    "body": {
      "id": "00000000-0000-4000-8000-000000000200",
      "name": "readiness",
      "start_value_id": "00000000-0000-4000-8000-000000000201",
      "state_values": [
        {
          "id": "00000000-0000-4000-8000-000000000201",
          "name": "ready",
          "key": "ready"
        }
      ]
    }
  },
  "response": {
    "status": 201,
    "body": {
      "id": "00000000-0000-4000-8000-000000000001",
      "name": "Arrival",
      "start_value_id": "00000000-0000-4000-8000-000000000001",
      "state_values": []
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
| `story_id` | query | no | `{"$ref":"#/components/schemas/server_95"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_StateTypesController_save`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `state_type_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!parsed.success`: `throw new BadRequestException(parsed.error.issues);`
- When `boolean && (state_option_label(option.name) !== boolean.name || (option.numeric_value !== undefined && option.numeric_value !== boolean.numeric_value))`: `throw new BadRequestException(text.boolean_readonly);`
- When `cause instanceof Prisma.PrismaClientKnownRequestError && cause.code === 'P2002'`: `throw new ConflictException(text.type_exists);`
- When `!id`: `throw new UnauthorizedException();`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `level > Math.min(permission.level, 4)`: `throw new ForbiddenException(writing_maturity_message( level, permission.level, ));`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/state/StateTypesController.ts:37`.

