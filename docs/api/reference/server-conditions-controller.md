# Conditions

<!-- compatibility-profile -->

> Compatibility reference: these retained controller contracts are not the dedicated native `/v5/` API. Use [native v5](/api/native-v5), [resource catalog](/api/native-resources) and [MCP](/api/mcp) for current authoring. A document schema version does not change an endpoint family.

<!-- /compatibility-profile -->

HTTP contracts for external content clients. Choose the matching source
profile; source availability is separate from deployment. Read
[versioning](../versioning) and [errors](../errors) first.

## compatible source profile

Pinned source: `b0a23791ec265d1b8b6e9d72a355c27ad51ae656`.

### GET `/stories/{story_id}/conditions/{section_id}`

Operation ID: `server_ConditionsController_read`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerConditionsControllerReadRequest {
  path: {
    story_id: string;
    section_id: string;
  };
}

export interface ServerConditionsControllerReadResponse {
  groups: Server_23463;
  id: string;
  subject_kind: Server_23395;
  version_id?: Server_95;
  version_key?: Server_95;
  graph?: Server_23346;
  dependencies: Server_10323;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/conditions/00000000-0000-4000-8000-000000000001"
  },
  "response": {
    "status": 200,
    "body": {
      "groups": [],
      "id": "00000000-0000-4000-8000-000000000001",
      "subject_kind": "state",
      "dependencies": {
        "characters": [],
        "conversations": [],
        "embedded_states": [],
        "states": []
      }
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
| `section_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_ConditionsController_read`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `conversation_record_schema`, `gate_spacing_schema`, `story_state_schema`, `condition_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `section.kind !== 'condition'`: `throw new BadRequestException(text.wrong_kind);`
- When `!(cause instanceof NotFoundException)`: `throw cause;`
- When `!section`: `throw new NotFoundException( storySectionDefaults.errors.section_not_found);`; `throw new NotFoundException( storySectionDefaults.errors.section_not_found);`
- When `!node`: `throw new NotFoundException( storySectionDefaults.errors.section_not_found);`
- When `!block`: `throw new NotFoundException( storySectionDefaults.errors.section_not_found);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/condition/ConditionsController.ts:23`.

### GET `/stories/{story_id}/conditions/{section_id}/usages`

Operation ID: `server_ConditionsController_usages`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerConditionsControllerUsagesRequest {
  path: {
    story_id: string;
    section_id: string;
  };
}

export type ServerConditionsControllerUsagesResponse = ConditionUsage[];
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/conditions/00000000-0000-4000-8000-000000000001/usages"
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
| `section_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_ConditionsController_usages`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `conversation_record_schema`, `gate_spacing_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `section.kind !== 'condition'`: `throw new BadRequestException(text.wrong_kind);`
- When `!(cause instanceof NotFoundException)`: `throw cause;`
- When `!section`: `throw new NotFoundException( storySectionDefaults.errors.section_not_found);`; `throw new NotFoundException( storySectionDefaults.errors.section_not_found);`
- When `!node`: `throw new NotFoundException( storySectionDefaults.errors.section_not_found);`
- When `!block`: `throw new NotFoundException( storySectionDefaults.errors.section_not_found);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/condition/ConditionsController.ts:32`.

### DELETE `/stories/{story_id}/conditions/{section_id}`

Operation ID: `server_ConditionsController_remove`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerConditionsControllerRemoveRequest {
  path: {
    story_id: string;
    section_id: string;
  };
}

export interface ServerConditionsControllerRemoveResponse {
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  id: {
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
    "method": "DELETE",
    "path": "/stories/00000000-0000-4000-8000-000000000001/conditions/00000000-0000-4000-8000-000000000001"
  },
  "response": {
    "status": 200,
    "body": {
      "id": {}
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
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `section_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_ConditionsController_remove`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `section.kind !== story_section_kinds.condition`: `throw new BadRequestException(condition_text.wrong_kind);`
- When `usages.length`: `throw new ConflictException({ message: condition_text.in_use.replace('{contexts}', [...new Set(usages.map(usage => usage.name))].join(', ')), usages, });`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/condition/ConditionsController.ts:41`.

### PUT `/stories/{story_id}/conditions/{section_id}`

Operation ID: `server_ConditionsController_save`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerConditionsControllerSaveRequest {
  path: {
    story_id: string;
    section_id: string;
  };
  body: {
    version_id?: string;
    version_key?: string;
    graph?: {
      source_condition_id?: string;
      source_output_id?: string;
      source_condition_name?: string;
      links: {
        id: string;
        source: string;
        source_handle: string;
        target: string;
        [k: string]: unknown;
      }[];
      nodes: {
        branches: {
          enabled?: boolean;
          unavailable?: boolean;
          id: string;
          label: string;
          numeric_value?: number;
          value?: string | number | boolean;
          [k: string]: unknown;
        }[];
        unavailable?: boolean;
        label_from_state?: boolean;
        image_node?: {
          byte_size: number;
          height: number;
          id: string;
          maturity_level?: number;
          name: string;
          url: string;
          width: number;
          [k: string]: unknown;
        } | null;
        id: string;
        include_other?: boolean;
        kind:
          | "start"
          | "connector"
          | "predicate"
          | "state"
          | "regard"
          | "test"
          | "and"
          | "or"
          | "sum"
          | "exit";
        name: string;
        output_mode?: "gates" | "value";
        position: {
          x: number;
          y: number;
          [k: string]: unknown;
        };
        predicate?: {
          id: string;
          key: string;
          kind:
            "subject" | "trait" | "skill" | "item_quality" | "tag" | "state";
          operator:
            | "="
            | "!="
            | ">"
            | ">="
            | "<"
            | "<="
            | "exists"
            | "!exists"
            | "earned";
          value: string | number | boolean;
          [k: string]: unknown;
        };
        regard?: {
          observer_id: string;
          subject_id: string;
          [k: string]: unknown;
        };
        state_id?: string;
        test_operator?: "=" | "!=" | ">" | ">=" | "<" | "<=";
        [k: string]: unknown;
      }[];
      [k: string]: unknown;
    };
    groups: {
      id: string;
      match_mode: "and" | "or";
      parent_id: string | null;
      predicates: {
        id: string;
        key: string;
        kind: "subject" | "trait" | "skill" | "item_quality" | "tag" | "state";
        operator:
          | "="
          | "!="
          | ">"
          | ">="
          | "<"
          | "<="
          | "exists"
          | "!exists"
          | "earned";
        value: string | number | boolean;
        [k: string]: unknown;
      }[];
      [k: string]: unknown;
    }[];
    id: string;
    subject_kind: ("achievement" | "item" | "role" | "state") | null;
    [k: string]: unknown;
  };
}

export interface ServerConditionsControllerSaveResponse {
  groups: Server_23463;
  id: string;
  subject_kind: Server_23395;
  version_id?: Server_95;
  version_key?: Server_95;
  graph?: Server_23346;
  dependencies: Server_10323;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "PUT",
    "path": "/stories/00000000-0000-4000-8000-000000000001/conditions/00000000-0000-4000-8000-000000000001",
    "body": {
      "groups": [],
      "id": "00000000-0000-4000-8000-000000000001",
      "subject_kind": "achievement"
    }
  },
  "response": {
    "status": 200,
    "body": {
      "groups": [],
      "id": "00000000-0000-4000-8000-000000000001",
      "subject_kind": "state",
      "dependencies": {
        "characters": [],
        "conversations": [],
        "embedded_states": [],
        "states": []
      }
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
| `section_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_ConditionsController_save`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `condition_schema`, `node_image_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!parsed.success || ![input.section_id, source.id].includes(parsed.data.id)`: `throw new BadRequestException(text.invalid);`
- When `section.kind !== 'condition'`: `throw new BadRequestException(text.wrong_kind);`
- When `!parsed.success || image.url.split('?')[0] !== path || !(await this.context.prisma.image.findFirst({ where: { id: image.id, blocked_at: null, OR: [{ story_id }, { input_story_ids: { has: story_id } }], }, select: { id: true }, }))`: `throw new BadRequestException( storySectionDefaults.errors.invalid_image_node, );`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/condition/ConditionsController.ts:50`.

## main source profile

Pinned source: `ba4b9b0a848b721283f48c514d67d3c7182f7d26`.

### GET `/stories/{story_id}/conditions/{section_id}`

Operation ID: `server_ConditionsController_read`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerConditionsControllerReadRequest {
  path: {
    story_id: string;
    section_id: string;
  };
}

export interface ServerConditionsControllerReadResponse {
  groups: Server_23463;
  id: string;
  subject_kind: Server_23395;
  version_id?: Server_95;
  version_key?: Server_95;
  graph?: Server_23346;
  dependencies: Server_10323;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/conditions/00000000-0000-4000-8000-000000000001"
  },
  "response": {
    "status": 200,
    "body": {
      "groups": [],
      "id": "00000000-0000-4000-8000-000000000001",
      "subject_kind": "state",
      "dependencies": {
        "characters": [],
        "conversations": [],
        "embedded_states": [],
        "states": []
      }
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
| `section_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_ConditionsController_read`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `conversation_record_schema`, `gate_spacing_schema`, `story_state_schema`, `condition_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `section.kind !== 'condition'`: `throw new BadRequestException(text.wrong_kind);`
- When `!(cause instanceof NotFoundException)`: `throw cause;`
- When `!section`: `throw new NotFoundException( storySectionDefaults.errors.section_not_found);`; `throw new NotFoundException( storySectionDefaults.errors.section_not_found);`
- When `!node`: `throw new NotFoundException( storySectionDefaults.errors.section_not_found);`
- When `!block`: `throw new NotFoundException( storySectionDefaults.errors.section_not_found);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/condition/ConditionsController.ts:23`.

### GET `/stories/{story_id}/conditions/{section_id}/usages`

Operation ID: `server_ConditionsController_usages`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerConditionsControllerUsagesRequest {
  path: {
    story_id: string;
    section_id: string;
  };
}

export type ServerConditionsControllerUsagesResponse = ConditionUsage[];
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/conditions/00000000-0000-4000-8000-000000000001/usages"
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
| `section_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_ConditionsController_usages`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `conversation_record_schema`, `gate_spacing_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `section.kind !== 'condition'`: `throw new BadRequestException(text.wrong_kind);`
- When `!(cause instanceof NotFoundException)`: `throw cause;`
- When `!section`: `throw new NotFoundException( storySectionDefaults.errors.section_not_found);`; `throw new NotFoundException( storySectionDefaults.errors.section_not_found);`
- When `!node`: `throw new NotFoundException( storySectionDefaults.errors.section_not_found);`
- When `!block`: `throw new NotFoundException( storySectionDefaults.errors.section_not_found);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/condition/ConditionsController.ts:32`.

### DELETE `/stories/{story_id}/conditions/{section_id}`

Operation ID: `server_ConditionsController_remove`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerConditionsControllerRemoveRequest {
  path: {
    story_id: string;
    section_id: string;
  };
}

export interface ServerConditionsControllerRemoveResponse {
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  id: {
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
    "method": "DELETE",
    "path": "/stories/00000000-0000-4000-8000-000000000001/conditions/00000000-0000-4000-8000-000000000001"
  },
  "response": {
    "status": 200,
    "body": {
      "id": {}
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
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `section_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_ConditionsController_remove`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `section.kind !== story_section_kinds.condition`: `throw new BadRequestException(condition_text.wrong_kind);`
- When `usages.length`: `throw new ConflictException({ message: condition_text.in_use.replace('{contexts}', [...new Set(usages.map(usage => usage.name))].join(', ')), usages, });`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/condition/ConditionsController.ts:41`.

### PUT `/stories/{story_id}/conditions/{section_id}`

Operation ID: `server_ConditionsController_save`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerConditionsControllerSaveRequest {
  path: {
    story_id: string;
    section_id: string;
  };
  body: {
    version_id?: string;
    version_key?: string;
    graph?: {
      source_condition_id?: string;
      source_output_id?: string;
      source_condition_name?: string;
      links: {
        id: string;
        source: string;
        source_handle: string;
        target: string;
        [k: string]: unknown;
      }[];
      nodes: {
        branches: {
          enabled?: boolean;
          unavailable?: boolean;
          id: string;
          label: string;
          numeric_value?: number;
          value?: string | number | boolean;
          [k: string]: unknown;
        }[];
        unavailable?: boolean;
        label_from_state?: boolean;
        image_node?: {
          byte_size: number;
          height: number;
          id: string;
          maturity_level?: number;
          name: string;
          url: string;
          width: number;
          [k: string]: unknown;
        } | null;
        id: string;
        include_other?: boolean;
        kind:
          | "start"
          | "connector"
          | "predicate"
          | "state"
          | "regard"
          | "test"
          | "and"
          | "or"
          | "sum"
          | "exit";
        name: string;
        output_mode?: "gates" | "value";
        position: {
          x: number;
          y: number;
          [k: string]: unknown;
        };
        predicate?: {
          id: string;
          key: string;
          kind:
            "subject" | "trait" | "skill" | "item_quality" | "tag" | "state";
          operator:
            | "="
            | "!="
            | ">"
            | ">="
            | "<"
            | "<="
            | "exists"
            | "!exists"
            | "earned";
          value: string | number | boolean;
          [k: string]: unknown;
        };
        regard?: {
          observer_id: string;
          subject_id: string;
          [k: string]: unknown;
        };
        state_id?: string;
        test_operator?: "=" | "!=" | ">" | ">=" | "<" | "<=";
        [k: string]: unknown;
      }[];
      [k: string]: unknown;
    };
    groups: {
      id: string;
      match_mode: "and" | "or";
      parent_id: string | null;
      predicates: {
        id: string;
        key: string;
        kind: "subject" | "trait" | "skill" | "item_quality" | "tag" | "state";
        operator:
          | "="
          | "!="
          | ">"
          | ">="
          | "<"
          | "<="
          | "exists"
          | "!exists"
          | "earned";
        value: string | number | boolean;
        [k: string]: unknown;
      }[];
      [k: string]: unknown;
    }[];
    id: string;
    subject_kind: ("achievement" | "item" | "role" | "state") | null;
    [k: string]: unknown;
  };
}

export interface ServerConditionsControllerSaveResponse {
  groups: Server_23463;
  id: string;
  subject_kind: Server_23395;
  version_id?: Server_95;
  version_key?: Server_95;
  graph?: Server_23346;
  dependencies: Server_10323;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "PUT",
    "path": "/stories/00000000-0000-4000-8000-000000000001/conditions/00000000-0000-4000-8000-000000000001",
    "body": {
      "groups": [],
      "id": "00000000-0000-4000-8000-000000000001",
      "subject_kind": "achievement"
    }
  },
  "response": {
    "status": 200,
    "body": {
      "groups": [],
      "id": "00000000-0000-4000-8000-000000000001",
      "subject_kind": "state",
      "dependencies": {
        "characters": [],
        "conversations": [],
        "embedded_states": [],
        "states": []
      }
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
| `section_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_ConditionsController_save`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `condition_schema`, `node_image_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!parsed.success || ![input.section_id, source.id].includes(parsed.data.id)`: `throw new BadRequestException(text.invalid);`
- When `section.kind !== 'condition'`: `throw new BadRequestException(text.wrong_kind);`
- When `!parsed.success || image.url.split('?')[0] !== path || !(await this.context.prisma.image.findFirst({ where: { id: image.id, blocked_at: null, OR: [{ story_id }, { input_story_ids: { has: story_id } }], }, select: { id: true }, }))`: `throw new BadRequestException( storySectionDefaults.errors.invalid_image_node, );`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/condition/ConditionsController.ts:50`.

