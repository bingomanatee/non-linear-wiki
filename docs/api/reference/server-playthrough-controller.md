# Playthrough

<!-- compatibility-profile -->

> Compatibility reference: these retained controller contracts are not the dedicated native `/v5/` API. Use [native v5](/api/native-v5), [resource catalog](/api/native-resources) and [MCP](/api/mcp) for current authoring. A document schema version does not change an endpoint family.

<!-- /compatibility-profile -->

HTTP contracts for external content clients. Choose the matching source
profile; source availability is separate from deployment. Read
[versioning](../versioning) and [errors](../errors) first.

## compatible source profile

Pinned source: `b0a23791ec265d1b8b6e9d72a355c27ad51ae656`.

### POST `/stories/{story_id}/playthroughs`

Operation ID: `server_PlaythroughController_open`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerPlaythroughControllerOpenRequest {
  path: {
    story_id: string;
  };
  body: {
    edition_id?: string;
    isPreview: boolean;
  };
}

export interface ServerPlaythroughControllerOpenResponse {
  id: string;
  user_id: string;
  story_id: string;
  edition_id: string | null;
  isPreview: boolean;
  playthrough_number: number;
  checkpoint_id: string;
  progress: unknown;
  created_at: string;
  updated_at: string;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/playthroughs",
    "body": {
      "isPreview": false
    }
  },
  "response": {
    "status": 201,
    "body": {
      "id": "00000000-0000-4000-8000-000000000001",
      "user_id": "00000000-0000-4000-8000-000000000001",
      "story_id": "00000000-0000-4000-8000-000000000001",
      "edition_id": "00000000-0000-4000-8000-000000000001",
      "isPreview": false,
      "playthrough_number": 1,
      "checkpoint_id": "00000000-0000-4000-8000-000000000001",
      "progress": {},
      "created_at": "2026-12-02T20:00:00.000Z",
      "updated_at": "2026-12-02T20:00:00.000Z"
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

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_PlaythroughController_open`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `playthrough_open_schema`, `relationship_catalog_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!parsed.success`: `throw new BadRequestException(text.invalid);`
- When `!working && !access.token.startsWith(prefix)`: `throw new BadRequestException(text.no_edition);`
- When `!(error instanceof Prisma.PrismaClientKnownRequestError) || error.code !== 'P2002'`: `throw error;`
- When `!winner`: `throw error;`
- When `!story || story.updates?.[0]?.is_deleted`: `throw missing();`
- When `snapshot === edition_playback.draft`: `throw missing();`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/playthrough/PlaythroughController.ts:16`.

### PUT `/stories/{story_id}/playthroughs/{id}`

Operation ID: `server_PlaythroughController_save`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerPlaythroughControllerSaveRequest {
  path: {
    story_id: string;
    id: string;
  };
  body: {
    relationship_actions?: {
      observer_id: string;
      subject_id: string;
      regard_delta?: number;
      regard_limit?: number;
      once_per_story?: boolean;
      characteristics?: {
        [k: string]: number;
      };
      consequence_id: string;
      establish?: boolean;
      orientation?: -1 | 0 | 1;
      reason?: string;
      significance?: number;
      source: {
        id: string;
        kind: "conversation" | "story";
      };
      id: string;
      occurrence_id: string;
    }[];
    checkpoint_id: string;
    playthrough_number: number;
    progress: {
      avatar_id?: string | null;
      current_section_id: string | null;
      notes?: {
        [k: string]: string;
      };
      history: {
        [k: string]: Validator_26__Schema0;
      }[];
      visits: {
        [k: string]: Validator_26__Schema1;
      }[];
      selections: {
        [k: string]: Validator_26__Schema2;
      }[];
      values: {
        [k: string]: Validator_26__Schema3;
      };
      conversations: {
        [k: string]: Validator_26__Schema4;
      };
      content: Validator_26__Schema5;
      page_start: number;
      page_starts: number[];
      page_title: string;
      target_handle?: string;
      [k: string]: unknown;
    };
  };
}

export interface ServerPlaythroughControllerSaveResponse {
  checkpoint_id: string;
  relationships?: RelationshipSessionView;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "PUT",
    "path": "/stories/00000000-0000-4000-8000-000000000001/playthroughs/00000000-0000-4000-8000-000000000001",
    "body": {
      "checkpoint_id": "00000000-0000-4000-8000-000000000001",
      "playthrough_number": 1,
      "progress": {
        "current_section_id": "00000000-0000-4000-8000-000000000001",
        "history": [],
        "visits": [],
        "selections": [],
        "values": {},
        "conversations": {},
        "content": "example",
        "page_start": 0,
        "page_starts": [],
        "page_title": "Arrival"
      }
    }
  },
  "response": {
    "status": 200,
    "body": {
      "checkpoint_id": "00000000-0000-4000-8000-000000000001"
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
| `id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_PlaythroughController_save`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `playthrough_save_schema`, `playthrough_save_schema.shape.progress`, `relationship_catalog_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!parsed.success`: `throw new BadRequestException(text.invalid);`
- When `record.progress && typeof record.progress === 'object' && 'server_session' in record.progress`: `throw new ForbiddenException(text.server_managed);`
- When `previous.success`: `throw new ForbiddenException(text.reset_forbidden);`
- When `after.history.length < before.history.length || (after.history.length === before.history.length && after.current_section_id !== before.current_section_id)`: `throw new ForbiddenException(text.reset_forbidden);`
- When `!result.count`: `throw new ConflictException(text.conflict);`
- When `!record`: `throw new NotFoundException(text.missing);`
- When `!story || story.updates?.[0]?.is_deleted`: `throw missing();`
- When `snapshot === edition_playback.draft`: `throw missing();`
- When `ids.some((row) => row.playthrough_id !== record.id || row.playthrough_number !== record.playthrough_number)`: `throw new BadRequestException(text.invalid);`
- When `previous`: `throw new BadRequestException(text.duplicate);`
- When `action_signature(previous) !== action_signature(action)`: `throw new BadRequestException(text.duplicate);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/playthrough/PlaythroughController.ts:27`.

### GET `/stories/{story_id}/playthroughs/{id}/relationships`

Operation ID: `server_PlaythroughController_relationships`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerPlaythroughControllerRelationshipsRequest {
  path: {
    story_id: string;
    id: string;
  };
}

export interface ServerPlaythroughControllerRelationshipsResponse {
  history: Server_13972;
  initial: RelationshipCatalog;
  relationships: Server_33465;
  playthrough_id: string;
  playthrough_number: number;
  story_id: string;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/playthroughs/00000000-0000-4000-8000-000000000001/relationships"
  },
  "response": {
    "status": 200,
    "body": {
      "history": [],
      "initial": {
        "characters": [],
        "relationships": [],
        "reputations": []
      },
      "relationships": [],
      "playthrough_id": "00000000-0000-4000-8000-000000000001",
      "playthrough_number": 1,
      "story_id": "00000000-0000-4000-8000-000000000001"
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
| `id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_PlaythroughController_relationships`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `relationship_catalog_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!record`: `throw new NotFoundException(text.missing);`
- When `!story || story.updates?.[0]?.is_deleted`: `throw missing();`
- When `snapshot === edition_playback.draft`: `throw missing();`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/playthrough/PlaythroughController.ts:37`.

### POST `/stories/{story_id}/playthroughs/{id}/reset`

Operation ID: `server_PlaythroughController_reset`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerPlaythroughControllerResetRequest {
  path: {
    story_id: string;
    id: string;
  };
}

export interface ServerPlaythroughControllerResetResponse {
  id: string;
  user_id: string;
  story_id: string;
  edition_id: string | null;
  isPreview: boolean;
  playthrough_number: number;
  checkpoint_id: string;
  progress: unknown;
  created_at: string;
  updated_at: string;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/playthroughs/00000000-0000-4000-8000-000000000001/reset"
  },
  "response": {
    "status": 201,
    "body": {
      "id": "00000000-0000-4000-8000-000000000001",
      "user_id": "00000000-0000-4000-8000-000000000001",
      "story_id": "00000000-0000-4000-8000-000000000001",
      "edition_id": "00000000-0000-4000-8000-000000000001",
      "isPreview": false,
      "playthrough_number": 1,
      "checkpoint_id": "00000000-0000-4000-8000-000000000001",
      "progress": {},
      "created_at": "2026-12-02T20:00:00.000Z",
      "updated_at": "2026-12-02T20:00:00.000Z"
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
| `id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_PlaythroughController_reset`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `relationship_catalog_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!record.isPreview`: `throw new ForbiddenException(text.reset_forbidden);`
- When `story?.creator_id !== user_id`: `throw new ForbiddenException(text.reset_forbidden);`
- When `!record`: `throw new NotFoundException(text.missing);`
- When `!story || story.updates?.[0]?.is_deleted`: `throw missing();`
- When `snapshot === edition_playback.draft`: `throw missing();`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/playthrough/PlaythroughController.ts:46`.

## main source profile

Pinned source: `ba4b9b0a848b721283f48c514d67d3c7182f7d26`.

### POST `/stories/{story_id}/playthroughs`

Operation ID: `server_PlaythroughController_open`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerPlaythroughControllerOpenRequest {
  path: {
    story_id: string;
  };
  body: {
    edition_id?: string;
    isPreview: boolean;
  };
}

export interface ServerPlaythroughControllerOpenResponse {
  id: string;
  user_id: string;
  story_id: string;
  edition_id: string | null;
  isPreview: boolean;
  playthrough_number: number;
  checkpoint_id: string;
  progress: unknown;
  created_at: string;
  updated_at: string;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/playthroughs",
    "body": {
      "isPreview": false
    }
  },
  "response": {
    "status": 201,
    "body": {
      "id": "00000000-0000-4000-8000-000000000001",
      "user_id": "00000000-0000-4000-8000-000000000001",
      "story_id": "00000000-0000-4000-8000-000000000001",
      "edition_id": "00000000-0000-4000-8000-000000000001",
      "isPreview": false,
      "playthrough_number": 1,
      "checkpoint_id": "00000000-0000-4000-8000-000000000001",
      "progress": {},
      "created_at": "2026-12-02T20:00:00.000Z",
      "updated_at": "2026-12-02T20:00:00.000Z"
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

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_PlaythroughController_open`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `playthrough_open_schema`, `relationship_catalog_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!parsed.success`: `throw new BadRequestException(text.invalid);`
- When `!working && !access.token.startsWith(prefix)`: `throw new BadRequestException(text.no_edition);`
- When `!(error instanceof Prisma.PrismaClientKnownRequestError) || error.code !== 'P2002'`: `throw error;`
- When `!winner`: `throw error;`
- When `!story || story.updates?.[0]?.is_deleted`: `throw missing();`
- When `snapshot === edition_playback.draft`: `throw missing();`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/playthrough/PlaythroughController.ts:16`.

### PUT `/stories/{story_id}/playthroughs/{id}`

Operation ID: `server_PlaythroughController_save`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerPlaythroughControllerSaveRequest {
  path: {
    story_id: string;
    id: string;
  };
  body: {
    relationship_actions?: {
      observer_id: string;
      subject_id: string;
      regard_delta?: number;
      regard_limit?: number;
      once_per_story?: boolean;
      characteristics?: {
        [k: string]: number;
      };
      consequence_id: string;
      establish?: boolean;
      orientation?: -1 | 0 | 1;
      reason?: string;
      significance?: number;
      source: {
        id: string;
        kind: "conversation" | "story";
      };
      id: string;
      occurrence_id: string;
    }[];
    checkpoint_id: string;
    playthrough_number: number;
    progress: {
      avatar_id?: string | null;
      current_section_id: string | null;
      notes?: {
        [k: string]: string;
      };
      history: {
        [k: string]: Validator_26__Schema0;
      }[];
      visits: {
        [k: string]: Validator_26__Schema1;
      }[];
      selections: {
        [k: string]: Validator_26__Schema2;
      }[];
      values: {
        [k: string]: Validator_26__Schema3;
      };
      conversations: {
        [k: string]: Validator_26__Schema4;
      };
      content: Validator_26__Schema5;
      page_start: number;
      page_starts: number[];
      page_title: string;
      target_handle?: string;
      [k: string]: unknown;
    };
  };
}

export interface ServerPlaythroughControllerSaveResponse {
  checkpoint_id: string;
  relationships?: RelationshipSessionView;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "PUT",
    "path": "/stories/00000000-0000-4000-8000-000000000001/playthroughs/00000000-0000-4000-8000-000000000001",
    "body": {
      "checkpoint_id": "00000000-0000-4000-8000-000000000001",
      "playthrough_number": 1,
      "progress": {
        "current_section_id": "00000000-0000-4000-8000-000000000001",
        "history": [],
        "visits": [],
        "selections": [],
        "values": {},
        "conversations": {},
        "content": "example",
        "page_start": 0,
        "page_starts": [],
        "page_title": "Arrival"
      }
    }
  },
  "response": {
    "status": 200,
    "body": {
      "checkpoint_id": "00000000-0000-4000-8000-000000000001"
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
| `id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_PlaythroughController_save`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `playthrough_save_schema`, `playthrough_save_schema.shape.progress`, `relationship_catalog_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!parsed.success`: `throw new BadRequestException(text.invalid);`
- When `record.progress && typeof record.progress === 'object' && 'server_session' in record.progress`: `throw new ForbiddenException(text.server_managed);`
- When `previous.success`: `throw new ForbiddenException(text.reset_forbidden);`
- When `after.history.length < before.history.length || (after.history.length === before.history.length && after.current_section_id !== before.current_section_id)`: `throw new ForbiddenException(text.reset_forbidden);`
- When `!result.count`: `throw new ConflictException(text.conflict);`
- When `!record`: `throw new NotFoundException(text.missing);`
- When `!story || story.updates?.[0]?.is_deleted`: `throw missing();`
- When `snapshot === edition_playback.draft`: `throw missing();`
- When `ids.some((row) => row.playthrough_id !== record.id || row.playthrough_number !== record.playthrough_number)`: `throw new BadRequestException(text.invalid);`
- When `previous`: `throw new BadRequestException(text.duplicate);`
- When `action_signature(previous) !== action_signature(action)`: `throw new BadRequestException(text.duplicate);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/playthrough/PlaythroughController.ts:27`.

### GET `/stories/{story_id}/playthroughs/{id}/relationships`

Operation ID: `server_PlaythroughController_relationships`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerPlaythroughControllerRelationshipsRequest {
  path: {
    story_id: string;
    id: string;
  };
}

export interface ServerPlaythroughControllerRelationshipsResponse {
  history: Server_13972;
  initial: RelationshipCatalog;
  relationships: Server_33471;
  playthrough_id: string;
  playthrough_number: number;
  story_id: string;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/playthroughs/00000000-0000-4000-8000-000000000001/relationships"
  },
  "response": {
    "status": 200,
    "body": {
      "history": [],
      "initial": {
        "characters": [],
        "relationships": [],
        "reputations": []
      },
      "relationships": [],
      "playthrough_id": "00000000-0000-4000-8000-000000000001",
      "playthrough_number": 1,
      "story_id": "00000000-0000-4000-8000-000000000001"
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
| `id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_PlaythroughController_relationships`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `relationship_catalog_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!record`: `throw new NotFoundException(text.missing);`
- When `!story || story.updates?.[0]?.is_deleted`: `throw missing();`
- When `snapshot === edition_playback.draft`: `throw missing();`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/playthrough/PlaythroughController.ts:37`.

### POST `/stories/{story_id}/playthroughs/{id}/reset`

Operation ID: `server_PlaythroughController_reset`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerPlaythroughControllerResetRequest {
  path: {
    story_id: string;
    id: string;
  };
}

export interface ServerPlaythroughControllerResetResponse {
  id: string;
  user_id: string;
  story_id: string;
  edition_id: string | null;
  isPreview: boolean;
  playthrough_number: number;
  checkpoint_id: string;
  progress: unknown;
  created_at: string;
  updated_at: string;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/playthroughs/00000000-0000-4000-8000-000000000001/reset"
  },
  "response": {
    "status": 201,
    "body": {
      "id": "00000000-0000-4000-8000-000000000001",
      "user_id": "00000000-0000-4000-8000-000000000001",
      "story_id": "00000000-0000-4000-8000-000000000001",
      "edition_id": "00000000-0000-4000-8000-000000000001",
      "isPreview": false,
      "playthrough_number": 1,
      "checkpoint_id": "00000000-0000-4000-8000-000000000001",
      "progress": {},
      "created_at": "2026-12-02T20:00:00.000Z",
      "updated_at": "2026-12-02T20:00:00.000Z"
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
| `id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_PlaythroughController_reset`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `relationship_catalog_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!record.isPreview`: `throw new ForbiddenException(text.reset_forbidden);`
- When `story?.creator_id !== user_id`: `throw new ForbiddenException(text.reset_forbidden);`
- When `!record`: `throw new NotFoundException(text.missing);`
- When `!story || story.updates?.[0]?.is_deleted`: `throw missing();`
- When `snapshot === edition_playback.draft`: `throw missing();`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/playthrough/PlaythroughController.ts:46`.

