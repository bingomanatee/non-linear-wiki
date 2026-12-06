# Relationships

<!-- compatibility-profile -->

> Compatibility reference: these retained controller contracts are not the dedicated native `/v5/` API. Use [native v5](/api/native-v5), [resource catalog](/api/native-resources) and [MCP](/api/mcp) for current authoring. A document schema version does not change an endpoint family.

<!-- /compatibility-profile -->

HTTP contracts for external content clients. Choose the matching source
profile; source availability is separate from deployment. Read
[versioning](../versioning) and [errors](../errors) first.

## compatible source profile

Pinned source: `b0a23791ec265d1b8b6e9d72a355c27ad51ae656`.

### GET `/stories/{story_id}/relationships`

Operation ID: `server_RelationshipsController_read`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerRelationshipsControllerReadRequest {
  path: {
    story_id: string;
  };
}

export interface ServerRelationshipsControllerReadResponse {
  characters: Server_11932;
  relationships: Server_5061;
  reputations: Server_5061;
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  avatar_ids?: {
    [k: string]: unknown;
  };
  configuration?: Server_11890;
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  notes: {
    [k: string]: unknown;
  };
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/relationships"
  },
  "response": {
    "status": 200,
    "body": {
      "characters": [],
      "relationships": [],
      "reputations": [],
      "notes": {}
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

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_RelationshipsController_read`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `relationship_configuration_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/relationship/RelationshipsController.ts:20`.

### GET `/stories/{story_id}/relationships/configuration`

Operation ID: `server_RelationshipsController_configuration`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerRelationshipsControllerConfigurationRequest {
  path: {
    story_id: string;
  };
}

export interface ServerRelationshipsControllerConfigurationResponse {
  configuration: Server_11890;
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  avatar_ids: {
    [k: string]: unknown;
  };
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/relationships/configuration"
  },
  "response": {
    "status": 200,
    "body": {
      "configuration": {
        "reciprocal_reputation": false,
        "include_qualities": false,
        "individual_avatar_presets": false,
        "use_reputations": false,
        "allow_strangers": false,
        "avatars_aware": false
      },
      "avatar_ids": {}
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

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_RelationshipsController_configuration`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `relationship_configuration_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/relationship/RelationshipsController.ts:25`.

### PUT `/stories/{story_id}/relationships/configuration`

Operation ID: `server_RelationshipsController_save_configuration`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerRelationshipsControllerSaveConfigurationRequest {
  path: {
    story_id: string;
  };
  body: {
    reciprocal_reputation?: boolean;
    include_qualities: boolean;
    individual_avatar_presets: boolean;
    use_reputations: boolean;
    allow_strangers: boolean;
    avatars_aware: boolean;
  };
}

export interface ServerRelationshipsControllerSaveConfigurationResponse {
  reciprocal_reputation: boolean;
  include_qualities: boolean;
  individual_avatar_presets: boolean;
  use_reputations: boolean;
  allow_strangers: boolean;
  avatars_aware: boolean;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "PUT",
    "path": "/stories/00000000-0000-4000-8000-000000000001/relationships/configuration",
    "body": {
      "include_qualities": false,
      "individual_avatar_presets": false,
      "use_reputations": false,
      "allow_strangers": false,
      "avatars_aware": false
    }
  },
  "response": {
    "status": 200,
    "body": {
      "reciprocal_reputation": false,
      "include_qualities": false,
      "individual_avatar_presets": false,
      "use_reputations": false,
      "allow_strangers": false,
      "avatars_aware": false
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

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_RelationshipsController_save_configuration`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `relationship_configuration_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!parsed.success`: `throw new BadRequestException(text.invalid);`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/relationship/RelationshipsController.ts:30`.

### PUT `/stories/{story_id}/relationships/reputation/{subject_id}`

Operation ID: `server_RelationshipsController_reputation`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerRelationshipsControllerReputationRequest {
  path: {
    story_id: string;
    subject_id: string;
  };
  body: {
    appraisal: {
      characteristics: {
        [k: string]: number;
      };
      regard: number;
      stability: number;
    } | null;
    [k: string]: unknown;
  };
}

export interface ServerRelationshipsControllerReputationResponse {
  appraisal: Server_25139;
  subject_id: string;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "PUT",
    "path": "/stories/00000000-0000-4000-8000-000000000001/relationships/reputation/00000000-0000-4000-8000-000000000001",
    "body": {
      "appraisal": {
        "characteristics": {},
        "regard": 0,
        "stability": 0
      }
    }
  },
  "response": {
    "status": 200,
    "body": {
      "appraisal": {
        "characteristics": {},
        "regard": 0,
        "stability": 0
      },
      "subject_id": "00000000-0000-4000-8000-000000000001"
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
| `subject_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_RelationshipsController_reputation`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `reputation_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!parsed.success`: `throw new BadRequestException(text.invalid);`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `count !== concrete.length`: `throw new BadRequestException(text.missing);`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/relationship/RelationshipsController.ts:37`.

### PUT `/stories/{story_id}/relationships/{observer_id}/{subject_id}/behavior`

Operation ID: `server_RelationshipsController_behavior`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerRelationshipsControllerBehaviorRequest {
  path: {
    story_id: string;
    observer_id: string;
    subject_id: string;
  };
  body: {
    behavior_regard: number | null;
    [k: string]: unknown;
  };
}

export interface ServerRelationshipsControllerBehaviorResponse {
  observer_id: string;
  subject_id: string;
  behavior_regard: Server_1862;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "PUT",
    "path": "/stories/00000000-0000-4000-8000-000000000001/relationships/00000000-0000-4000-8000-000000000001/00000000-0000-4000-8000-000000000001/behavior",
    "body": {
      "behavior_regard": 0
    }
  },
  "response": {
    "status": 200,
    "body": {
      "observer_id": "00000000-0000-4000-8000-000000000001",
      "subject_id": "00000000-0000-4000-8000-000000000001",
      "behavior_regard": 0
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
| `observer_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `subject_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_RelationshipsController_behavior`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `observer_id === subject_id`: `throw new BadRequestException(text.self);`
- When `value !== null && (typeof value !== 'number' || !Number.isFinite(value))`: `throw new BadRequestException(text.invalid);`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `count !== concrete.length`: `throw new BadRequestException(text.missing);`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/relationship/RelationshipsController.ts:47`.

### PUT `/stories/{story_id}/relationships/{observer_id}/{subject_id}/notes`

Operation ID: `server_RelationshipsController_notes`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerRelationshipsControllerNotesRequest {
  path: {
    story_id: string;
    observer_id: string;
    subject_id: string;
  };
  body: {
    notes: string;
    [k: string]: unknown;
  };
}

export interface ServerRelationshipsControllerNotesResponse {
  observer_id: string;
  subject_id: string;
  notes: string;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "PUT",
    "path": "/stories/00000000-0000-4000-8000-000000000001/relationships/00000000-0000-4000-8000-000000000001/00000000-0000-4000-8000-000000000001/notes",
    "body": {
      "notes": "example"
    }
  },
  "response": {
    "status": 200,
    "body": {
      "observer_id": "00000000-0000-4000-8000-000000000001",
      "subject_id": "00000000-0000-4000-8000-000000000001",
      "notes": "example"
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
| `observer_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `subject_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_RelationshipsController_notes`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `observer_id === subject_id`: `throw new BadRequestException(text.self);`
- When `typeof value !== 'string'`: `throw new BadRequestException(text.invalid);`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `count !== concrete.length`: `throw new BadRequestException(text.missing);`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/relationship/RelationshipsController.ts:59`.

### PUT `/stories/{story_id}/relationships/{observer_id}/{subject_id}`

Operation ID: `server_RelationshipsController_save`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerRelationshipsControllerSaveRequest {
  path: {
    story_id: string;
    observer_id: string;
    subject_id: string;
  };
  body:
    | {
        appraisal: null;
        mode: "default";
      }
    | {
        appraisal: null;
        mode: "stranger";
      }
    | {
        appraisal: {
          characteristics: {
            [k: string]: number;
          };
          regard: number;
          stability: number;
        };
        mode: "custom";
      };
}

export type ServerRelationshipsControllerSaveResponse =
  Server_25634 | Server_25635 | Server_25636;
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "PUT",
    "path": "/stories/00000000-0000-4000-8000-000000000001/relationships/00000000-0000-4000-8000-000000000001/00000000-0000-4000-8000-000000000001",
    "body": {
      "appraisal": null,
      "mode": "default"
    }
  },
  "response": {
    "status": 200,
    "body": {
      "observer_id": "00000000-0000-4000-8000-000000000001",
      "subject_id": "00000000-0000-4000-8000-000000000001",
      "appraisal": null,
      "mode": "default"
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
| `observer_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `subject_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_RelationshipsController_save`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `relationship_schema`, `relationship_configuration_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `observer_id === subject_id`: `throw new BadRequestException(text.self);`
- When `reciprocal_reputation !== undefined && typeof reciprocal_reputation !== 'boolean'`: `throw new BadRequestException(text.invalid);`
- When `mirror_regard !== undefined && typeof mirror_regard !== 'boolean'`: `throw new BadRequestException(text.invalid);`
- When `retain_default !== undefined && typeof retain_default !== 'boolean'`: `throw new BadRequestException(text.invalid);`
- When `!parsed.success`: `throw new BadRequestException(text.invalid);`
- When `parsed.data.mode === modes.stranger && (!config.use_reputations || !config.allow_strangers)`: `throw new BadRequestException(text.invalid);`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `count !== concrete.length`: `throw new BadRequestException(text.missing);`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/relationship/RelationshipsController.ts:70`.

## main source profile

Pinned source: `ba4b9b0a848b721283f48c514d67d3c7182f7d26`.

### GET `/stories/{story_id}/relationships`

Operation ID: `server_RelationshipsController_read`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerRelationshipsControllerReadRequest {
  path: {
    story_id: string;
  };
}

export interface ServerRelationshipsControllerReadResponse {
  characters: Server_11932;
  relationships: Server_5061;
  reputations: Server_5061;
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  avatar_ids?: {
    [k: string]: unknown;
  };
  configuration?: Server_11890;
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  notes: {
    [k: string]: unknown;
  };
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/relationships"
  },
  "response": {
    "status": 200,
    "body": {
      "characters": [],
      "relationships": [],
      "reputations": [],
      "notes": {}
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

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_RelationshipsController_read`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `relationship_configuration_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/relationship/RelationshipsController.ts:20`.

### GET `/stories/{story_id}/relationships/configuration`

Operation ID: `server_RelationshipsController_configuration`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerRelationshipsControllerConfigurationRequest {
  path: {
    story_id: string;
  };
}

export interface ServerRelationshipsControllerConfigurationResponse {
  configuration: Server_11890;
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  avatar_ids: {
    [k: string]: unknown;
  };
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/relationships/configuration"
  },
  "response": {
    "status": 200,
    "body": {
      "configuration": {
        "reciprocal_reputation": false,
        "include_qualities": false,
        "individual_avatar_presets": false,
        "use_reputations": false,
        "allow_strangers": false,
        "avatars_aware": false
      },
      "avatar_ids": {}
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

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_RelationshipsController_configuration`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `relationship_configuration_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/relationship/RelationshipsController.ts:25`.

### PUT `/stories/{story_id}/relationships/configuration`

Operation ID: `server_RelationshipsController_save_configuration`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerRelationshipsControllerSaveConfigurationRequest {
  path: {
    story_id: string;
  };
  body: {
    reciprocal_reputation?: boolean;
    include_qualities: boolean;
    individual_avatar_presets: boolean;
    use_reputations: boolean;
    allow_strangers: boolean;
    avatars_aware: boolean;
  };
}

export interface ServerRelationshipsControllerSaveConfigurationResponse {
  reciprocal_reputation: boolean;
  include_qualities: boolean;
  individual_avatar_presets: boolean;
  use_reputations: boolean;
  allow_strangers: boolean;
  avatars_aware: boolean;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "PUT",
    "path": "/stories/00000000-0000-4000-8000-000000000001/relationships/configuration",
    "body": {
      "include_qualities": false,
      "individual_avatar_presets": false,
      "use_reputations": false,
      "allow_strangers": false,
      "avatars_aware": false
    }
  },
  "response": {
    "status": 200,
    "body": {
      "reciprocal_reputation": false,
      "include_qualities": false,
      "individual_avatar_presets": false,
      "use_reputations": false,
      "allow_strangers": false,
      "avatars_aware": false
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

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_RelationshipsController_save_configuration`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `relationship_configuration_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!parsed.success`: `throw new BadRequestException(text.invalid);`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/relationship/RelationshipsController.ts:30`.

### PUT `/stories/{story_id}/relationships/reputation/{subject_id}`

Operation ID: `server_RelationshipsController_reputation`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerRelationshipsControllerReputationRequest {
  path: {
    story_id: string;
    subject_id: string;
  };
  body: {
    appraisal: {
      characteristics: {
        [k: string]: number;
      };
      regard: number;
      stability: number;
    } | null;
    [k: string]: unknown;
  };
}

export interface ServerRelationshipsControllerReputationResponse {
  appraisal: Server_25139;
  subject_id: string;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "PUT",
    "path": "/stories/00000000-0000-4000-8000-000000000001/relationships/reputation/00000000-0000-4000-8000-000000000001",
    "body": {
      "appraisal": {
        "characteristics": {},
        "regard": 0,
        "stability": 0
      }
    }
  },
  "response": {
    "status": 200,
    "body": {
      "appraisal": {
        "characteristics": {},
        "regard": 0,
        "stability": 0
      },
      "subject_id": "00000000-0000-4000-8000-000000000001"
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
| `subject_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_RelationshipsController_reputation`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `reputation_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!parsed.success`: `throw new BadRequestException(text.invalid);`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `count !== concrete.length`: `throw new BadRequestException(text.missing);`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/relationship/RelationshipsController.ts:37`.

### PUT `/stories/{story_id}/relationships/{observer_id}/{subject_id}/behavior`

Operation ID: `server_RelationshipsController_behavior`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerRelationshipsControllerBehaviorRequest {
  path: {
    story_id: string;
    observer_id: string;
    subject_id: string;
  };
  body: {
    behavior_regard: number | null;
    [k: string]: unknown;
  };
}

export interface ServerRelationshipsControllerBehaviorResponse {
  observer_id: string;
  subject_id: string;
  behavior_regard: Server_1862;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "PUT",
    "path": "/stories/00000000-0000-4000-8000-000000000001/relationships/00000000-0000-4000-8000-000000000001/00000000-0000-4000-8000-000000000001/behavior",
    "body": {
      "behavior_regard": 0
    }
  },
  "response": {
    "status": 200,
    "body": {
      "observer_id": "00000000-0000-4000-8000-000000000001",
      "subject_id": "00000000-0000-4000-8000-000000000001",
      "behavior_regard": 0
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
| `observer_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `subject_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_RelationshipsController_behavior`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `observer_id === subject_id`: `throw new BadRequestException(text.self);`
- When `value !== null && (typeof value !== 'number' || !Number.isFinite(value))`: `throw new BadRequestException(text.invalid);`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `count !== concrete.length`: `throw new BadRequestException(text.missing);`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/relationship/RelationshipsController.ts:47`.

### PUT `/stories/{story_id}/relationships/{observer_id}/{subject_id}/notes`

Operation ID: `server_RelationshipsController_notes`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerRelationshipsControllerNotesRequest {
  path: {
    story_id: string;
    observer_id: string;
    subject_id: string;
  };
  body: {
    notes: string;
    [k: string]: unknown;
  };
}

export interface ServerRelationshipsControllerNotesResponse {
  observer_id: string;
  subject_id: string;
  notes: string;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "PUT",
    "path": "/stories/00000000-0000-4000-8000-000000000001/relationships/00000000-0000-4000-8000-000000000001/00000000-0000-4000-8000-000000000001/notes",
    "body": {
      "notes": "example"
    }
  },
  "response": {
    "status": 200,
    "body": {
      "observer_id": "00000000-0000-4000-8000-000000000001",
      "subject_id": "00000000-0000-4000-8000-000000000001",
      "notes": "example"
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
| `observer_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `subject_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_RelationshipsController_notes`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `observer_id === subject_id`: `throw new BadRequestException(text.self);`
- When `typeof value !== 'string'`: `throw new BadRequestException(text.invalid);`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `count !== concrete.length`: `throw new BadRequestException(text.missing);`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/relationship/RelationshipsController.ts:59`.

### PUT `/stories/{story_id}/relationships/{observer_id}/{subject_id}`

Operation ID: `server_RelationshipsController_save`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerRelationshipsControllerSaveRequest {
  path: {
    story_id: string;
    observer_id: string;
    subject_id: string;
  };
  body:
    | {
        appraisal: null;
        mode: "default";
      }
    | {
        appraisal: null;
        mode: "stranger";
      }
    | {
        appraisal: {
          characteristics: {
            [k: string]: number;
          };
          regard: number;
          stability: number;
        };
        mode: "custom";
      };
}

export type ServerRelationshipsControllerSaveResponse =
  Server_25634 | Server_25635 | Server_25636;
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "PUT",
    "path": "/stories/00000000-0000-4000-8000-000000000001/relationships/00000000-0000-4000-8000-000000000001/00000000-0000-4000-8000-000000000001",
    "body": {
      "appraisal": null,
      "mode": "default"
    }
  },
  "response": {
    "status": 200,
    "body": {
      "observer_id": "00000000-0000-4000-8000-000000000001",
      "subject_id": "00000000-0000-4000-8000-000000000001",
      "appraisal": null,
      "mode": "default"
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
| `observer_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `subject_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_RelationshipsController_save`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `relationship_schema`, `relationship_configuration_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `observer_id === subject_id`: `throw new BadRequestException(text.self);`
- When `reciprocal_reputation !== undefined && typeof reciprocal_reputation !== 'boolean'`: `throw new BadRequestException(text.invalid);`
- When `mirror_regard !== undefined && typeof mirror_regard !== 'boolean'`: `throw new BadRequestException(text.invalid);`
- When `retain_default !== undefined && typeof retain_default !== 'boolean'`: `throw new BadRequestException(text.invalid);`
- When `!parsed.success`: `throw new BadRequestException(text.invalid);`
- When `parsed.data.mode === modes.stranger && (!config.use_reputations || !config.allow_strangers)`: `throw new BadRequestException(text.invalid);`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `count !== concrete.length`: `throw new BadRequestException(text.missing);`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/relationship/RelationshipsController.ts:70`.

