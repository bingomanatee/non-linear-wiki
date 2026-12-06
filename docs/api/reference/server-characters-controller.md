# Characters

<!-- compatibility-profile -->

> Compatibility reference: these retained controller contracts are not the dedicated native `/v5/` API. Use [native v5](/api/native-v5), [resource catalog](/api/native-resources) and [MCP](/api/mcp) for current authoring. A document schema version does not change an endpoint family.

<!-- /compatibility-profile -->

HTTP contracts for external content clients. Choose the matching source
profile; source availability is separate from deployment. Read
[versioning](../versioning) and [errors](../errors) first.

## compatible source profile

Pinned source: `b0a23791ec265d1b8b6e9d72a355c27ad51ae656`.

### GET `/stories/{story_id}/characters`

Operation ID: `server_CharactersController_list`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerCharactersControllerListRequest {
  path: {
    story_id: string;
  };
  query?: {
    is_avatar?: Server_95;
  };
}

export type ServerCharactersControllerListResponse = CharacterRecord[];
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/characters"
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

| Name | Location | Required | Schema |
| --- | --- | --- | --- |
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `is_avatar` | query | no | `{"$ref":"#/components/schemas/server_95"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_CharactersController_list`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/character/CharactersController.ts:25`.

### GET `/stories/{story_id}/characters/{character_id}`

Operation ID: `server_CharactersController_read`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerCharactersControllerReadRequest {
  path: {
    story_id: string;
    character_id: string;
  };
}

export interface ServerCharactersControllerReadResponse {
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  general_reputation?: {
    [k: string]: unknown;
  };
  first_name?: Server_95;
  last_name?: Server_95;
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  [k: string]:
    | {
        [k: string]: unknown;
      }
    | Server_95
    | undefined;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/characters/00000000-0000-4000-8000-000000000001"
  },
  "response": {
    "status": 200,
    "body": {}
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
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `character_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_CharactersController_read`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!character`: `throw new NotFoundException(text.missing);`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/character/CharactersController.ts:36`.

### POST `/stories/{story_id}/characters`

Operation ID: `server_CharactersController_create`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerCharactersControllerCreateRequest {
  path: {
    story_id: string;
  };
  body: {
    color_index?: number | null;
    general_reputation?: {
      characteristics: {
        [k: string]: number;
      };
      regard: number;
      stability: number;
    } | null;
    objective_qualities?: {
      [k: string]: boolean;
    };
    abilities?: {
      id: string;
      name: string;
      value: number;
    }[];
    death?: {
      age_at?: number;
      years_ago?: number;
      date?: string;
      cause?: string;
      murdered_by?: string;
      notes?: string;
    } | null;
    age?: number | null;
    age_mode?: "numeric" | "birthdate";
    birthdate?: string | null;
    birthplace?: string;
    current_place?: string;
    gender?: string;
    health_notes?: string;
    profession?: string;
    rank?: string;
    social_status?: string;
    special_bio?: {
      [k: string]: string;
    };
    background?:
      | {
          id: string;
          importance: number;
          name: string;
          value: string;
        }[]
      | null;
    description: string;
    first_name?: string;
    last_name?: string;
    image_for_authors_only?: boolean;
    image_id: string | null;
    image_ids?: string[];
    game_character?: boolean;
    is_avatar?: boolean;
    name: string;
    regard: {
      affinity: number;
      allegiance: number;
      trust: number;
    } | null;
    traits: {
      body: number | null;
      mind: number | null;
      speed: number | null;
      status: number | null;
      will: number | null;
    } | null;
  };
}

export interface ServerCharactersControllerCreateResponse {
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  general_reputation?: {
    [k: string]: unknown;
  };
  first_name?: Server_95;
  last_name?: Server_95;
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  [k: string]:
    | {
        [k: string]: unknown;
      }
    | Server_95
    | undefined;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/characters",
    "body": {
      "description": "The reader arrives in the valley.",
      "image_id": "00000000-0000-4000-8000-000000000001",
      "name": "Arrival",
      "regard": {
        "affinity": 0,
        "allegiance": 0,
        "trust": 0
      },
      "traits": {
        "body": 0,
        "mind": 0,
        "speed": 0,
        "status": 0,
        "will": 0
      }
    }
  },
  "response": {
    "status": 201,
    "body": {}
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
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_CharactersController_create`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `character_data_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `!parsed.success`: `throw new BadRequestException(text.invalid);`
- When `!image?.updates[0] || image.updates[0].is_deleted`: `throw new BadRequestException(text.invalid_image);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/character/CharactersController.ts:45`.

### PUT `/stories/{story_id}/characters/{character_id}`

Operation ID: `server_CharactersController_save`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerCharactersControllerSaveRequest {
  path: {
    story_id: string;
    character_id: string;
  };
  body: {
    color_index?: number | null;
    general_reputation?: {
      characteristics: {
        [k: string]: number;
      };
      regard: number;
      stability: number;
    } | null;
    objective_qualities?: {
      [k: string]: boolean;
    };
    abilities?: {
      id: string;
      name: string;
      value: number;
    }[];
    death?: {
      age_at?: number;
      years_ago?: number;
      date?: string;
      cause?: string;
      murdered_by?: string;
      notes?: string;
    } | null;
    age?: number | null;
    age_mode?: "numeric" | "birthdate";
    birthdate?: string | null;
    birthplace?: string;
    current_place?: string;
    gender?: string;
    health_notes?: string;
    profession?: string;
    rank?: string;
    social_status?: string;
    special_bio?: {
      [k: string]: string;
    };
    background?:
      | {
          id: string;
          importance: number;
          name: string;
          value: string;
        }[]
      | null;
    description: string;
    first_name?: string;
    last_name?: string;
    image_for_authors_only?: boolean;
    image_id: string | null;
    image_ids?: string[];
    game_character?: boolean;
    is_avatar?: boolean;
    name: string;
    regard: {
      affinity: number;
      allegiance: number;
      trust: number;
    } | null;
    traits: {
      body: number | null;
      mind: number | null;
      speed: number | null;
      status: number | null;
      will: number | null;
    } | null;
  };
}

export interface ServerCharactersControllerSaveResponse {
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  general_reputation?: {
    [k: string]: unknown;
  };
  first_name?: Server_95;
  last_name?: Server_95;
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  [k: string]:
    | {
        [k: string]: unknown;
      }
    | Server_95
    | undefined;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "PUT",
    "path": "/stories/00000000-0000-4000-8000-000000000001/characters/00000000-0000-4000-8000-000000000001",
    "body": {
      "description": "The reader arrives in the valley.",
      "image_id": "00000000-0000-4000-8000-000000000001",
      "name": "Arrival",
      "regard": {
        "affinity": 0,
        "allegiance": 0,
        "trust": 0
      },
      "traits": {
        "body": 0,
        "mind": 0,
        "speed": 0,
        "status": 0,
        "will": 0
      }
    }
  },
  "response": {
    "status": 200,
    "body": {}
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
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `character_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_CharactersController_save`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `character_data_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!character`: `throw new NotFoundException(text.missing);`
- When `!parsed.success`: `throw new BadRequestException(text.invalid);`
- When `!image?.updates[0] || image.updates[0].is_deleted`: `throw new BadRequestException(text.invalid_image);`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/character/CharactersController.ts:54`.

### PUT `/stories/{story_id}/characters/{character_id}/playability`

Operation ID: `server_CharactersController_convert`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerCharactersControllerConvertRequest {
  path: {
    story_id: string;
    character_id: string;
  };
  body: {
    is_avatar: boolean;
    [k: string]: unknown;
  };
}

export interface ServerCharactersControllerConvertResponse {
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  general_reputation?: {
    [k: string]: unknown;
  };
  first_name?: Server_95;
  last_name?: Server_95;
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  [k: string]:
    | {
        [k: string]: unknown;
      }
    | Server_95
    | undefined;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "PUT",
    "path": "/stories/00000000-0000-4000-8000-000000000001/characters/00000000-0000-4000-8000-000000000001/playability",
    "body": {
      "is_avatar": false
    }
  },
  "response": {
    "status": 200,
    "body": {}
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
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `character_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_CharactersController_convert`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `typeof is_avatar !== 'boolean'`: `throw new BadRequestException(text.invalid);`
- When `!character`: `throw new NotFoundException(text.missing);`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `args.limit !== undefined && (!Number.isInteger(args.limit) || args.limit < 0)`: `throw new TypeError('Version limit must be a non-negative integer.');`
- When `single && !rows.length`: `throw missing();`
- When `single && !result?.count`: `throw missing();`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/character/CharactersController.ts:66`.

### DELETE `/stories/{story_id}/characters/{character_id}`

Operation ID: `server_CharactersController_remove`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerCharactersControllerRemoveRequest {
  path: {
    story_id: string;
    character_id: string;
  };
}

export interface ServerCharactersControllerRemoveResponse {
  id: string;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "DELETE",
    "path": "/stories/00000000-0000-4000-8000-000000000001/characters/00000000-0000-4000-8000-000000000001"
  },
  "response": {
    "status": 200,
    "body": {
      "id": "00000000-0000-4000-8000-000000000001"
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
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `character_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_CharactersController_remove`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!character`: `throw new NotFoundException(text.missing);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/character/CharactersController.ts:78`.

## main source profile

Pinned source: `ba4b9b0a848b721283f48c514d67d3c7182f7d26`.

### GET `/stories/{story_id}/characters`

Operation ID: `server_CharactersController_list`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerCharactersControllerListRequest {
  path: {
    story_id: string;
  };
  query?: {
    is_avatar?: Server_95;
  };
}

export type ServerCharactersControllerListResponse = CharacterRecord[];
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/characters"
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

| Name | Location | Required | Schema |
| --- | --- | --- | --- |
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `is_avatar` | query | no | `{"$ref":"#/components/schemas/server_95"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_CharactersController_list`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/character/CharactersController.ts:25`.

### GET `/stories/{story_id}/characters/{character_id}`

Operation ID: `server_CharactersController_read`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerCharactersControllerReadRequest {
  path: {
    story_id: string;
    character_id: string;
  };
}

export interface ServerCharactersControllerReadResponse {
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  general_reputation?: {
    [k: string]: unknown;
  };
  first_name?: Server_95;
  last_name?: Server_95;
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  [k: string]:
    | {
        [k: string]: unknown;
      }
    | Server_95
    | undefined;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/characters/00000000-0000-4000-8000-000000000001"
  },
  "response": {
    "status": 200,
    "body": {}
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
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `character_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_CharactersController_read`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!character`: `throw new NotFoundException(text.missing);`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/character/CharactersController.ts:36`.

### POST `/stories/{story_id}/characters`

Operation ID: `server_CharactersController_create`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerCharactersControllerCreateRequest {
  path: {
    story_id: string;
  };
  body: {
    color_index?: number | null;
    general_reputation?: {
      characteristics: {
        [k: string]: number;
      };
      regard: number;
      stability: number;
    } | null;
    objective_qualities?: {
      [k: string]: boolean;
    };
    abilities?: {
      id: string;
      name: string;
      value: number;
    }[];
    death?: {
      age_at?: number;
      years_ago?: number;
      date?: string;
      cause?: string;
      murdered_by?: string;
      notes?: string;
    } | null;
    age?: number | null;
    age_mode?: "numeric" | "birthdate";
    birthdate?: string | null;
    birthplace?: string;
    current_place?: string;
    gender?: string;
    health_notes?: string;
    profession?: string;
    rank?: string;
    social_status?: string;
    special_bio?: {
      [k: string]: string;
    };
    background?:
      | {
          id: string;
          importance: number;
          name: string;
          value: string;
        }[]
      | null;
    description: string;
    first_name?: string;
    last_name?: string;
    image_for_authors_only?: boolean;
    image_id: string | null;
    image_ids?: string[];
    game_character?: boolean;
    is_avatar?: boolean;
    name: string;
    regard: {
      affinity: number;
      allegiance: number;
      trust: number;
    } | null;
    traits: {
      body: number | null;
      mind: number | null;
      speed: number | null;
      status: number | null;
      will: number | null;
    } | null;
  };
}

export interface ServerCharactersControllerCreateResponse {
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  general_reputation?: {
    [k: string]: unknown;
  };
  first_name?: Server_95;
  last_name?: Server_95;
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  [k: string]:
    | {
        [k: string]: unknown;
      }
    | Server_95
    | undefined;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/characters",
    "body": {
      "description": "The reader arrives in the valley.",
      "image_id": "00000000-0000-4000-8000-000000000001",
      "name": "Arrival",
      "regard": {
        "affinity": 0,
        "allegiance": 0,
        "trust": 0
      },
      "traits": {
        "body": 0,
        "mind": 0,
        "speed": 0,
        "status": 0,
        "will": 0
      }
    }
  },
  "response": {
    "status": 201,
    "body": {}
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
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_CharactersController_create`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `character_data_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `!parsed.success`: `throw new BadRequestException(text.invalid);`
- When `!image?.updates[0] || image.updates[0].is_deleted`: `throw new BadRequestException(text.invalid_image);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/character/CharactersController.ts:45`.

### PUT `/stories/{story_id}/characters/{character_id}`

Operation ID: `server_CharactersController_save`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerCharactersControllerSaveRequest {
  path: {
    story_id: string;
    character_id: string;
  };
  body: {
    color_index?: number | null;
    general_reputation?: {
      characteristics: {
        [k: string]: number;
      };
      regard: number;
      stability: number;
    } | null;
    objective_qualities?: {
      [k: string]: boolean;
    };
    abilities?: {
      id: string;
      name: string;
      value: number;
    }[];
    death?: {
      age_at?: number;
      years_ago?: number;
      date?: string;
      cause?: string;
      murdered_by?: string;
      notes?: string;
    } | null;
    age?: number | null;
    age_mode?: "numeric" | "birthdate";
    birthdate?: string | null;
    birthplace?: string;
    current_place?: string;
    gender?: string;
    health_notes?: string;
    profession?: string;
    rank?: string;
    social_status?: string;
    special_bio?: {
      [k: string]: string;
    };
    background?:
      | {
          id: string;
          importance: number;
          name: string;
          value: string;
        }[]
      | null;
    description: string;
    first_name?: string;
    last_name?: string;
    image_for_authors_only?: boolean;
    image_id: string | null;
    image_ids?: string[];
    game_character?: boolean;
    is_avatar?: boolean;
    name: string;
    regard: {
      affinity: number;
      allegiance: number;
      trust: number;
    } | null;
    traits: {
      body: number | null;
      mind: number | null;
      speed: number | null;
      status: number | null;
      will: number | null;
    } | null;
  };
}

export interface ServerCharactersControllerSaveResponse {
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  general_reputation?: {
    [k: string]: unknown;
  };
  first_name?: Server_95;
  last_name?: Server_95;
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  [k: string]:
    | {
        [k: string]: unknown;
      }
    | Server_95
    | undefined;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "PUT",
    "path": "/stories/00000000-0000-4000-8000-000000000001/characters/00000000-0000-4000-8000-000000000001",
    "body": {
      "description": "The reader arrives in the valley.",
      "image_id": "00000000-0000-4000-8000-000000000001",
      "name": "Arrival",
      "regard": {
        "affinity": 0,
        "allegiance": 0,
        "trust": 0
      },
      "traits": {
        "body": 0,
        "mind": 0,
        "speed": 0,
        "status": 0,
        "will": 0
      }
    }
  },
  "response": {
    "status": 200,
    "body": {}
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
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `character_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_CharactersController_save`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `character_data_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!character`: `throw new NotFoundException(text.missing);`
- When `!parsed.success`: `throw new BadRequestException(text.invalid);`
- When `!image?.updates[0] || image.updates[0].is_deleted`: `throw new BadRequestException(text.invalid_image);`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/character/CharactersController.ts:54`.

### PUT `/stories/{story_id}/characters/{character_id}/playability`

Operation ID: `server_CharactersController_convert`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerCharactersControllerConvertRequest {
  path: {
    story_id: string;
    character_id: string;
  };
  body: {
    is_avatar: boolean;
    [k: string]: unknown;
  };
}

export interface ServerCharactersControllerConvertResponse {
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  general_reputation?: {
    [k: string]: unknown;
  };
  first_name?: Server_95;
  last_name?: Server_95;
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  [k: string]:
    | {
        [k: string]: unknown;
      }
    | Server_95
    | undefined;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "PUT",
    "path": "/stories/00000000-0000-4000-8000-000000000001/characters/00000000-0000-4000-8000-000000000001/playability",
    "body": {
      "is_avatar": false
    }
  },
  "response": {
    "status": 200,
    "body": {}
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
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `character_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_CharactersController_convert`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `typeof is_avatar !== 'boolean'`: `throw new BadRequestException(text.invalid);`
- When `!character`: `throw new NotFoundException(text.missing);`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `args.limit !== undefined && (!Number.isInteger(args.limit) || args.limit < 0)`: `throw new TypeError('Version limit must be a non-negative integer.');`
- When `single && !rows.length`: `throw missing();`
- When `single && !result?.count`: `throw missing();`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/character/CharactersController.ts:66`.

### DELETE `/stories/{story_id}/characters/{character_id}`

Operation ID: `server_CharactersController_remove`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerCharactersControllerRemoveRequest {
  path: {
    story_id: string;
    character_id: string;
  };
}

export interface ServerCharactersControllerRemoveResponse {
  id: string;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "DELETE",
    "path": "/stories/00000000-0000-4000-8000-000000000001/characters/00000000-0000-4000-8000-000000000001"
  },
  "response": {
    "status": 200,
    "body": {
      "id": "00000000-0000-4000-8000-000000000001"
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
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `character_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_CharactersController_remove`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!character`: `throw new NotFoundException(text.missing);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/character/CharactersController.ts:78`.

