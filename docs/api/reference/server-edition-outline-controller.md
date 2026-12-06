# Edition Outline

<!-- compatibility-profile -->

> Compatibility reference: these retained controller contracts are not the dedicated native `/v5/` API. Use [native v5](/api/native-v5), [resource catalog](/api/native-resources) and [MCP](/api/mcp) for current authoring. A document schema version does not change an endpoint family.

<!-- /compatibility-profile -->

HTTP contracts for external content clients. Choose the matching source
profile; source availability is separate from deployment. Read
[versioning](../versioning) and [errors](../errors) first.

## compatible source profile

Pinned source: `b0a23791ec265d1b8b6e9d72a355c27ad51ae656`.

### GET `/stories/{story_id}/editions/{edition_id}/outline`

Operation ID: `server_EditionOutlineController_outline`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerEditionOutlineControllerOutlineRequest {
  path: {
    story_id: string;
    edition_id: string;
  };
}

export interface ServerEditionOutlineControllerOutlineResponse {
  edition_id: string;
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  audience_rating: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  maturity_level: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  status: {
    [k: string]: unknown;
  };
  graph: Server_30434;
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  number: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  previous_number: {
    [k: string]: unknown;
  };
  story_id: string;
  title: string;
  changed_ids: Server_176;
  removed: Server_30427;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/editions/00000000-0000-4000-8000-000000000001/outline"
  },
  "response": {
    "status": 200,
    "body": {
      "edition_id": "00000000-0000-4000-8000-000000000001",
      "audience_rating": {},
      "maturity_level": {},
      "status": {},
      "graph": {
        "approved_at": "example",
        "blocks": {
          "length": 0,
          "__@unscopables@152": {}
        },
        "links": []
      },
      "number": {},
      "previous_number": {},
      "story_id": "00000000-0000-4000-8000-000000000001",
      "title": "Arrival",
      "changed_ids": [],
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
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `edition_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_EditionOutlineController_outline`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `conversation_record_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!await this.users.can(user_id, accessActions.story_status_manage)`: `throw new ForbiddenException(text.review_forbidden);`
- When `!edition`: `throw new NotFoundException(text.missing);`
- When `!edition.legacy_approved_at`: `throw new NotFoundException(text.missing);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/edition/EditionOutlineController.ts:14`.

### GET `/stories/{story_id}/editions/{edition_id}/preview/{section_id}`

Operation ID: `server_EditionOutlineController_preview`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerEditionOutlineControllerPreviewRequest {
  path: {
    story_id: string;
    edition_id: string;
    section_id: string;
  };
}

export interface ServerEditionOutlineControllerPreviewResponse {
  conversations: ConversationSnapshot;
  document: null;
  documents: Record<string, never>;
  graph: StorySectionGraph;
  playback_token: string;
  section_id: string;
  story_id: string;
  title: string;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/editions/00000000-0000-4000-8000-000000000001/preview/00000000-0000-4000-8000-000000000001"
  },
  "response": {
    "status": 200,
    "body": {
      "conversations": {
        "characters": [],
        "conversations": []
      },
      "document": null,
      "documents": {},
      "graph": {
        "blocks": [],
        "links": []
      },
      "playback_token": "example",
      "section_id": "00000000-0000-4000-8000-000000000001",
      "story_id": "00000000-0000-4000-8000-000000000001",
      "title": "Arrival"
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
| `edition_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `section_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_EditionOutlineController_preview`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `conversation_record_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!section || !['section', 'container'].includes(section.kind)`: `throw new NotFoundException(text.missing_page);`
- When `!await this.users.can(user_id, accessActions.story_status_manage)`: `throw new ForbiddenException(text.review_forbidden);`
- When `!edition`: `throw new NotFoundException(text.missing);`
- When `!edition.legacy_approved_at`: `throw new NotFoundException(text.missing);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/edition/EditionOutlineController.ts:23`.

## main source profile

Pinned source: `ba4b9b0a848b721283f48c514d67d3c7182f7d26`.

### GET `/stories/{story_id}/editions/{edition_id}/outline`

Operation ID: `server_EditionOutlineController_outline`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerEditionOutlineControllerOutlineRequest {
  path: {
    story_id: string;
    edition_id: string;
  };
}

export interface ServerEditionOutlineControllerOutlineResponse {
  edition_id: string;
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  audience_rating: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  maturity_level: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  status: {
    [k: string]: unknown;
  };
  graph: Server_30434;
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  number: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  previous_number: {
    [k: string]: unknown;
  };
  story_id: string;
  title: string;
  changed_ids: Server_176;
  removed: Server_30427;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/editions/00000000-0000-4000-8000-000000000001/outline"
  },
  "response": {
    "status": 200,
    "body": {
      "edition_id": "00000000-0000-4000-8000-000000000001",
      "audience_rating": {},
      "maturity_level": {},
      "status": {},
      "graph": {
        "approved_at": "example",
        "blocks": {
          "length": 0,
          "__@unscopables@152": {}
        },
        "links": []
      },
      "number": {},
      "previous_number": {},
      "story_id": "00000000-0000-4000-8000-000000000001",
      "title": "Arrival",
      "changed_ids": [],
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
| `story_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `edition_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_EditionOutlineController_outline`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `conversation_record_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!await this.users.can(user_id, accessActions.story_status_manage)`: `throw new ForbiddenException(text.review_forbidden);`
- When `!edition`: `throw new NotFoundException(text.missing);`
- When `!edition.legacy_approved_at`: `throw new NotFoundException(text.missing);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/edition/EditionOutlineController.ts:14`.

### GET `/stories/{story_id}/editions/{edition_id}/preview/{section_id}`

Operation ID: `server_EditionOutlineController_preview`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerEditionOutlineControllerPreviewRequest {
  path: {
    story_id: string;
    edition_id: string;
    section_id: string;
  };
}

export interface ServerEditionOutlineControllerPreviewResponse {
  conversations: ConversationSnapshot;
  document: null;
  documents: Record<string, never>;
  graph: StorySectionGraph;
  playback_token: string;
  section_id: string;
  story_id: string;
  title: string;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/stories/00000000-0000-4000-8000-000000000001/editions/00000000-0000-4000-8000-000000000001/preview/00000000-0000-4000-8000-000000000001"
  },
  "response": {
    "status": 200,
    "body": {
      "conversations": {
        "characters": [],
        "conversations": []
      },
      "document": null,
      "documents": {},
      "graph": {
        "blocks": [],
        "links": []
      },
      "playback_token": "example",
      "section_id": "00000000-0000-4000-8000-000000000001",
      "story_id": "00000000-0000-4000-8000-000000000001",
      "title": "Arrival"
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
| `edition_id` | path | yes | `{"type":"string","format":"uuid"}` |
| `section_id` | path | yes | `{"type":"string","format":"uuid"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_EditionOutlineController_preview`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `conversation_record_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!section || !['section', 'container'].includes(section.kind)`: `throw new NotFoundException(text.missing_page);`
- When `!await this.users.can(user_id, accessActions.story_status_manage)`: `throw new ForbiddenException(text.review_forbidden);`
- When `!edition`: `throw new NotFoundException(text.missing);`
- When `!edition.legacy_approved_at`: `throw new NotFoundException(text.missing);`
- When `!id`: `throw new UnauthorizedException();`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/edition/EditionOutlineController.ts:23`.

