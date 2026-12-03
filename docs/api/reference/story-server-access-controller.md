# Access (story service)

HTTP contracts for external content clients. Choose the matching source
profile; source availability is separate from deployment. Read
[versioning](../versioning) and [errors](../errors) first.

## main source profile

Pinned source: `cf9250e2cc63ed4ca5acb858eaea0891ae34a182`.

### GET `/studio-api/stories/{story_id}/access`

Operation ID: `story-server_AccessController_read`.

Signed-in story-service session and story authorization.

**TypeScript request and response**

```ts
export interface StoryServerAccessControllerReadRequest {
  path: {
    story_id: string;
  };
}

export interface StoryServerAccessControllerReadResponse {
  revision: number;
  mode: "unrestricted" | "targeted";
  grants: {
    id: string;
    label: string;
    origin: string;
    [k: string]: unknown;
  }[];
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/studio-api/stories/00000000-0000-4000-8000-000000000001/access"
  },
  "response": {
    "status": 200,
    "body": {
      "revision": 1,
      "mode": "unrestricted",
      "grants": []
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
| `story_id` | path | yes | `{"type":"string"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `story-server_AccessController_read`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `context.origin && !this.config.origins.includes(context.origin)`: `fail("403", "forbidden")`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/story-server/src/reader/AccessController.ts:25`.

### PUT `/studio-api/stories/{story_id}/access`

Operation ID: `story-server_AccessController_edit`.

Signed-in story-service session and story authorization.

**TypeScript request and response**

```ts
export interface StoryServerAccessControllerEditRequest {
  path: {
    story_id: string;
  };
  body: {
    revision: number;
    change:
      | {
          operation: "mode";
          mode: "unrestricted" | "targeted";
          [k: string]: unknown;
        }
      | {
          operation: "create";
          label: string;
          origin?: string;
          [k: string]: unknown;
        }
      | {
          operation: "revoke";
          grant_id: string;
          [k: string]: unknown;
        };
    [k: string]: unknown;
  };
}

export interface StoryServerAccessControllerEditResponse {
  revision: number;
  mode: "unrestricted" | "targeted";
  grants: {
    id: string;
    label: string;
    origin: string;
    [k: string]: unknown;
  }[];
  /**
   * Only present when a new grant is created; shown once.
   */
  token?: string;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "PUT",
    "path": "/studio-api/stories/00000000-0000-4000-8000-000000000001/access",
    "body": {
      "revision": 1,
      "change": {
        "operation": "mode",
        "mode": "unrestricted"
      }
    }
  },
  "response": {
    "status": 200,
    "body": {
      "revision": 1,
      "mode": "unrestricted",
      "grants": []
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
| `story_id` | path | yes | `{"type":"string"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `story-server_AccessController_edit`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `conflict.status !== 409 || !conflict.current`: `throw error;`
- When `context.origin && !this.config.origins.includes(context.origin)`: `fail("403", "forbidden")`
- When `!value || typeof value !== 'object' || Array.isArray(value)`: `fail("422", "invalid_document")`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/story-server/src/reader/AccessController.ts:30`.

