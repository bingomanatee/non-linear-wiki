# Story States

<!-- compatibility-profile -->

> Compatibility reference: these retained controller contracts are not the dedicated native `/v5/` API. Use [native v5](/api/native-v5), [resource catalog](/api/native-resources) and [MCP](/api/mcp) for current authoring. A document schema version does not change an endpoint family.

<!-- /compatibility-profile -->

HTTP contracts for external content clients. Choose the matching source
profile; source availability is separate from deployment. Read
[versioning](../versioning) and [errors](../errors) first.

## compatible source profile

Pinned source: `b0a23791ec265d1b8b6e9d72a355c27ad51ae656`.

### GET `/stories/{story_id}/states/selection/{section_id}`

Operation ID: `server_StoryStatesController_selection`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerStoryStatesControllerSelectionRequest {
  path: {
    story_id: string;
    section_id: string;
  };
}

export interface ServerStoryStatesControllerSelectionResponse {
  state_id: Server_517;
  state_value_id: Server_517;
  state_change_mode: Server_10343;
  branch_value_ids: Server_176;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/states/selection/00000000-0000-4000-8000-000000000001"
  },
  "response": {
    "status": 200,
    "body": {
      "state_id": "00000000-0000-4000-8000-000000000001",
      "state_value_id": "00000000-0000-4000-8000-000000000001",
      "state_change_mode": "single",
      "branch_value_ids": []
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

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_StoryStatesController_selection`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `conversation_record_schema`, `gate_spacing_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `section.kind !== story_section_kinds.state_change && section.kind !== story_section_kinds.state_branch`: `throw new BadRequestException(text.invalid);`
- When `!(cause instanceof NotFoundException)`: `throw cause;`
- When `!section`: `throw new NotFoundException( storySectionDefaults.errors.section_not_found);`; `throw new NotFoundException( storySectionDefaults.errors.section_not_found);`
- When `!node`: `throw new NotFoundException( storySectionDefaults.errors.section_not_found);`
- When `!block`: `throw new NotFoundException( storySectionDefaults.errors.section_not_found);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/state/StoryStatesController.ts:31`.

### PUT `/stories/{story_id}/states/selection/{section_id}/{state_id}`

Operation ID: `server_StoryStatesController_select`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerStoryStatesControllerSelectRequest {
  path: {
    story_id: string;
    section_id: string;
    state_id: string;
  };
  body: {
    state_value_id: Server_95;
    state_change_mode: Server_10344;
    branch_value_ids: Server_176;
    [k: string]: unknown;
  };
}

export interface ServerStoryStatesControllerSelectResponse {
  state_id: string;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "PUT",
    "path": "/stories/00000000-0000-4000-8000-000000000001/states/selection/00000000-0000-4000-8000-000000000001/00000000-0000-4000-8000-000000000001",
    "body": {
      "state_value_id": "00000000-0000-4000-8000-000000000001",
      "state_change_mode": "single",
      "branch_value_ids": []
    }
  },
  "response": {
    "status": 200,
    "body": {
      "state_id": "00000000-0000-4000-8000-000000000001"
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
| `state_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_StoryStatesController_select`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!current || current.is_deleted`: `throw new NotFoundException(text.missing);`
- When `current.kind !== story_section_kinds.state_change && current.kind !== story_section_kinds.state_branch`: `throw new BadRequestException(text.invalid);`
- When `!state`: `throw new NotFoundException(text.missing);`
- When `input.state_change_mode !== undefined`: `throw new BadRequestException(text.invalid);`
- When `current.kind !== story_section_kinds.state_change || !Object.values(state_change_modes) .includes(input.state_change_mode)`: `throw new BadRequestException(text.invalid);`
- When `current.kind === story_section_kinds.state_change && (updated_data.state_change_mode === state_change_modes.multiple || (data && typeof data === 'object' && !Array.isArray(data) && data.state_change_mode === state_change_modes.multiple))`: `throw new BadRequestException(text.invalid);`
- When `multiple && state.meta`: `throw new BadRequestException(text.invalid);`
- When `current.kind === story_section_kinds.state_branch`: `throw new BadRequestException(text.invalid);`
- When `!Array.isArray(ids) || new Set(ids).size !== ids.length || ids.some((id) => !state.state_values.some((value) => value.id === id))`: `throw new BadRequestException(text.invalid);`
- When `input.state_value_id !== undefined`: `throw new BadRequestException(text.invalid);`
- When `!state.state_values.some((value) => value.id === input.state_value_id)`: `throw new BadRequestException(text.invalid);`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `!block || block.part_id !== input.id || block.story_id !== input.story_id || block.kind.system_key !== input.kind`: `throw new BadRequestException('Block kind does not match its entity.');`
- When `args.limit !== undefined && (!Number.isInteger(args.limit) || args.limit < 0)`: `throw new TypeError('Version limit must be a non-negative integer.');`
- When `single && !rows.length`: `throw missing();`
- When `single && !result?.count`: `throw missing();`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/state/StoryStatesController.ts:40`.

### GET `/stories/{story_id}/states/options`

Operation ID: `server_StoryStatesController_options`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerStoryStatesControllerOptionsRequest {
  path: {
    story_id: string;
  };
}

export type ServerStoryStatesControllerOptionsResponse = {
  key: string;
  name: string;
  states: {
    id: string;
    name: string;
    active: boolean;
    value_id: string;
    [k: string]: unknown;
  }[];
  [k: string]: unknown;
}[];
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/states/options"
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
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_StoryStatesController_options`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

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

Source: `apps/server/src/stories/state/StoryStatesController.ts:58`.

### GET `/stories/{story_id}/states/{state_id}/usage-summary`

Operation ID: `server_StoryStatesController_usage_summary`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerStoryStatesControllerUsageSummaryRequest {
  path: {
    story_id: string;
    state_id: string;
  };
}

export type ServerStoryStatesControllerUsageSummaryResponse =
  StateUsageSummary[];
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/states/00000000-0000-4000-8000-000000000001/usage-summary"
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
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `state_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_StoryStatesController_usage_summary`.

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

Source: `apps/server/src/stories/state/StoryStatesController.ts:66`.

### GET `/stories/{story_id}/states/{state_id}/usages/{kind}`

Operation ID: `server_StoryStatesController_usage_details`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerStoryStatesControllerUsageDetailsRequest {
  path: {
    story_id: string;
    state_id: string;
    kind: string;
  };
}

export type ServerStoryStatesControllerUsageDetailsResponse =
  StateAssociationUsage[];
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/states/00000000-0000-4000-8000-000000000001/usages/00000000-0000-4000-8000-000000000001"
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
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `state_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `kind` | path | yes | `{"type":"string"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_StoryStatesController_usage_details`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!Object.keys(association_owner_kinds).includes(kind)`: `throw new BadRequestException();`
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

Source: `apps/server/src/stories/state/StoryStatesController.ts:75`.

### GET `/stories/{story_id}/states/{state_id}/associations`

Operation ID: `server_StoryStatesController_associations`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerStoryStatesControllerAssociationsRequest {
  path: {
    story_id: string;
    state_id: string;
  };
}

export type ServerStoryStatesControllerAssociationsResponse =
  StateAssociationUsage[];
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/states/00000000-0000-4000-8000-000000000001/associations"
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
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `state_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_StoryStatesController_associations`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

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

Source: `apps/server/src/stories/state/StoryStatesController.ts:89`.

### GET `/stories/{story_id}/states`

Operation ID: `server_StoryStatesController_list`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerStoryStatesControllerListRequest {
  path: {
    story_id: string;
  };
  query?: {
    ids?: Server_95;
  };
}

export type ServerStoryStatesControllerListResponse = StoryState[];
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/states"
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
| `ids` | query | no | `{"$ref":"#/components/schemas/server_95"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_StoryStatesController_list`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `ids !== undefined && typeof ids !== 'string'`: `throw new BadRequestException();`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/state/StoryStatesController.ts:98`.

### PUT `/stories/{story_id}/states`

Operation ID: `server_StoryStatesController_save`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerStoryStatesControllerSaveRequest {
  path: {
    story_id: string;
  };
  body: {
    unavailable?: boolean;
    is_boolean?: boolean;
    revision_id?: string;
    version_id?: string;
    version_key?: string;
    template_id?: string;
    /**
     * @minItems 2
     * @maxItems 2
     */
    heritage?: Validator_14Root[];
    intermediates?: Validator_14Root[];
    description: string;
    id: string;
    meta?: {
      leading_inputs?: {
        state_id: string;
        value_ids: string[];
      }[];
      cells: {
        leading_value_ids?: (string | null)[];
        column_value_id: string | null;
        output_value_id: string;
        row_value_id: string | null;
      }[];
      column_state_id: string;
      column_value_ids: string[];
      /**
       * @minItems 1
       */
      outputs: {
        color: string;
        value_id: string;
      }[];
      row_state_id: string;
      row_value_ids: string[];
      unknown_value_id: string;
    };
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

export interface ServerStoryStatesControllerSaveResponse {
  version_id?: Server_95;
  version_key?: Server_95;
  unavailable?: Server_516;
  is_boolean?: Server_516;
  template_id?: Server_95;
  description: string;
  heritage?: Server_9835;
  id: string;
  intermediates?: Server_9835;
  meta?: MetaStateDefinition;
  name: string;
  revision_id?: Server_95;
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
    "method": "PUT",
    "path": "/stories/00000000-0000-4000-8000-000000000001/states",
    "body": {
      "id": "00000000-0000-4000-8000-000000000200",
      "name": "readiness",
      "description": "Whether the reader is ready.",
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
    "status": 200,
    "body": {
      "description": "The reader arrives in the valley.",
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



Uses the [record concurrency contract](../concurrency).

**Parameters**

| Name | Location | Required | Schema |
| --- | --- | --- | --- |
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_StoryStatesController_save`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `story_state_schema`, `state_type_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!parsed.success`: `throw new BadRequestException(text.invalid);`
- When `existing && existing.story_id !== story_id`: `throw new NotFoundException(text.missing);`
- When `cause instanceof Prisma.PrismaClientKnownRequestError && cause.code === 'P2003'`: `throw new ConflictException(text.referenced);`
- When `cause instanceof Prisma.PrismaClientKnownRequestError && cause.code === 'P2002'`: `throw new ConflictException(text.duplicate);`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `state.meta`: `throw new BadRequestException(text.template_readonly);`
- When `!template`: `throw new NotFoundException(text.missing_template);`
- When `template.state_values.some(value => value.unavailable)`: `throw new BadRequestException(text.template_readonly);`
- When `template.state_values.length !== state.state_values.length`: `throw new BadRequestException(text.template_readonly);`
- When `(value.key ?? state_option_key(value.name)) !== key || value.numeric_value !== (option.numeric_value ?? boolean_state_option(key)?.numeric_value) || state_option_label(value.name) !== label || value.rename_scope`: `throw new BadRequestException(text.template_readonly);`
- When `existing && Boolean(existing.meta || existing.factory) !== Boolean(state.meta)`: `throw new ConflictException(text.fixed_kind);`
- When `existing?.meta && existing.meta.unknown_value_id !== meta.unknown_value_id`: `throw new ConflictException(text.fixed_inputs);`
- When `state.heritage`: `throw new BadRequestException(text.invalid);`
- When `[...external].some(id => !catalog.has(id))`: `throw new Error(text.invalid);`
- When `seen.has(stage.id)`: `throw new Error(text.invalid);`
- When `source.id === state.id`: `throw new Error(text.invalid);`
- When `!source.meta`: `throw new Error(text.invalid);`
- When `!current || current.id === state.id`: `throw new Error(text.invalid);`
- When `dependency(current)`: `throw new Error(text.invalid);`
- When `(boolean && (label !== boolean.name || value.rename_scope || (value.numeric_value !== undefined && value.numeric_value !== boolean.numeric_value))) || (boolean_state_option(old?.key) && old?.key !== key)`: `throw new BadRequestException(text.boolean_readonly);`
- When `old?.key && old.key !== key && value.rename_scope !== 'diverge'`: `throw new BadRequestException(text.immutable_key);`
- When `value.rename_scope === 'diverge' && (old?.key === key || option)`: `throw new ConflictException(text.diverge_key);`
- When `option.label !== label && old?.name !== value.name && (old || value.key || value.rename_scope) && !input.fallback`: `throw new ConflictException(text.shared_rename);`
- When `(others || virtual) && value.rename_scope !== 'all'`: `throw new ConflictException(text.shared_rename);`
- When `!option`: `throw new BadRequestException(text.invalid);`
- When `owner && (owner.owner_id !== state.id || owner.story_id !== story_id)`: `throw new ConflictException();`
- When `await database.storyState.findUnique({ where: { id: stage.id } })`: `throw new ConflictException();`
- When `targets.some(target => target.story_id !== story_id)`: `throw new NotFoundException();`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/state/StoryStatesController.ts:111`.

### POST `/stories/{story_id}/states/analyze`

Operation ID: `server_StoryStatesController_analyze`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerStoryStatesControllerAnalyzeRequest {
  path: {
    story_id: string;
  };
  body: {
    unavailable?: boolean;
    is_boolean?: boolean;
    revision_id?: string;
    version_id?: string;
    version_key?: string;
    template_id?: string;
    /**
     * @minItems 2
     * @maxItems 2
     */
    heritage?: Validator_14Root[];
    intermediates?: Validator_14Root[];
    description: string;
    id: string;
    meta?: {
      leading_inputs?: {
        state_id: string;
        value_ids: string[];
      }[];
      cells: {
        leading_value_ids?: (string | null)[];
        column_value_id: string | null;
        output_value_id: string;
        row_value_id: string | null;
      }[];
      column_state_id: string;
      column_value_ids: string[];
      /**
       * @minItems 1
       */
      outputs: {
        color: string;
        value_id: string;
      }[];
      row_state_id: string;
      row_value_ids: string[];
      unknown_value_id: string;
    };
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
  } & {
    [k: string]: unknown;
  };
}

export interface ServerStoryStatesControllerAnalyzeResponse {
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  feedback: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  usage: {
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
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/states/analyze",
    "body": {
      "id": "00000000-0000-4000-8000-000000000220",
      "name": "Consistency",
      "description": "A remembered claim",
      "start_value_id": "00000000-0000-4000-8000-000000000222",
      "state_values": [
        {
          "id": "00000000-0000-4000-8000-000000000221",
          "name": "Consistent"
        },
        {
          "id": "00000000-0000-4000-8000-000000000222",
          "name": "Unknown"
        }
      ],
      "meta": {
        "row_state_id": "00000000-0000-4000-8000-000000000200",
        "column_state_id": "00000000-0000-4000-8000-000000000210",
        "row_value_ids": [
          "00000000-0000-4000-8000-000000000201"
        ],
        "column_value_ids": [
          "00000000-0000-4000-8000-000000000211"
        ],
        "unknown_value_id": "00000000-0000-4000-8000-000000000222",
        "outputs": [
          {
            "color": "#ffffff",
            "value_id": "00000000-0000-4000-8000-000000000221"
          }
        ],
        "cells": [
          {
            "row_value_id": "00000000-0000-4000-8000-000000000201",
            "column_value_id": "00000000-0000-4000-8000-000000000211",
            "output_value_id": "00000000-0000-4000-8000-000000000221"
          }
        ]
      }
    }
  },
  "response": {
    "status": 201,
    "body": {
      "feedback": {},
      "usage": {}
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

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_StoryStatesController_analyze`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `story_state_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!parsed.success || !parsed.data.meta`: `throw new BadRequestException(text.invalid);`
- When `Buffer.byteLength(context) > assist_provider_defaults.max_input_bytes`: `throw new BadRequestException(text.large);`
- When `!key`: `throw new ServiceUnavailableException(text.key_missing);`
- When `!response.ok`: `throw new Error(text.failed);`
- When `result.status !== 'completed' || !result.usage || output.some((item) => item.type === 'refusal')`: `throw new Error();`
- When `words < 5 || words > 100`: `throw new Error(text.failed);`
- When `!unlimited && (balance._sum.amount ?? 0) < credits`: `throw new HttpException( 'Buy AI credits before generating sections.', HttpStatus.PAYMENT_REQUIRED, );`
- When `charged_credits > input.reservation_credits`: `throw new ServiceUnavailableException('Text usage exceeded reservation.');`
- When `!reservation || reservation.account_id !== account.id || released || reservation.amount !== -input.reservation_credits`: `throw new ServiceUnavailableException('Text reservation unavailable.');`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/state/StoryStatesController.ts:120`.

### DELETE `/stories/{story_id}/states/{state_id}`

Operation ID: `server_StoryStatesController_remove`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerStoryStatesControllerRemoveRequest {
  path: {
    story_id: string;
    state_id: string;
  };
}

export interface ServerStoryStatesControllerRemoveResponse {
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
    "path": "/stories/00000000-0000-4000-8000-000000000001/states/00000000-0000-4000-8000-000000000001"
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



**Parameters**

| Name | Location | Required | Schema |
| --- | --- | --- | --- |
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `state_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_StoryStatesController_remove`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `result.usages.length`: `throw new ConflictException({ message: text.in_use, usages: result.usages, });`
- When `!result.count`: `throw new NotFoundException(text.missing);`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/state/StoryStatesController.ts:129`.

## main source profile

Pinned source: `ba4b9b0a848b721283f48c514d67d3c7182f7d26`.

### GET `/stories/{story_id}/states/selection/{section_id}`

Operation ID: `server_StoryStatesController_selection`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerStoryStatesControllerSelectionRequest {
  path: {
    story_id: string;
    section_id: string;
  };
}

export interface ServerStoryStatesControllerSelectionResponse {
  state_id: Server_517;
  state_value_id: Server_517;
  state_change_mode: Server_10343;
  branch_value_ids: Server_176;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/states/selection/00000000-0000-4000-8000-000000000001"
  },
  "response": {
    "status": 200,
    "body": {
      "state_id": "00000000-0000-4000-8000-000000000001",
      "state_value_id": "00000000-0000-4000-8000-000000000001",
      "state_change_mode": "single",
      "branch_value_ids": []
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

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_StoryStatesController_selection`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `conversation_record_schema`, `gate_spacing_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `section.kind !== story_section_kinds.state_change && section.kind !== story_section_kinds.state_branch`: `throw new BadRequestException(text.invalid);`
- When `!(cause instanceof NotFoundException)`: `throw cause;`
- When `!section`: `throw new NotFoundException( storySectionDefaults.errors.section_not_found);`; `throw new NotFoundException( storySectionDefaults.errors.section_not_found);`
- When `!node`: `throw new NotFoundException( storySectionDefaults.errors.section_not_found);`
- When `!block`: `throw new NotFoundException( storySectionDefaults.errors.section_not_found);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/state/StoryStatesController.ts:31`.

### PUT `/stories/{story_id}/states/selection/{section_id}/{state_id}`

Operation ID: `server_StoryStatesController_select`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerStoryStatesControllerSelectRequest {
  path: {
    story_id: string;
    section_id: string;
    state_id: string;
  };
  body: {
    state_value_id: Server_95;
    state_change_mode: Server_10344;
    branch_value_ids: Server_176;
    [k: string]: unknown;
  };
}

export interface ServerStoryStatesControllerSelectResponse {
  state_id: string;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "PUT",
    "path": "/stories/00000000-0000-4000-8000-000000000001/states/selection/00000000-0000-4000-8000-000000000001/00000000-0000-4000-8000-000000000001",
    "body": {
      "state_value_id": "00000000-0000-4000-8000-000000000001",
      "state_change_mode": "single",
      "branch_value_ids": []
    }
  },
  "response": {
    "status": 200,
    "body": {
      "state_id": "00000000-0000-4000-8000-000000000001"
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
| `state_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_StoryStatesController_select`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!current || current.is_deleted`: `throw new NotFoundException(text.missing);`
- When `current.kind !== story_section_kinds.state_change && current.kind !== story_section_kinds.state_branch`: `throw new BadRequestException(text.invalid);`
- When `!state`: `throw new NotFoundException(text.missing);`
- When `input.state_change_mode !== undefined`: `throw new BadRequestException(text.invalid);`
- When `current.kind !== story_section_kinds.state_change || !Object.values(state_change_modes) .includes(input.state_change_mode)`: `throw new BadRequestException(text.invalid);`
- When `current.kind === story_section_kinds.state_change && (updated_data.state_change_mode === state_change_modes.multiple || (data && typeof data === 'object' && !Array.isArray(data) && data.state_change_mode === state_change_modes.multiple))`: `throw new BadRequestException(text.invalid);`
- When `multiple && state.meta`: `throw new BadRequestException(text.invalid);`
- When `current.kind === story_section_kinds.state_branch`: `throw new BadRequestException(text.invalid);`
- When `!Array.isArray(ids) || new Set(ids).size !== ids.length || ids.some((id) => !state.state_values.some((value) => value.id === id))`: `throw new BadRequestException(text.invalid);`
- When `input.state_value_id !== undefined`: `throw new BadRequestException(text.invalid);`
- When `!state.state_values.some((value) => value.id === input.state_value_id)`: `throw new BadRequestException(text.invalid);`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `!block || block.part_id !== input.id || block.story_id !== input.story_id || block.kind.system_key !== input.kind`: `throw new BadRequestException('Block kind does not match its entity.');`
- When `args.limit !== undefined && (!Number.isInteger(args.limit) || args.limit < 0)`: `throw new TypeError('Version limit must be a non-negative integer.');`
- When `single && !rows.length`: `throw missing();`
- When `single && !result?.count`: `throw missing();`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/state/StoryStatesController.ts:40`.

### GET `/stories/{story_id}/states/options`

Operation ID: `server_StoryStatesController_options`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerStoryStatesControllerOptionsRequest {
  path: {
    story_id: string;
  };
}

export type ServerStoryStatesControllerOptionsResponse = {
  key: string;
  name: string;
  states: {
    id: string;
    name: string;
    active: boolean;
    value_id: string;
    [k: string]: unknown;
  }[];
  [k: string]: unknown;
}[];
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/states/options"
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
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_StoryStatesController_options`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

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

Source: `apps/server/src/stories/state/StoryStatesController.ts:58`.

### GET `/stories/{story_id}/states/{state_id}/usage-summary`

Operation ID: `server_StoryStatesController_usage_summary`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerStoryStatesControllerUsageSummaryRequest {
  path: {
    story_id: string;
    state_id: string;
  };
}

export type ServerStoryStatesControllerUsageSummaryResponse =
  StateUsageSummary[];
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/states/00000000-0000-4000-8000-000000000001/usage-summary"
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
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `state_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_StoryStatesController_usage_summary`.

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

Source: `apps/server/src/stories/state/StoryStatesController.ts:66`.

### GET `/stories/{story_id}/states/{state_id}/usages/{kind}`

Operation ID: `server_StoryStatesController_usage_details`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerStoryStatesControllerUsageDetailsRequest {
  path: {
    story_id: string;
    state_id: string;
    kind: string;
  };
}

export type ServerStoryStatesControllerUsageDetailsResponse =
  StateAssociationUsage[];
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/states/00000000-0000-4000-8000-000000000001/usages/00000000-0000-4000-8000-000000000001"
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
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `state_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `kind` | path | yes | `{"type":"string"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_StoryStatesController_usage_details`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!Object.keys(association_owner_kinds).includes(kind)`: `throw new BadRequestException();`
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

Source: `apps/server/src/stories/state/StoryStatesController.ts:75`.

### GET `/stories/{story_id}/states/{state_id}/associations`

Operation ID: `server_StoryStatesController_associations`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerStoryStatesControllerAssociationsRequest {
  path: {
    story_id: string;
    state_id: string;
  };
}

export type ServerStoryStatesControllerAssociationsResponse =
  StateAssociationUsage[];
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/states/00000000-0000-4000-8000-000000000001/associations"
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
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `state_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_StoryStatesController_associations`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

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

Source: `apps/server/src/stories/state/StoryStatesController.ts:89`.

### GET `/stories/{story_id}/states`

Operation ID: `server_StoryStatesController_list`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerStoryStatesControllerListRequest {
  path: {
    story_id: string;
  };
  query?: {
    ids?: Server_95;
  };
}

export type ServerStoryStatesControllerListResponse = StoryState[];
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/states"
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
| `ids` | query | no | `{"$ref":"#/components/schemas/server_95"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_StoryStatesController_list`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `ids !== undefined && typeof ids !== 'string'`: `throw new BadRequestException();`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/state/StoryStatesController.ts:98`.

### PUT `/stories/{story_id}/states`

Operation ID: `server_StoryStatesController_save`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerStoryStatesControllerSaveRequest {
  path: {
    story_id: string;
  };
  body: {
    unavailable?: boolean;
    is_boolean?: boolean;
    revision_id?: string;
    version_id?: string;
    version_key?: string;
    template_id?: string;
    /**
     * @minItems 2
     * @maxItems 2
     */
    heritage?: Validator_14Root[];
    intermediates?: Validator_14Root[];
    description: string;
    id: string;
    meta?: {
      leading_inputs?: {
        state_id: string;
        value_ids: string[];
      }[];
      cells: {
        leading_value_ids?: (string | null)[];
        column_value_id: string | null;
        output_value_id: string;
        row_value_id: string | null;
      }[];
      column_state_id: string;
      column_value_ids: string[];
      /**
       * @minItems 1
       */
      outputs: {
        color: string;
        value_id: string;
      }[];
      row_state_id: string;
      row_value_ids: string[];
      unknown_value_id: string;
    };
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

export interface ServerStoryStatesControllerSaveResponse {
  version_id?: Server_95;
  version_key?: Server_95;
  unavailable?: Server_516;
  is_boolean?: Server_516;
  template_id?: Server_95;
  description: string;
  heritage?: Server_9835;
  id: string;
  intermediates?: Server_9835;
  meta?: MetaStateDefinition;
  name: string;
  revision_id?: Server_95;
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
    "method": "PUT",
    "path": "/stories/00000000-0000-4000-8000-000000000001/states",
    "body": {
      "id": "00000000-0000-4000-8000-000000000200",
      "name": "readiness",
      "description": "Whether the reader is ready.",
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
    "status": 200,
    "body": {
      "description": "The reader arrives in the valley.",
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



Uses the [record concurrency contract](../concurrency).

**Parameters**

| Name | Location | Required | Schema |
| --- | --- | --- | --- |
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_StoryStatesController_save`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `story_state_schema`, `state_type_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!parsed.success`: `throw new BadRequestException(text.invalid);`
- When `existing && existing.story_id !== story_id`: `throw new NotFoundException(text.missing);`
- When `cause instanceof Prisma.PrismaClientKnownRequestError && cause.code === 'P2003'`: `throw new ConflictException(text.referenced);`
- When `cause instanceof Prisma.PrismaClientKnownRequestError && cause.code === 'P2002'`: `throw new ConflictException(text.duplicate);`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `state.meta`: `throw new BadRequestException(text.template_readonly);`
- When `!template`: `throw new NotFoundException(text.missing_template);`
- When `template.state_values.some(value => value.unavailable)`: `throw new BadRequestException(text.template_readonly);`
- When `template.state_values.length !== state.state_values.length`: `throw new BadRequestException(text.template_readonly);`
- When `(value.key ?? state_option_key(value.name)) !== key || value.numeric_value !== (option.numeric_value ?? boolean_state_option(key)?.numeric_value) || state_option_label(value.name) !== label || value.rename_scope`: `throw new BadRequestException(text.template_readonly);`
- When `existing && Boolean(existing.meta || existing.factory) !== Boolean(state.meta)`: `throw new ConflictException(text.fixed_kind);`
- When `existing?.meta && existing.meta.unknown_value_id !== meta.unknown_value_id`: `throw new ConflictException(text.fixed_inputs);`
- When `state.heritage`: `throw new BadRequestException(text.invalid);`
- When `[...external].some(id => !catalog.has(id))`: `throw new Error(text.invalid);`
- When `seen.has(stage.id)`: `throw new Error(text.invalid);`
- When `source.id === state.id`: `throw new Error(text.invalid);`
- When `!source.meta`: `throw new Error(text.invalid);`
- When `!current || current.id === state.id`: `throw new Error(text.invalid);`
- When `dependency(current)`: `throw new Error(text.invalid);`
- When `(boolean && (label !== boolean.name || value.rename_scope || (value.numeric_value !== undefined && value.numeric_value !== boolean.numeric_value))) || (boolean_state_option(old?.key) && old?.key !== key)`: `throw new BadRequestException(text.boolean_readonly);`
- When `old?.key && old.key !== key && value.rename_scope !== 'diverge'`: `throw new BadRequestException(text.immutable_key);`
- When `value.rename_scope === 'diverge' && (old?.key === key || option)`: `throw new ConflictException(text.diverge_key);`
- When `option.label !== label && old?.name !== value.name && (old || value.key || value.rename_scope) && !input.fallback`: `throw new ConflictException(text.shared_rename);`
- When `(others || virtual) && value.rename_scope !== 'all'`: `throw new ConflictException(text.shared_rename);`
- When `!option`: `throw new BadRequestException(text.invalid);`
- When `owner && (owner.owner_id !== state.id || owner.story_id !== story_id)`: `throw new ConflictException();`
- When `await database.storyState.findUnique({ where: { id: stage.id } })`: `throw new ConflictException();`
- When `targets.some(target => target.story_id !== story_id)`: `throw new NotFoundException();`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/state/StoryStatesController.ts:111`.

### POST `/stories/{story_id}/states/analyze`

Operation ID: `server_StoryStatesController_analyze`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerStoryStatesControllerAnalyzeRequest {
  path: {
    story_id: string;
  };
  body: {
    unavailable?: boolean;
    is_boolean?: boolean;
    revision_id?: string;
    version_id?: string;
    version_key?: string;
    template_id?: string;
    /**
     * @minItems 2
     * @maxItems 2
     */
    heritage?: Validator_14Root[];
    intermediates?: Validator_14Root[];
    description: string;
    id: string;
    meta?: {
      leading_inputs?: {
        state_id: string;
        value_ids: string[];
      }[];
      cells: {
        leading_value_ids?: (string | null)[];
        column_value_id: string | null;
        output_value_id: string;
        row_value_id: string | null;
      }[];
      column_state_id: string;
      column_value_ids: string[];
      /**
       * @minItems 1
       */
      outputs: {
        color: string;
        value_id: string;
      }[];
      row_state_id: string;
      row_value_ids: string[];
      unknown_value_id: string;
    };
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
  } & {
    [k: string]: unknown;
  };
}

export interface ServerStoryStatesControllerAnalyzeResponse {
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  feedback: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  usage: {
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
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/states/analyze",
    "body": {
      "id": "00000000-0000-4000-8000-000000000220",
      "name": "Consistency",
      "description": "A remembered claim",
      "start_value_id": "00000000-0000-4000-8000-000000000222",
      "state_values": [
        {
          "id": "00000000-0000-4000-8000-000000000221",
          "name": "Consistent"
        },
        {
          "id": "00000000-0000-4000-8000-000000000222",
          "name": "Unknown"
        }
      ],
      "meta": {
        "row_state_id": "00000000-0000-4000-8000-000000000200",
        "column_state_id": "00000000-0000-4000-8000-000000000210",
        "row_value_ids": [
          "00000000-0000-4000-8000-000000000201"
        ],
        "column_value_ids": [
          "00000000-0000-4000-8000-000000000211"
        ],
        "unknown_value_id": "00000000-0000-4000-8000-000000000222",
        "outputs": [
          {
            "color": "#ffffff",
            "value_id": "00000000-0000-4000-8000-000000000221"
          }
        ],
        "cells": [
          {
            "row_value_id": "00000000-0000-4000-8000-000000000201",
            "column_value_id": "00000000-0000-4000-8000-000000000211",
            "output_value_id": "00000000-0000-4000-8000-000000000221"
          }
        ]
      }
    }
  },
  "response": {
    "status": 201,
    "body": {
      "feedback": {},
      "usage": {}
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

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_StoryStatesController_analyze`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `story_state_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!parsed.success || !parsed.data.meta`: `throw new BadRequestException(text.invalid);`
- When `Buffer.byteLength(context) > assist_provider_defaults.max_input_bytes`: `throw new BadRequestException(text.large);`
- When `!key`: `throw new ServiceUnavailableException(text.key_missing);`
- When `!response.ok`: `throw new Error(text.failed);`
- When `result.status !== 'completed' || !result.usage || output.some((item) => item.type === 'refusal')`: `throw new Error();`
- When `words < 5 || words > 100`: `throw new Error(text.failed);`
- When `!unlimited && (balance._sum.amount ?? 0) < credits`: `throw new HttpException( 'Buy AI credits before generating sections.', HttpStatus.PAYMENT_REQUIRED, );`
- When `charged_credits > input.reservation_credits`: `throw new ServiceUnavailableException('Text usage exceeded reservation.');`
- When `!reservation || reservation.account_id !== account.id || released || reservation.amount !== -input.reservation_credits`: `throw new ServiceUnavailableException('Text reservation unavailable.');`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/state/StoryStatesController.ts:120`.

### DELETE `/stories/{story_id}/states/{state_id}`

Operation ID: `server_StoryStatesController_remove`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerStoryStatesControllerRemoveRequest {
  path: {
    story_id: string;
    state_id: string;
  };
}

export interface ServerStoryStatesControllerRemoveResponse {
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
    "path": "/stories/00000000-0000-4000-8000-000000000001/states/00000000-0000-4000-8000-000000000001"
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



**Parameters**

| Name | Location | Required | Schema |
| --- | --- | --- | --- |
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `state_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_StoryStatesController_remove`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `result.usages.length`: `throw new ConflictException({ message: text.in_use, usages: result.usages, });`
- When `!result.count`: `throw new NotFoundException(text.missing);`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/state/StoryStatesController.ts:129`.

