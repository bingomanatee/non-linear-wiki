# Collection (story service)

HTTP contracts for external content clients. Choose the matching source
profile; source availability is separate from deployment. Read
[versioning](../versioning) and [errors](../errors) first.

## compatible source profile

Pinned source: `b0a23791ec265d1b8b6e9d72a355c27ad51ae656`.

### GET `/studio-api/public/collections/opalfern`

Operation ID: `story-server_CollectionController_opalfern`.

Eligible published edition; origin and story player policy. Reader session identity must match playback user_id.

**TypeScript request and response**

```ts
export interface StoryServerCollectionControllerOpalfernRequest {}

export interface StoryServerCollectionControllerOpalfernResponse {
  intro_story_id: string;
  stories: StoryServer_2595;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/studio-api/public/collections/opalfern"
  },
  "response": {
    "status": 200,
    "body": {
      "intro_story_id": "00000000-0000-4000-8000-000000000001",
      "stories": []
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

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `story-server_CollectionController_opalfern`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `context.origin && !this.config.origins.includes(context.origin)`: `fail("403", "forbidden")`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/story-server/src/reader/CollectionController.ts:14`.

## main source profile

Pinned source: `cf9250e2cc63ed4ca5acb858eaea0891ae34a182`.

### GET `/studio-api/public/collections/opalfern`

Operation ID: `story-server_CollectionController_opalfern`.

Eligible published edition; origin and story player policy. Reader session identity must match playback user_id.

**TypeScript request and response**

```ts
export interface StoryServerCollectionControllerOpalfernRequest {}

export interface StoryServerCollectionControllerOpalfernResponse {
  intro_story_id: string;
  stories: StoryServer_2934;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/studio-api/public/collections/opalfern"
  },
  "response": {
    "status": 200,
    "body": {
      "intro_story_id": "00000000-0000-4000-8000-000000000001",
      "stories": []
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

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `story-server_CollectionController_opalfern`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `context.origin && !this.config.origins.includes(context.origin)`: `fail("403", "forbidden")`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/story-server/src/reader/CollectionController.ts:16`.

