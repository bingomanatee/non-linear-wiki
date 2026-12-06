# Stories (story service)

<!-- compatibility-profile -->

> Compatibility reference: these retained controller contracts are not the dedicated native `/v5/` API. Use [native v5](/api/native-v5), [resource catalog](/api/native-resources) and [MCP](/api/mcp) for current authoring. A document schema version does not change an endpoint family.

<!-- /compatibility-profile -->

HTTP contracts for external content clients. Choose the matching source
profile; source availability is separate from deployment. Read
[versioning](../versioning) and [errors](../errors) first.

## compatible source profile

Pinned source: `b0a23791ec265d1b8b6e9d72a355c27ad51ae656`.

### GET `/studio-api/session`

Operation ID: `story-server_StoriesController_session`.

Signed-in story-service session and story authorization.

**TypeScript request and response**

```ts
export interface StoryServerStoriesControllerSessionRequest {}

export interface StoryServerStoriesControllerSessionResponse {
  user: StoryUser;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/studio-api/session"
  },
  "response": {
    "status": 200,
    "body": {
      "user": {
        "actions": [],
        "id": "00000000-0000-4000-8000-000000000001",
        "name": "Arrival"
      }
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

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `story-server_StoriesController_session`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `context.origin && !this.config.origins.includes(context.origin)`: `fail("403", "forbidden")`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/story-server/src/stories/StoriesController.ts:22`.

### GET `/studio-api/stories`

Operation ID: `story-server_StoriesController_list`.

Signed-in story-service session and story authorization.

**TypeScript request and response**

```ts
export interface StoryServerStoriesControllerListRequest {}

export interface StoryServerStoriesControllerListResponse {
  stories: StoryServer_790;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/studio-api/stories"
  },
  "response": {
    "status": 200,
    "body": {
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

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `story-server_StoriesController_list`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `context.origin && !this.config.origins.includes(context.origin)`: `fail("403", "forbidden")`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/story-server/src/stories/StoriesController.ts:26`.

### POST `/studio-api/stories`

Operation ID: `story-server_StoriesController_create`.

Signed-in story-service session and story authorization.

**TypeScript request and response**

```ts
export interface StoryServerStoriesControllerCreateRequest {
  body: {
    actor_id?: string;
    story_id?: string;
    title: string;
    description?: string;
    outline?: string;
    maturity_level?: number;
    create_only?: boolean;
    metadata_only?: boolean;
    [k: string]: unknown;
  };
}

export type StoryServerStoriesControllerCreateResponse =
  StoryServer_838 | StoryServer_839;
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/studio-api/stories",
    "body": {
      "title": "Arrival"
    }
  },
  "response": {
    "status": 201,
    "body": {
      "story_id": "00000000-0000-4000-8000-000000000001",
      "document": {
        "conversation_root_id": "98689be3-e8cf-5afc-a13a-4ad6c043cb0b",
        "conversation_collections": [
          {
            "id": "98689be3-e8cf-5afc-a13a-4ad6c043cb0b",
            "title": "Initial Conversation"
          }
        ],
        "conversations": [],
        "fact_categories": [],
        "facts": [
          {
            "can_be_unset": false,
            "default_value": 0,
            "description": "Jimmy Olson's liking for avatar",
            "id": "30f78377-8ff6-499a-b10c-b2288a72256f",
            "kind": "numeric",
            "maximum": 100,
            "minimum": -100,
            "name": "like_jimmy_olson_avatar",
            "show_in_summary": false,
            "source": "system",
            "system_key": "like:a91ad827-a17c-5990-b7d4-55d71b77edb4:$avatar",
            "title": "$like: Jimmy Olson → avatar"
          },
          {
            "can_be_unset": false,
            "default_value": 0,
            "description": "Jane Smith's liking for avatar",
            "id": "0277d28f-5502-4cec-a115-4deecc9cab9b",
            "kind": "numeric",
            "maximum": 100,
            "minimum": -100,
            "name": "like_jane_smith_avatar",
            "show_in_summary": false,
            "source": "system",
            "system_key": "like:1526d80b-1b25-5cac-9afa-90fb0021e885:$avatar",
            "title": "$like: Jane Smith → avatar"
          },
          {
            "can_be_unset": false,
            "default_value": 0,
            "description": "Officer Bob's liking for avatar",
            "id": "9230afa3-af41-46d0-a25b-501f72469f57",
            "kind": "numeric",
            "maximum": 100,
            "minimum": -100,
            "name": "like_officer_bob_avatar",
            "show_in_summary": false,
            "source": "system",
            "system_key": "like:aabedcd6-be30-559d-b157-60325d582b98:$avatar",
            "title": "$like: Officer Bob → avatar"
          },
          {
            "can_be_unset": false,
            "default_value": 0,
            "description": "Paul Harrison's liking for avatar",
            "id": "0ac9a7ea-fcb6-4102-9229-6052720befac",
            "kind": "numeric",
            "maximum": 100,
            "minimum": -100,
            "name": "like_paul_harrison_avatar",
            "show_in_summary": false,
            "source": "system",
            "system_key": "like:96154240-b810-5ed0-876e-88491b08ea74:$avatar",
            "title": "$like: Paul Harrison → avatar"
          }
        ],
        "people": [
          {
            "avatar": {
              "background": "#fc8050",
              "eyes": "oval",
              "glasses": "none",
              "hair": "womanShort",
              "hair_color": "#171717",
              "mouth": "smile",
              "nose": "short",
              "shirt": "polo",
              "shirt_color": "#e8ab8a",
              "skin": "#f5c1a5"
            },
            "biography": [
              {
                "id": "2f096d8d-8aeb-47c8-82a8-f255e27b2e53",
                "label": "Gender",
                "multiline": false,
                "value": ""
              },
              {
                "id": "e8199d7b-da2e-4c3f-b565-b0cb06b1921d",
                "label": "Background",
                "multiline": true,
                "value": ""
              },
              {
                "id": "62d988b4-b3e2-4e23-8659-bd12ccd5193c",
                "label": "Ethnicity",
                "multiline": false,
                "value": ""
              },
              {
                "id": "b3f7173c-5596-4265-ac71-115f6cc19a5f",
                "label": "Age",
                "multiline": false,
                "value": ""
              },
              {
                "id": "9e9906b0-c7f7-4266-a221-6b5a00fb2363",
                "label": "Appearance",
                "multiline": true,
                "value": ""
              }
            ],
            "description": "Photographer",
            "display_name": "Jimmy Olson",
            "id": "a91ad827-a17c-5990-b7d4-55d71b77edb4",
            "image_data": "",
            "image_source": "avatar",
            "mode": "standard",
            "name": "jimmy_olson",
            "regard": 0,
            "title": "Jimmy Olson",
            "code": "JO"
          },
          {
            "avatar": {
              "background": "#fc8050",
              "eyes": "oval",
              "glasses": "none",
              "hair": "womanShort",
              "hair_color": "#171717",
              "mouth": "smile",
              "nose": "short",
              "shirt": "polo",
              "shirt_color": "#e8ab8a",
              "skin": "#f5c1a5"
            },
            "biography": [
              {
                "id": "0801ea09-39cd-4c8b-adcf-937c06bc0437",
                "label": "Gender",
                "multiline": false,
                "value": ""
              },
              {
                "id": "2e6bec73-23d1-4835-9c96-9281a4704405",
                "label": "Background",
                "multiline": true,
                "value": ""
              },
              {
                "id": "78e4483a-5469-45b3-8dfc-7e989d0a7edf",
                "label": "Ethnicity",
                "multiline": false,
                "value": ""
              },
              {
                "id": "59d5646e-172e-4d87-9eab-83c276b98b65",
                "label": "Age",
                "multiline": false,
                "value": ""
              },
              {
                "id": "104775a9-7623-4840-9dcf-4355c311768f",
                "label": "Appearance",
                "multiline": true,
                "value": ""
              }
            ],
            "description": "Friend",
            "display_name": "Jane Smith",
            "id": "1526d80b-1b25-5cac-9afa-90fb0021e885",
            "image_data": "",
            "image_source": "avatar",
            "mode": "standard",
            "name": "jane_smith",
            "regard": 0,
            "title": "Jane Smith",
            "code": "JS"
          },
          {
            "avatar": {
              "background": "#fc8050",
              "eyes": "oval",
              "glasses": "none",
              "hair": "womanShort",
              "hair_color": "#171717",
              "mouth": "smile",
              "nose": "short",
              "shirt": "polo",
              "shirt_color": "#e8ab8a",
              "skin": "#f5c1a5"
            },
            "biography": [
              {
                "id": "ab30aa9a-0a71-4392-ae8c-0361504111d3",
                "label": "Gender",
                "multiline": false,
                "value": ""
              },
              {
                "id": "86c67834-7c88-4c1e-9bbf-3de2ec1e0052",
                "label": "Background",
                "multiline": true,
                "value": ""
              },
              {
                "id": "5911db8f-c67f-404c-bd69-e67008d2ff1e",
                "label": "Ethnicity",
                "multiline": false,
                "value": ""
              },
              {
                "id": "c0ed3f55-40f6-492f-952f-62eb3d5dc333",
                "label": "Age",
                "multiline": false,
                "value": ""
              },
              {
                "id": "5706f6ae-7249-46b9-8d15-ee7fe4eff362",
                "label": "Appearance",
                "multiline": true,
                "value": ""
              }
            ],
            "description": "Boss",
            "display_name": "Officer Bob",
            "id": "aabedcd6-be30-559d-b157-60325d582b98",
            "image_data": "",
            "image_source": "avatar",
            "mode": "standard",
            "name": "officer_bob",
            "regard": 0,
            "title": "Officer Bob",
            "code": "OB"
          },
          {
            "avatar": {
              "background": "#fc8050",
              "eyes": "oval",
              "glasses": "none",
              "hair": "womanShort",
              "hair_color": "#171717",
              "mouth": "smile",
              "nose": "short",
              "shirt": "polo",
              "shirt_color": "#e8ab8a",
              "skin": "#f5c1a5"
            },
            "biography": [
              {
                "id": "3c304cb1-7d3a-434b-9ac3-b0925d515518",
                "label": "Gender",
                "multiline": false,
                "value": ""
              },
              {
                "id": "1031d48c-9f44-415c-9bd7-f29a0db76cff",
                "label": "Background",
                "multiline": true,
                "value": ""
              },
              {
                "id": "a807fa64-44cc-4e59-8daa-b3eecb538774",
                "label": "Ethnicity",
                "multiline": false,
                "value": ""
              },
              {
                "id": "bee9b6c8-ee85-463c-ba05-2f8847f69130",
                "label": "Age",
                "multiline": false,
                "value": ""
              },
              {
                "id": "325a3878-b65e-484f-8d44-409deb95ab22",
                "label": "Appearance",
                "multiline": true,
                "value": ""
              }
            ],
            "description": "Evil person",
            "display_name": "Paul Harrison",
            "id": "96154240-b810-5ed0-876e-88491b08ea74",
            "image_data": "",
            "image_source": "avatar",
            "mode": "standard",
            "name": "paul_harrison",
            "regard": 0,
            "title": "Paul Harrison",
            "code": "PH"
          }
        ],
        "people_groups": [
          {
            "description": "Members of the American Bad Guy Association",
            "id": "cb6d7d04-3511-5541-be5c-aabadae67758",
            "name": "bad_guys",
            "person_ids": [
              "a91ad827-a17c-5990-b7d4-55d71b77edb4",
              "1526d80b-1b25-5cac-9afa-90fb0021e885",
              "aabedcd6-be30-559d-b157-60325d582b98",
              "96154240-b810-5ed0-876e-88491b08ea74"
            ],
            "title": "Bad Guys"
          }
        ],
        "state_flows": [
          {
            "id": "04053df5-1063-577d-a7d7-4dfaa25ff594",
            "items": [
              {
                "description": "",
                "id": "ffb6dda5-b8e0-5123-a314-88b5ca283f85",
                "kind": "stage",
                "title": "Start stage",
                "updates": []
              }
            ],
            "title": "Start"
          },
          {
            "id": "a175d79c-ce36-5afc-9689-36ee2515c707",
            "items": [
              {
                "description": "",
                "id": "331ecc5b-f9a8-5440-858b-01b2c1e0ae0f",
                "kind": "stage",
                "title": "Second stage",
                "updates": []
              },
              {
                "id": "8f1fb453-0347-523e-8309-859b30156eed",
                "kind": "stop"
              }
            ],
            "title": "Second state"
          }
        ],
        "state_initialized": true,
        "blocks": [
          {
            "content_id": "38a6c151-86d3-5402-b868-701f9f711d99",
            "flow_id": "6a3671d2-1b33-5f0c-ab73-8f024ef55fbd",
            "id": "a17c3671-ed82-5d1f-b685-47a39499a183",
            "position": 0
          }
        ],
        "boards": [
          {
            "id": "764d60c4-ca48-5947-8758-6d966f771a3b",
            "name": "main",
            "title": "Main"
          }
        ],
        "contents": [
          {
            "description": "The outcome establishes a new balance.",
            "id": "38a6c151-86d3-5402-b868-701f9f711d99",
            "kind": "completion",
            "name": "resolution",
            "title": "Resolution",
            "options": []
          }
        ],
        "flows": [
          {
            "board_id": "764d60c4-ca48-5947-8758-6d966f771a3b",
            "id": "6a3671d2-1b33-5f0c-ab73-8f024ef55fbd",
            "name": "main_flow",
            "title": "Main Flow",
            "position": 0
          }
        ],
        "places": [],
        "references": [],
        "revision": 1,
        "root_board_id": "764d60c4-ca48-5947-8758-6d966f771a3b",
        "schema_version": 2,
        "story_id": "00000000-0000-4000-8000-000000000001",
        "story_name": "a_taste_for_danger",
        "story_title": "A Taste for Danger"
      }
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

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `story-server_StoriesController_create`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!user.actions.includes('story_edit_own') && !user.actions.includes('story_edit_any')`: `fail("403", "forbidden")`
- When `input.actor_id && input.actor_id !== user.id`: `fail("403", "actor_changed")`
- When `await this.repositories.admin.get_edition(id)`: `fail("403", "forbidden")`
- When `typeof input.title !== 'string' || !input.title.trim()`: `fail("422", "title_required")`
- When `existing && existing.creator_id !== user.id`: `fail("403", "forbidden")`
- When `context.origin && !this.config.origins.includes(context.origin)`: `fail("403", "forbidden")`
- When `!value || typeof value !== 'object' || Array.isArray(value)`: `fail("422", "invalid_document")`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/story-server/src/stories/StoriesController.ts:30`.

### GET `/studio-api/stories/{id}`

Operation ID: `story-server_StoriesController_read`.

Signed-in story-service session and story authorization.

**TypeScript request and response**

```ts
export interface StoryServerStoriesControllerReadRequest {
  path: {
    id: string;
  };
  query: {
    delivery: string;
  };
}

export interface StoryServerStoriesControllerReadResponse {
  actor_id: string;
  document: StoryDocument;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/studio-api/stories/00000000-0000-4000-8000-000000000001",
    "query": {
      "delivery": "example"
    }
  },
  "response": {
    "status": 200,
    "body": {
      "actor_id": "00000000-0000-4000-8000-000000000001",
      "document": {
        "conversation_root_id": "98689be3-e8cf-5afc-a13a-4ad6c043cb0b",
        "conversation_collections": [
          {
            "id": "98689be3-e8cf-5afc-a13a-4ad6c043cb0b",
            "title": "Initial Conversation"
          }
        ],
        "conversations": [],
        "fact_categories": [],
        "facts": [
          {
            "can_be_unset": false,
            "default_value": 0,
            "description": "Jimmy Olson's liking for avatar",
            "id": "30f78377-8ff6-499a-b10c-b2288a72256f",
            "kind": "numeric",
            "maximum": 100,
            "minimum": -100,
            "name": "like_jimmy_olson_avatar",
            "show_in_summary": false,
            "source": "system",
            "system_key": "like:a91ad827-a17c-5990-b7d4-55d71b77edb4:$avatar",
            "title": "$like: Jimmy Olson → avatar"
          },
          {
            "can_be_unset": false,
            "default_value": 0,
            "description": "Jane Smith's liking for avatar",
            "id": "0277d28f-5502-4cec-a115-4deecc9cab9b",
            "kind": "numeric",
            "maximum": 100,
            "minimum": -100,
            "name": "like_jane_smith_avatar",
            "show_in_summary": false,
            "source": "system",
            "system_key": "like:1526d80b-1b25-5cac-9afa-90fb0021e885:$avatar",
            "title": "$like: Jane Smith → avatar"
          },
          {
            "can_be_unset": false,
            "default_value": 0,
            "description": "Officer Bob's liking for avatar",
            "id": "9230afa3-af41-46d0-a25b-501f72469f57",
            "kind": "numeric",
            "maximum": 100,
            "minimum": -100,
            "name": "like_officer_bob_avatar",
            "show_in_summary": false,
            "source": "system",
            "system_key": "like:aabedcd6-be30-559d-b157-60325d582b98:$avatar",
            "title": "$like: Officer Bob → avatar"
          },
          {
            "can_be_unset": false,
            "default_value": 0,
            "description": "Paul Harrison's liking for avatar",
            "id": "0ac9a7ea-fcb6-4102-9229-6052720befac",
            "kind": "numeric",
            "maximum": 100,
            "minimum": -100,
            "name": "like_paul_harrison_avatar",
            "show_in_summary": false,
            "source": "system",
            "system_key": "like:96154240-b810-5ed0-876e-88491b08ea74:$avatar",
            "title": "$like: Paul Harrison → avatar"
          }
        ],
        "people": [
          {
            "avatar": {
              "background": "#fc8050",
              "eyes": "oval",
              "glasses": "none",
              "hair": "womanShort",
              "hair_color": "#171717",
              "mouth": "smile",
              "nose": "short",
              "shirt": "polo",
              "shirt_color": "#e8ab8a",
              "skin": "#f5c1a5"
            },
            "biography": [
              {
                "id": "2f096d8d-8aeb-47c8-82a8-f255e27b2e53",
                "label": "Gender",
                "multiline": false,
                "value": ""
              },
              {
                "id": "e8199d7b-da2e-4c3f-b565-b0cb06b1921d",
                "label": "Background",
                "multiline": true,
                "value": ""
              },
              {
                "id": "62d988b4-b3e2-4e23-8659-bd12ccd5193c",
                "label": "Ethnicity",
                "multiline": false,
                "value": ""
              },
              {
                "id": "b3f7173c-5596-4265-ac71-115f6cc19a5f",
                "label": "Age",
                "multiline": false,
                "value": ""
              },
              {
                "id": "9e9906b0-c7f7-4266-a221-6b5a00fb2363",
                "label": "Appearance",
                "multiline": true,
                "value": ""
              }
            ],
            "description": "Photographer",
            "display_name": "Jimmy Olson",
            "id": "a91ad827-a17c-5990-b7d4-55d71b77edb4",
            "image_data": "",
            "image_source": "avatar",
            "mode": "standard",
            "name": "jimmy_olson",
            "regard": 0,
            "title": "Jimmy Olson",
            "code": "JO"
          },
          {
            "avatar": {
              "background": "#fc8050",
              "eyes": "oval",
              "glasses": "none",
              "hair": "womanShort",
              "hair_color": "#171717",
              "mouth": "smile",
              "nose": "short",
              "shirt": "polo",
              "shirt_color": "#e8ab8a",
              "skin": "#f5c1a5"
            },
            "biography": [
              {
                "id": "0801ea09-39cd-4c8b-adcf-937c06bc0437",
                "label": "Gender",
                "multiline": false,
                "value": ""
              },
              {
                "id": "2e6bec73-23d1-4835-9c96-9281a4704405",
                "label": "Background",
                "multiline": true,
                "value": ""
              },
              {
                "id": "78e4483a-5469-45b3-8dfc-7e989d0a7edf",
                "label": "Ethnicity",
                "multiline": false,
                "value": ""
              },
              {
                "id": "59d5646e-172e-4d87-9eab-83c276b98b65",
                "label": "Age",
                "multiline": false,
                "value": ""
              },
              {
                "id": "104775a9-7623-4840-9dcf-4355c311768f",
                "label": "Appearance",
                "multiline": true,
                "value": ""
              }
            ],
            "description": "Friend",
            "display_name": "Jane Smith",
            "id": "1526d80b-1b25-5cac-9afa-90fb0021e885",
            "image_data": "",
            "image_source": "avatar",
            "mode": "standard",
            "name": "jane_smith",
            "regard": 0,
            "title": "Jane Smith",
            "code": "JS"
          },
          {
            "avatar": {
              "background": "#fc8050",
              "eyes": "oval",
              "glasses": "none",
              "hair": "womanShort",
              "hair_color": "#171717",
              "mouth": "smile",
              "nose": "short",
              "shirt": "polo",
              "shirt_color": "#e8ab8a",
              "skin": "#f5c1a5"
            },
            "biography": [
              {
                "id": "ab30aa9a-0a71-4392-ae8c-0361504111d3",
                "label": "Gender",
                "multiline": false,
                "value": ""
              },
              {
                "id": "86c67834-7c88-4c1e-9bbf-3de2ec1e0052",
                "label": "Background",
                "multiline": true,
                "value": ""
              },
              {
                "id": "5911db8f-c67f-404c-bd69-e67008d2ff1e",
                "label": "Ethnicity",
                "multiline": false,
                "value": ""
              },
              {
                "id": "c0ed3f55-40f6-492f-952f-62eb3d5dc333",
                "label": "Age",
                "multiline": false,
                "value": ""
              },
              {
                "id": "5706f6ae-7249-46b9-8d15-ee7fe4eff362",
                "label": "Appearance",
                "multiline": true,
                "value": ""
              }
            ],
            "description": "Boss",
            "display_name": "Officer Bob",
            "id": "aabedcd6-be30-559d-b157-60325d582b98",
            "image_data": "",
            "image_source": "avatar",
            "mode": "standard",
            "name": "officer_bob",
            "regard": 0,
            "title": "Officer Bob",
            "code": "OB"
          },
          {
            "avatar": {
              "background": "#fc8050",
              "eyes": "oval",
              "glasses": "none",
              "hair": "womanShort",
              "hair_color": "#171717",
              "mouth": "smile",
              "nose": "short",
              "shirt": "polo",
              "shirt_color": "#e8ab8a",
              "skin": "#f5c1a5"
            },
            "biography": [
              {
                "id": "3c304cb1-7d3a-434b-9ac3-b0925d515518",
                "label": "Gender",
                "multiline": false,
                "value": ""
              },
              {
                "id": "1031d48c-9f44-415c-9bd7-f29a0db76cff",
                "label": "Background",
                "multiline": true,
                "value": ""
              },
              {
                "id": "a807fa64-44cc-4e59-8daa-b3eecb538774",
                "label": "Ethnicity",
                "multiline": false,
                "value": ""
              },
              {
                "id": "bee9b6c8-ee85-463c-ba05-2f8847f69130",
                "label": "Age",
                "multiline": false,
                "value": ""
              },
              {
                "id": "325a3878-b65e-484f-8d44-409deb95ab22",
                "label": "Appearance",
                "multiline": true,
                "value": ""
              }
            ],
            "description": "Evil person",
            "display_name": "Paul Harrison",
            "id": "96154240-b810-5ed0-876e-88491b08ea74",
            "image_data": "",
            "image_source": "avatar",
            "mode": "standard",
            "name": "paul_harrison",
            "regard": 0,
            "title": "Paul Harrison",
            "code": "PH"
          }
        ],
        "people_groups": [
          {
            "description": "Members of the American Bad Guy Association",
            "id": "cb6d7d04-3511-5541-be5c-aabadae67758",
            "name": "bad_guys",
            "person_ids": [
              "a91ad827-a17c-5990-b7d4-55d71b77edb4",
              "1526d80b-1b25-5cac-9afa-90fb0021e885",
              "aabedcd6-be30-559d-b157-60325d582b98",
              "96154240-b810-5ed0-876e-88491b08ea74"
            ],
            "title": "Bad Guys"
          }
        ],
        "state_flows": [
          {
            "id": "04053df5-1063-577d-a7d7-4dfaa25ff594",
            "items": [
              {
                "description": "",
                "id": "ffb6dda5-b8e0-5123-a314-88b5ca283f85",
                "kind": "stage",
                "title": "Start stage",
                "updates": []
              }
            ],
            "title": "Start"
          },
          {
            "id": "a175d79c-ce36-5afc-9689-36ee2515c707",
            "items": [
              {
                "description": "",
                "id": "331ecc5b-f9a8-5440-858b-01b2c1e0ae0f",
                "kind": "stage",
                "title": "Second stage",
                "updates": []
              },
              {
                "id": "8f1fb453-0347-523e-8309-859b30156eed",
                "kind": "stop"
              }
            ],
            "title": "Second state"
          }
        ],
        "state_initialized": true,
        "blocks": [
          {
            "content_id": "38a6c151-86d3-5402-b868-701f9f711d99",
            "flow_id": "6a3671d2-1b33-5f0c-ab73-8f024ef55fbd",
            "id": "a17c3671-ed82-5d1f-b685-47a39499a183",
            "position": 0
          }
        ],
        "boards": [
          {
            "id": "764d60c4-ca48-5947-8758-6d966f771a3b",
            "name": "main",
            "title": "Main"
          }
        ],
        "contents": [
          {
            "description": "The outcome establishes a new balance.",
            "id": "38a6c151-86d3-5402-b868-701f9f711d99",
            "kind": "completion",
            "name": "resolution",
            "title": "Resolution",
            "options": []
          }
        ],
        "flows": [
          {
            "board_id": "764d60c4-ca48-5947-8758-6d966f771a3b",
            "id": "6a3671d2-1b33-5f0c-ab73-8f024ef55fbd",
            "name": "main_flow",
            "title": "Main Flow",
            "position": 0
          }
        ],
        "places": [],
        "references": [],
        "revision": 1,
        "root_board_id": "764d60c4-ca48-5947-8758-6d966f771a3b",
        "schema_version": 2,
        "story_id": "00000000-0000-4000-8000-000000000001",
        "story_name": "a_taste_for_danger",
        "story_title": "A Taste for Danger"
      }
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
| `id` | path | yes | `{"type":"string"}` |
| `delivery` | query | yes | `{"type":"string"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `story-server_StoriesController_read`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!document`: `fail("404", "content_missing")`
- When `context.origin && !this.config.origins.includes(context.origin)`: `fail("403", "forbidden")`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/story-server/src/stories/StoriesController.ts:34`.

### POST `/studio-api/stories/{id}/initialize`

Operation ID: `story-server_StoriesController_initialize`.

Signed-in story-service session and story authorization.

**TypeScript request and response**

```ts
export interface StoryServerStoriesControllerInitializeRequest {
  path: {
    id: string;
  };
  query: {
    delivery: string;
  };
}

export type StoryServerStoriesControllerInitializeResponse =
  StoryServer_1125 | StoryServer_1126;
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/studio-api/stories/00000000-0000-4000-8000-000000000001/initialize",
    "query": {
      "delivery": "example"
    }
  },
  "response": {
    "status": 200,
    "body": {
      "document": {
        "conversation_root_id": "98689be3-e8cf-5afc-a13a-4ad6c043cb0b",
        "conversation_collections": [
          {
            "id": "98689be3-e8cf-5afc-a13a-4ad6c043cb0b",
            "title": "Initial Conversation"
          }
        ],
        "conversations": [],
        "fact_categories": [],
        "facts": [
          {
            "can_be_unset": false,
            "default_value": 0,
            "description": "Jimmy Olson's liking for avatar",
            "id": "30f78377-8ff6-499a-b10c-b2288a72256f",
            "kind": "numeric",
            "maximum": 100,
            "minimum": -100,
            "name": "like_jimmy_olson_avatar",
            "show_in_summary": false,
            "source": "system",
            "system_key": "like:a91ad827-a17c-5990-b7d4-55d71b77edb4:$avatar",
            "title": "$like: Jimmy Olson → avatar"
          },
          {
            "can_be_unset": false,
            "default_value": 0,
            "description": "Jane Smith's liking for avatar",
            "id": "0277d28f-5502-4cec-a115-4deecc9cab9b",
            "kind": "numeric",
            "maximum": 100,
            "minimum": -100,
            "name": "like_jane_smith_avatar",
            "show_in_summary": false,
            "source": "system",
            "system_key": "like:1526d80b-1b25-5cac-9afa-90fb0021e885:$avatar",
            "title": "$like: Jane Smith → avatar"
          },
          {
            "can_be_unset": false,
            "default_value": 0,
            "description": "Officer Bob's liking for avatar",
            "id": "9230afa3-af41-46d0-a25b-501f72469f57",
            "kind": "numeric",
            "maximum": 100,
            "minimum": -100,
            "name": "like_officer_bob_avatar",
            "show_in_summary": false,
            "source": "system",
            "system_key": "like:aabedcd6-be30-559d-b157-60325d582b98:$avatar",
            "title": "$like: Officer Bob → avatar"
          },
          {
            "can_be_unset": false,
            "default_value": 0,
            "description": "Paul Harrison's liking for avatar",
            "id": "0ac9a7ea-fcb6-4102-9229-6052720befac",
            "kind": "numeric",
            "maximum": 100,
            "minimum": -100,
            "name": "like_paul_harrison_avatar",
            "show_in_summary": false,
            "source": "system",
            "system_key": "like:96154240-b810-5ed0-876e-88491b08ea74:$avatar",
            "title": "$like: Paul Harrison → avatar"
          }
        ],
        "people": [
          {
            "avatar": {
              "background": "#fc8050",
              "eyes": "oval",
              "glasses": "none",
              "hair": "womanShort",
              "hair_color": "#171717",
              "mouth": "smile",
              "nose": "short",
              "shirt": "polo",
              "shirt_color": "#e8ab8a",
              "skin": "#f5c1a5"
            },
            "biography": [
              {
                "id": "2f096d8d-8aeb-47c8-82a8-f255e27b2e53",
                "label": "Gender",
                "multiline": false,
                "value": ""
              },
              {
                "id": "e8199d7b-da2e-4c3f-b565-b0cb06b1921d",
                "label": "Background",
                "multiline": true,
                "value": ""
              },
              {
                "id": "62d988b4-b3e2-4e23-8659-bd12ccd5193c",
                "label": "Ethnicity",
                "multiline": false,
                "value": ""
              },
              {
                "id": "b3f7173c-5596-4265-ac71-115f6cc19a5f",
                "label": "Age",
                "multiline": false,
                "value": ""
              },
              {
                "id": "9e9906b0-c7f7-4266-a221-6b5a00fb2363",
                "label": "Appearance",
                "multiline": true,
                "value": ""
              }
            ],
            "description": "Photographer",
            "display_name": "Jimmy Olson",
            "id": "a91ad827-a17c-5990-b7d4-55d71b77edb4",
            "image_data": "",
            "image_source": "avatar",
            "mode": "standard",
            "name": "jimmy_olson",
            "regard": 0,
            "title": "Jimmy Olson",
            "code": "JO"
          },
          {
            "avatar": {
              "background": "#fc8050",
              "eyes": "oval",
              "glasses": "none",
              "hair": "womanShort",
              "hair_color": "#171717",
              "mouth": "smile",
              "nose": "short",
              "shirt": "polo",
              "shirt_color": "#e8ab8a",
              "skin": "#f5c1a5"
            },
            "biography": [
              {
                "id": "0801ea09-39cd-4c8b-adcf-937c06bc0437",
                "label": "Gender",
                "multiline": false,
                "value": ""
              },
              {
                "id": "2e6bec73-23d1-4835-9c96-9281a4704405",
                "label": "Background",
                "multiline": true,
                "value": ""
              },
              {
                "id": "78e4483a-5469-45b3-8dfc-7e989d0a7edf",
                "label": "Ethnicity",
                "multiline": false,
                "value": ""
              },
              {
                "id": "59d5646e-172e-4d87-9eab-83c276b98b65",
                "label": "Age",
                "multiline": false,
                "value": ""
              },
              {
                "id": "104775a9-7623-4840-9dcf-4355c311768f",
                "label": "Appearance",
                "multiline": true,
                "value": ""
              }
            ],
            "description": "Friend",
            "display_name": "Jane Smith",
            "id": "1526d80b-1b25-5cac-9afa-90fb0021e885",
            "image_data": "",
            "image_source": "avatar",
            "mode": "standard",
            "name": "jane_smith",
            "regard": 0,
            "title": "Jane Smith",
            "code": "JS"
          },
          {
            "avatar": {
              "background": "#fc8050",
              "eyes": "oval",
              "glasses": "none",
              "hair": "womanShort",
              "hair_color": "#171717",
              "mouth": "smile",
              "nose": "short",
              "shirt": "polo",
              "shirt_color": "#e8ab8a",
              "skin": "#f5c1a5"
            },
            "biography": [
              {
                "id": "ab30aa9a-0a71-4392-ae8c-0361504111d3",
                "label": "Gender",
                "multiline": false,
                "value": ""
              },
              {
                "id": "86c67834-7c88-4c1e-9bbf-3de2ec1e0052",
                "label": "Background",
                "multiline": true,
                "value": ""
              },
              {
                "id": "5911db8f-c67f-404c-bd69-e67008d2ff1e",
                "label": "Ethnicity",
                "multiline": false,
                "value": ""
              },
              {
                "id": "c0ed3f55-40f6-492f-952f-62eb3d5dc333",
                "label": "Age",
                "multiline": false,
                "value": ""
              },
              {
                "id": "5706f6ae-7249-46b9-8d15-ee7fe4eff362",
                "label": "Appearance",
                "multiline": true,
                "value": ""
              }
            ],
            "description": "Boss",
            "display_name": "Officer Bob",
            "id": "aabedcd6-be30-559d-b157-60325d582b98",
            "image_data": "",
            "image_source": "avatar",
            "mode": "standard",
            "name": "officer_bob",
            "regard": 0,
            "title": "Officer Bob",
            "code": "OB"
          },
          {
            "avatar": {
              "background": "#fc8050",
              "eyes": "oval",
              "glasses": "none",
              "hair": "womanShort",
              "hair_color": "#171717",
              "mouth": "smile",
              "nose": "short",
              "shirt": "polo",
              "shirt_color": "#e8ab8a",
              "skin": "#f5c1a5"
            },
            "biography": [
              {
                "id": "3c304cb1-7d3a-434b-9ac3-b0925d515518",
                "label": "Gender",
                "multiline": false,
                "value": ""
              },
              {
                "id": "1031d48c-9f44-415c-9bd7-f29a0db76cff",
                "label": "Background",
                "multiline": true,
                "value": ""
              },
              {
                "id": "a807fa64-44cc-4e59-8daa-b3eecb538774",
                "label": "Ethnicity",
                "multiline": false,
                "value": ""
              },
              {
                "id": "bee9b6c8-ee85-463c-ba05-2f8847f69130",
                "label": "Age",
                "multiline": false,
                "value": ""
              },
              {
                "id": "325a3878-b65e-484f-8d44-409deb95ab22",
                "label": "Appearance",
                "multiline": true,
                "value": ""
              }
            ],
            "description": "Evil person",
            "display_name": "Paul Harrison",
            "id": "96154240-b810-5ed0-876e-88491b08ea74",
            "image_data": "",
            "image_source": "avatar",
            "mode": "standard",
            "name": "paul_harrison",
            "regard": 0,
            "title": "Paul Harrison",
            "code": "PH"
          }
        ],
        "people_groups": [
          {
            "description": "Members of the American Bad Guy Association",
            "id": "cb6d7d04-3511-5541-be5c-aabadae67758",
            "name": "bad_guys",
            "person_ids": [
              "a91ad827-a17c-5990-b7d4-55d71b77edb4",
              "1526d80b-1b25-5cac-9afa-90fb0021e885",
              "aabedcd6-be30-559d-b157-60325d582b98",
              "96154240-b810-5ed0-876e-88491b08ea74"
            ],
            "title": "Bad Guys"
          }
        ],
        "state_flows": [
          {
            "id": "04053df5-1063-577d-a7d7-4dfaa25ff594",
            "items": [
              {
                "description": "",
                "id": "ffb6dda5-b8e0-5123-a314-88b5ca283f85",
                "kind": "stage",
                "title": "Start stage",
                "updates": []
              }
            ],
            "title": "Start"
          },
          {
            "id": "a175d79c-ce36-5afc-9689-36ee2515c707",
            "items": [
              {
                "description": "",
                "id": "331ecc5b-f9a8-5440-858b-01b2c1e0ae0f",
                "kind": "stage",
                "title": "Second stage",
                "updates": []
              },
              {
                "id": "8f1fb453-0347-523e-8309-859b30156eed",
                "kind": "stop"
              }
            ],
            "title": "Second state"
          }
        ],
        "state_initialized": true,
        "blocks": [
          {
            "content_id": "38a6c151-86d3-5402-b868-701f9f711d99",
            "flow_id": "6a3671d2-1b33-5f0c-ab73-8f024ef55fbd",
            "id": "a17c3671-ed82-5d1f-b685-47a39499a183",
            "position": 0
          }
        ],
        "boards": [
          {
            "id": "764d60c4-ca48-5947-8758-6d966f771a3b",
            "name": "main",
            "title": "Main"
          }
        ],
        "contents": [
          {
            "description": "The outcome establishes a new balance.",
            "id": "38a6c151-86d3-5402-b868-701f9f711d99",
            "kind": "completion",
            "name": "resolution",
            "title": "Resolution",
            "options": []
          }
        ],
        "flows": [
          {
            "board_id": "764d60c4-ca48-5947-8758-6d966f771a3b",
            "id": "6a3671d2-1b33-5f0c-ab73-8f024ef55fbd",
            "name": "main_flow",
            "title": "Main Flow",
            "position": 0
          }
        ],
        "places": [],
        "references": [],
        "revision": 1,
        "root_board_id": "764d60c4-ca48-5947-8758-6d966f771a3b",
        "schema_version": 2,
        "story_id": "00000000-0000-4000-8000-000000000001",
        "story_name": "a_taste_for_danger",
        "story_title": "A Taste for Danger"
      }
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
| `id` | path | yes | `{"type":"string"}` |
| `delivery` | query | yes | `{"type":"string"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `story-server_StoriesController_initialize`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `context.origin && !this.config.origins.includes(context.origin)`: `fail("403", "forbidden")`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/story-server/src/stories/StoriesController.ts:39`.

### PUT `/studio-api/stories/{id}`

Operation ID: `story-server_StoriesController_save`.

Signed-in story-service session and story authorization.

**TypeScript request and response**

```ts
export interface StoryServerStoriesControllerSaveRequest {
  path: {
    id: string;
  };
  body: {
    actor_id?: string;
    base_revision: number;
    document: StoryDocument;
    idempotency_key?: string;
    [k: string]: unknown;
  };
}

export interface StoryServerStoriesControllerSaveResponse {
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  document: {
    [k: string]: unknown;
  };
  revision: number;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "PUT",
    "path": "/studio-api/stories/00000000-0000-4000-8000-000000000001",
    "body": {
      "base_revision": 1,
      "document": {
        "conversation_root_id": "98689be3-e8cf-5afc-a13a-4ad6c043cb0b",
        "conversation_collections": [
          {
            "id": "98689be3-e8cf-5afc-a13a-4ad6c043cb0b",
            "title": "Initial Conversation"
          }
        ],
        "conversations": [],
        "fact_categories": [],
        "facts": [
          {
            "can_be_unset": false,
            "default_value": 0,
            "description": "Jimmy Olson's liking for avatar",
            "id": "30f78377-8ff6-499a-b10c-b2288a72256f",
            "kind": "numeric",
            "maximum": 100,
            "minimum": -100,
            "name": "like_jimmy_olson_avatar",
            "show_in_summary": false,
            "source": "system",
            "system_key": "like:a91ad827-a17c-5990-b7d4-55d71b77edb4:$avatar",
            "title": "$like: Jimmy Olson → avatar"
          },
          {
            "can_be_unset": false,
            "default_value": 0,
            "description": "Jane Smith's liking for avatar",
            "id": "0277d28f-5502-4cec-a115-4deecc9cab9b",
            "kind": "numeric",
            "maximum": 100,
            "minimum": -100,
            "name": "like_jane_smith_avatar",
            "show_in_summary": false,
            "source": "system",
            "system_key": "like:1526d80b-1b25-5cac-9afa-90fb0021e885:$avatar",
            "title": "$like: Jane Smith → avatar"
          },
          {
            "can_be_unset": false,
            "default_value": 0,
            "description": "Officer Bob's liking for avatar",
            "id": "9230afa3-af41-46d0-a25b-501f72469f57",
            "kind": "numeric",
            "maximum": 100,
            "minimum": -100,
            "name": "like_officer_bob_avatar",
            "show_in_summary": false,
            "source": "system",
            "system_key": "like:aabedcd6-be30-559d-b157-60325d582b98:$avatar",
            "title": "$like: Officer Bob → avatar"
          },
          {
            "can_be_unset": false,
            "default_value": 0,
            "description": "Paul Harrison's liking for avatar",
            "id": "0ac9a7ea-fcb6-4102-9229-6052720befac",
            "kind": "numeric",
            "maximum": 100,
            "minimum": -100,
            "name": "like_paul_harrison_avatar",
            "show_in_summary": false,
            "source": "system",
            "system_key": "like:96154240-b810-5ed0-876e-88491b08ea74:$avatar",
            "title": "$like: Paul Harrison → avatar"
          }
        ],
        "people": [
          {
            "avatar": {
              "background": "#fc8050",
              "eyes": "oval",
              "glasses": "none",
              "hair": "womanShort",
              "hair_color": "#171717",
              "mouth": "smile",
              "nose": "short",
              "shirt": "polo",
              "shirt_color": "#e8ab8a",
              "skin": "#f5c1a5"
            },
            "biography": [
              {
                "id": "2f096d8d-8aeb-47c8-82a8-f255e27b2e53",
                "label": "Gender",
                "multiline": false,
                "value": ""
              },
              {
                "id": "e8199d7b-da2e-4c3f-b565-b0cb06b1921d",
                "label": "Background",
                "multiline": true,
                "value": ""
              },
              {
                "id": "62d988b4-b3e2-4e23-8659-bd12ccd5193c",
                "label": "Ethnicity",
                "multiline": false,
                "value": ""
              },
              {
                "id": "b3f7173c-5596-4265-ac71-115f6cc19a5f",
                "label": "Age",
                "multiline": false,
                "value": ""
              },
              {
                "id": "9e9906b0-c7f7-4266-a221-6b5a00fb2363",
                "label": "Appearance",
                "multiline": true,
                "value": ""
              }
            ],
            "description": "Photographer",
            "display_name": "Jimmy Olson",
            "id": "a91ad827-a17c-5990-b7d4-55d71b77edb4",
            "image_data": "",
            "image_source": "avatar",
            "mode": "standard",
            "name": "jimmy_olson",
            "regard": 0,
            "title": "Jimmy Olson",
            "code": "JO"
          },
          {
            "avatar": {
              "background": "#fc8050",
              "eyes": "oval",
              "glasses": "none",
              "hair": "womanShort",
              "hair_color": "#171717",
              "mouth": "smile",
              "nose": "short",
              "shirt": "polo",
              "shirt_color": "#e8ab8a",
              "skin": "#f5c1a5"
            },
            "biography": [
              {
                "id": "0801ea09-39cd-4c8b-adcf-937c06bc0437",
                "label": "Gender",
                "multiline": false,
                "value": ""
              },
              {
                "id": "2e6bec73-23d1-4835-9c96-9281a4704405",
                "label": "Background",
                "multiline": true,
                "value": ""
              },
              {
                "id": "78e4483a-5469-45b3-8dfc-7e989d0a7edf",
                "label": "Ethnicity",
                "multiline": false,
                "value": ""
              },
              {
                "id": "59d5646e-172e-4d87-9eab-83c276b98b65",
                "label": "Age",
                "multiline": false,
                "value": ""
              },
              {
                "id": "104775a9-7623-4840-9dcf-4355c311768f",
                "label": "Appearance",
                "multiline": true,
                "value": ""
              }
            ],
            "description": "Friend",
            "display_name": "Jane Smith",
            "id": "1526d80b-1b25-5cac-9afa-90fb0021e885",
            "image_data": "",
            "image_source": "avatar",
            "mode": "standard",
            "name": "jane_smith",
            "regard": 0,
            "title": "Jane Smith",
            "code": "JS"
          },
          {
            "avatar": {
              "background": "#fc8050",
              "eyes": "oval",
              "glasses": "none",
              "hair": "womanShort",
              "hair_color": "#171717",
              "mouth": "smile",
              "nose": "short",
              "shirt": "polo",
              "shirt_color": "#e8ab8a",
              "skin": "#f5c1a5"
            },
            "biography": [
              {
                "id": "ab30aa9a-0a71-4392-ae8c-0361504111d3",
                "label": "Gender",
                "multiline": false,
                "value": ""
              },
              {
                "id": "86c67834-7c88-4c1e-9bbf-3de2ec1e0052",
                "label": "Background",
                "multiline": true,
                "value": ""
              },
              {
                "id": "5911db8f-c67f-404c-bd69-e67008d2ff1e",
                "label": "Ethnicity",
                "multiline": false,
                "value": ""
              },
              {
                "id": "c0ed3f55-40f6-492f-952f-62eb3d5dc333",
                "label": "Age",
                "multiline": false,
                "value": ""
              },
              {
                "id": "5706f6ae-7249-46b9-8d15-ee7fe4eff362",
                "label": "Appearance",
                "multiline": true,
                "value": ""
              }
            ],
            "description": "Boss",
            "display_name": "Officer Bob",
            "id": "aabedcd6-be30-559d-b157-60325d582b98",
            "image_data": "",
            "image_source": "avatar",
            "mode": "standard",
            "name": "officer_bob",
            "regard": 0,
            "title": "Officer Bob",
            "code": "OB"
          },
          {
            "avatar": {
              "background": "#fc8050",
              "eyes": "oval",
              "glasses": "none",
              "hair": "womanShort",
              "hair_color": "#171717",
              "mouth": "smile",
              "nose": "short",
              "shirt": "polo",
              "shirt_color": "#e8ab8a",
              "skin": "#f5c1a5"
            },
            "biography": [
              {
                "id": "3c304cb1-7d3a-434b-9ac3-b0925d515518",
                "label": "Gender",
                "multiline": false,
                "value": ""
              },
              {
                "id": "1031d48c-9f44-415c-9bd7-f29a0db76cff",
                "label": "Background",
                "multiline": true,
                "value": ""
              },
              {
                "id": "a807fa64-44cc-4e59-8daa-b3eecb538774",
                "label": "Ethnicity",
                "multiline": false,
                "value": ""
              },
              {
                "id": "bee9b6c8-ee85-463c-ba05-2f8847f69130",
                "label": "Age",
                "multiline": false,
                "value": ""
              },
              {
                "id": "325a3878-b65e-484f-8d44-409deb95ab22",
                "label": "Appearance",
                "multiline": true,
                "value": ""
              }
            ],
            "description": "Evil person",
            "display_name": "Paul Harrison",
            "id": "96154240-b810-5ed0-876e-88491b08ea74",
            "image_data": "",
            "image_source": "avatar",
            "mode": "standard",
            "name": "paul_harrison",
            "regard": 0,
            "title": "Paul Harrison",
            "code": "PH"
          }
        ],
        "people_groups": [
          {
            "description": "Members of the American Bad Guy Association",
            "id": "cb6d7d04-3511-5541-be5c-aabadae67758",
            "name": "bad_guys",
            "person_ids": [
              "a91ad827-a17c-5990-b7d4-55d71b77edb4",
              "1526d80b-1b25-5cac-9afa-90fb0021e885",
              "aabedcd6-be30-559d-b157-60325d582b98",
              "96154240-b810-5ed0-876e-88491b08ea74"
            ],
            "title": "Bad Guys"
          }
        ],
        "state_flows": [
          {
            "id": "04053df5-1063-577d-a7d7-4dfaa25ff594",
            "items": [
              {
                "description": "",
                "id": "ffb6dda5-b8e0-5123-a314-88b5ca283f85",
                "kind": "stage",
                "title": "Start stage",
                "updates": []
              }
            ],
            "title": "Start"
          },
          {
            "id": "a175d79c-ce36-5afc-9689-36ee2515c707",
            "items": [
              {
                "description": "",
                "id": "331ecc5b-f9a8-5440-858b-01b2c1e0ae0f",
                "kind": "stage",
                "title": "Second stage",
                "updates": []
              },
              {
                "id": "8f1fb453-0347-523e-8309-859b30156eed",
                "kind": "stop"
              }
            ],
            "title": "Second state"
          }
        ],
        "state_initialized": true,
        "blocks": [
          {
            "content_id": "38a6c151-86d3-5402-b868-701f9f711d99",
            "flow_id": "6a3671d2-1b33-5f0c-ab73-8f024ef55fbd",
            "id": "a17c3671-ed82-5d1f-b685-47a39499a183",
            "position": 0
          }
        ],
        "boards": [
          {
            "id": "764d60c4-ca48-5947-8758-6d966f771a3b",
            "name": "main",
            "title": "Main"
          }
        ],
        "contents": [
          {
            "description": "The outcome establishes a new balance.",
            "id": "38a6c151-86d3-5402-b868-701f9f711d99",
            "kind": "completion",
            "name": "resolution",
            "title": "Resolution",
            "options": []
          }
        ],
        "flows": [
          {
            "board_id": "764d60c4-ca48-5947-8758-6d966f771a3b",
            "id": "6a3671d2-1b33-5f0c-ab73-8f024ef55fbd",
            "name": "main_flow",
            "title": "Main Flow",
            "position": 0
          }
        ],
        "places": [],
        "references": [],
        "revision": 1,
        "root_board_id": "764d60c4-ca48-5947-8758-6d966f771a3b",
        "schema_version": 2,
        "story_id": "00000000-0000-4000-8000-000000000001",
        "story_name": "a_taste_for_danger",
        "story_title": "A Taste for Danger"
      }
    }
  },
  "response": {
    "status": 200,
    "body": {
      "revision": 2,
      "document": {
        "conversation_root_id": "98689be3-e8cf-5afc-a13a-4ad6c043cb0b",
        "conversation_collections": [
          {
            "id": "98689be3-e8cf-5afc-a13a-4ad6c043cb0b",
            "title": "Initial Conversation"
          }
        ],
        "conversations": [],
        "fact_categories": [],
        "facts": [
          {
            "can_be_unset": false,
            "default_value": 0,
            "description": "Jimmy Olson's liking for avatar",
            "id": "30f78377-8ff6-499a-b10c-b2288a72256f",
            "kind": "numeric",
            "maximum": 100,
            "minimum": -100,
            "name": "like_jimmy_olson_avatar",
            "show_in_summary": false,
            "source": "system",
            "system_key": "like:a91ad827-a17c-5990-b7d4-55d71b77edb4:$avatar",
            "title": "$like: Jimmy Olson → avatar"
          },
          {
            "can_be_unset": false,
            "default_value": 0,
            "description": "Jane Smith's liking for avatar",
            "id": "0277d28f-5502-4cec-a115-4deecc9cab9b",
            "kind": "numeric",
            "maximum": 100,
            "minimum": -100,
            "name": "like_jane_smith_avatar",
            "show_in_summary": false,
            "source": "system",
            "system_key": "like:1526d80b-1b25-5cac-9afa-90fb0021e885:$avatar",
            "title": "$like: Jane Smith → avatar"
          },
          {
            "can_be_unset": false,
            "default_value": 0,
            "description": "Officer Bob's liking for avatar",
            "id": "9230afa3-af41-46d0-a25b-501f72469f57",
            "kind": "numeric",
            "maximum": 100,
            "minimum": -100,
            "name": "like_officer_bob_avatar",
            "show_in_summary": false,
            "source": "system",
            "system_key": "like:aabedcd6-be30-559d-b157-60325d582b98:$avatar",
            "title": "$like: Officer Bob → avatar"
          },
          {
            "can_be_unset": false,
            "default_value": 0,
            "description": "Paul Harrison's liking for avatar",
            "id": "0ac9a7ea-fcb6-4102-9229-6052720befac",
            "kind": "numeric",
            "maximum": 100,
            "minimum": -100,
            "name": "like_paul_harrison_avatar",
            "show_in_summary": false,
            "source": "system",
            "system_key": "like:96154240-b810-5ed0-876e-88491b08ea74:$avatar",
            "title": "$like: Paul Harrison → avatar"
          }
        ],
        "people": [
          {
            "avatar": {
              "background": "#fc8050",
              "eyes": "oval",
              "glasses": "none",
              "hair": "womanShort",
              "hair_color": "#171717",
              "mouth": "smile",
              "nose": "short",
              "shirt": "polo",
              "shirt_color": "#e8ab8a",
              "skin": "#f5c1a5"
            },
            "biography": [
              {
                "id": "2f096d8d-8aeb-47c8-82a8-f255e27b2e53",
                "label": "Gender",
                "multiline": false,
                "value": ""
              },
              {
                "id": "e8199d7b-da2e-4c3f-b565-b0cb06b1921d",
                "label": "Background",
                "multiline": true,
                "value": ""
              },
              {
                "id": "62d988b4-b3e2-4e23-8659-bd12ccd5193c",
                "label": "Ethnicity",
                "multiline": false,
                "value": ""
              },
              {
                "id": "b3f7173c-5596-4265-ac71-115f6cc19a5f",
                "label": "Age",
                "multiline": false,
                "value": ""
              },
              {
                "id": "9e9906b0-c7f7-4266-a221-6b5a00fb2363",
                "label": "Appearance",
                "multiline": true,
                "value": ""
              }
            ],
            "description": "Photographer",
            "display_name": "Jimmy Olson",
            "id": "a91ad827-a17c-5990-b7d4-55d71b77edb4",
            "image_data": "",
            "image_source": "avatar",
            "mode": "standard",
            "name": "jimmy_olson",
            "regard": 0,
            "title": "Jimmy Olson",
            "code": "JO"
          },
          {
            "avatar": {
              "background": "#fc8050",
              "eyes": "oval",
              "glasses": "none",
              "hair": "womanShort",
              "hair_color": "#171717",
              "mouth": "smile",
              "nose": "short",
              "shirt": "polo",
              "shirt_color": "#e8ab8a",
              "skin": "#f5c1a5"
            },
            "biography": [
              {
                "id": "0801ea09-39cd-4c8b-adcf-937c06bc0437",
                "label": "Gender",
                "multiline": false,
                "value": ""
              },
              {
                "id": "2e6bec73-23d1-4835-9c96-9281a4704405",
                "label": "Background",
                "multiline": true,
                "value": ""
              },
              {
                "id": "78e4483a-5469-45b3-8dfc-7e989d0a7edf",
                "label": "Ethnicity",
                "multiline": false,
                "value": ""
              },
              {
                "id": "59d5646e-172e-4d87-9eab-83c276b98b65",
                "label": "Age",
                "multiline": false,
                "value": ""
              },
              {
                "id": "104775a9-7623-4840-9dcf-4355c311768f",
                "label": "Appearance",
                "multiline": true,
                "value": ""
              }
            ],
            "description": "Friend",
            "display_name": "Jane Smith",
            "id": "1526d80b-1b25-5cac-9afa-90fb0021e885",
            "image_data": "",
            "image_source": "avatar",
            "mode": "standard",
            "name": "jane_smith",
            "regard": 0,
            "title": "Jane Smith",
            "code": "JS"
          },
          {
            "avatar": {
              "background": "#fc8050",
              "eyes": "oval",
              "glasses": "none",
              "hair": "womanShort",
              "hair_color": "#171717",
              "mouth": "smile",
              "nose": "short",
              "shirt": "polo",
              "shirt_color": "#e8ab8a",
              "skin": "#f5c1a5"
            },
            "biography": [
              {
                "id": "ab30aa9a-0a71-4392-ae8c-0361504111d3",
                "label": "Gender",
                "multiline": false,
                "value": ""
              },
              {
                "id": "86c67834-7c88-4c1e-9bbf-3de2ec1e0052",
                "label": "Background",
                "multiline": true,
                "value": ""
              },
              {
                "id": "5911db8f-c67f-404c-bd69-e67008d2ff1e",
                "label": "Ethnicity",
                "multiline": false,
                "value": ""
              },
              {
                "id": "c0ed3f55-40f6-492f-952f-62eb3d5dc333",
                "label": "Age",
                "multiline": false,
                "value": ""
              },
              {
                "id": "5706f6ae-7249-46b9-8d15-ee7fe4eff362",
                "label": "Appearance",
                "multiline": true,
                "value": ""
              }
            ],
            "description": "Boss",
            "display_name": "Officer Bob",
            "id": "aabedcd6-be30-559d-b157-60325d582b98",
            "image_data": "",
            "image_source": "avatar",
            "mode": "standard",
            "name": "officer_bob",
            "regard": 0,
            "title": "Officer Bob",
            "code": "OB"
          },
          {
            "avatar": {
              "background": "#fc8050",
              "eyes": "oval",
              "glasses": "none",
              "hair": "womanShort",
              "hair_color": "#171717",
              "mouth": "smile",
              "nose": "short",
              "shirt": "polo",
              "shirt_color": "#e8ab8a",
              "skin": "#f5c1a5"
            },
            "biography": [
              {
                "id": "3c304cb1-7d3a-434b-9ac3-b0925d515518",
                "label": "Gender",
                "multiline": false,
                "value": ""
              },
              {
                "id": "1031d48c-9f44-415c-9bd7-f29a0db76cff",
                "label": "Background",
                "multiline": true,
                "value": ""
              },
              {
                "id": "a807fa64-44cc-4e59-8daa-b3eecb538774",
                "label": "Ethnicity",
                "multiline": false,
                "value": ""
              },
              {
                "id": "bee9b6c8-ee85-463c-ba05-2f8847f69130",
                "label": "Age",
                "multiline": false,
                "value": ""
              },
              {
                "id": "325a3878-b65e-484f-8d44-409deb95ab22",
                "label": "Appearance",
                "multiline": true,
                "value": ""
              }
            ],
            "description": "Evil person",
            "display_name": "Paul Harrison",
            "id": "96154240-b810-5ed0-876e-88491b08ea74",
            "image_data": "",
            "image_source": "avatar",
            "mode": "standard",
            "name": "paul_harrison",
            "regard": 0,
            "title": "Paul Harrison",
            "code": "PH"
          }
        ],
        "people_groups": [
          {
            "description": "Members of the American Bad Guy Association",
            "id": "cb6d7d04-3511-5541-be5c-aabadae67758",
            "name": "bad_guys",
            "person_ids": [
              "a91ad827-a17c-5990-b7d4-55d71b77edb4",
              "1526d80b-1b25-5cac-9afa-90fb0021e885",
              "aabedcd6-be30-559d-b157-60325d582b98",
              "96154240-b810-5ed0-876e-88491b08ea74"
            ],
            "title": "Bad Guys"
          }
        ],
        "state_flows": [
          {
            "id": "04053df5-1063-577d-a7d7-4dfaa25ff594",
            "items": [
              {
                "description": "",
                "id": "ffb6dda5-b8e0-5123-a314-88b5ca283f85",
                "kind": "stage",
                "title": "Start stage",
                "updates": []
              }
            ],
            "title": "Start"
          },
          {
            "id": "a175d79c-ce36-5afc-9689-36ee2515c707",
            "items": [
              {
                "description": "",
                "id": "331ecc5b-f9a8-5440-858b-01b2c1e0ae0f",
                "kind": "stage",
                "title": "Second stage",
                "updates": []
              },
              {
                "id": "8f1fb453-0347-523e-8309-859b30156eed",
                "kind": "stop"
              }
            ],
            "title": "Second state"
          }
        ],
        "state_initialized": true,
        "blocks": [
          {
            "content_id": "38a6c151-86d3-5402-b868-701f9f711d99",
            "flow_id": "6a3671d2-1b33-5f0c-ab73-8f024ef55fbd",
            "id": "a17c3671-ed82-5d1f-b685-47a39499a183",
            "position": 0
          }
        ],
        "boards": [
          {
            "id": "764d60c4-ca48-5947-8758-6d966f771a3b",
            "name": "main",
            "title": "Main"
          }
        ],
        "contents": [
          {
            "description": "The outcome establishes a new balance.",
            "id": "38a6c151-86d3-5402-b868-701f9f711d99",
            "kind": "completion",
            "name": "resolution",
            "title": "Resolution",
            "options": []
          }
        ],
        "flows": [
          {
            "board_id": "764d60c4-ca48-5947-8758-6d966f771a3b",
            "id": "6a3671d2-1b33-5f0c-ab73-8f024ef55fbd",
            "name": "main_flow",
            "title": "Main Flow",
            "position": 0
          }
        ],
        "places": [],
        "references": [],
        "revision": 2,
        "root_board_id": "764d60c4-ca48-5947-8758-6d966f771a3b",
        "schema_version": 2,
        "story_id": "00000000-0000-4000-8000-000000000001",
        "story_name": "a_taste_for_danger",
        "story_title": "A Taste for Danger"
      }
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
| `id` | path | yes | `{"type":"string"}` |

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `story-server_StoriesController_save`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `input.actor_id && input.actor_id !== user.id`: `fail("403", "actor_changed")`
- When `!Number.isSafeInteger(input.base_revision) || Number(input.base_revision) < 1`: `fail("422", "revision_required")`
- When `context.origin && !this.config.origins.includes(context.origin)`: `fail("403", "forbidden")`
- When `!value || typeof value !== 'object' || Array.isArray(value)`: `fail("422", "invalid_document")`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/story-server/src/stories/StoriesController.ts:50`.

## main source profile

Pinned source: `ba4b9b0a848b721283f48c514d67d3c7182f7d26`.

### GET `/studio-api/session`

Operation ID: `story-server_StoriesController_session`.

Signed-in story-service session and story authorization.

**TypeScript request and response**

```ts
export interface StoryServerStoriesControllerSessionRequest {}

export interface StoryServerStoriesControllerSessionResponse {
  user: StoryServer_782;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/studio-api/session"
  },
  "response": {
    "status": 200,
    "body": {
      "user": {
        "actions": [],
        "id": "00000000-0000-4000-8000-000000000001",
        "name": "Arrival"
      }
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

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `story-server_StoriesController_session`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `context.authorization !== undefined`: `fail("401", "errors.invalid")`; `fail("401", "errors.invalid")`
- When `!match`: `fail("401", "errors.invalid")`
- When `!user`: `fail("401", "errors.invalid")`
- When `context.origin && !this.config.origins.includes(context.origin)`: `fail("403", "forbidden")`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/story-server/src/stories/StoriesController.ts:22`.

### GET `/studio-api/stories`

Operation ID: `story-server_StoriesController_list`.

Signed-in story-service session and story authorization.

**TypeScript request and response**

```ts
export interface StoryServerStoriesControllerListRequest {}

export interface StoryServerStoriesControllerListResponse {
  stories: StoryServer_831;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/studio-api/stories"
  },
  "response": {
    "status": 200,
    "body": {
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

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `story-server_StoriesController_list`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `context.authorization !== undefined`: `fail("401", "errors.invalid")`; `fail("401", "errors.invalid")`
- When `!match`: `fail("401", "errors.invalid")`
- When `!user`: `fail("401", "errors.invalid")`
- When `context.origin && !this.config.origins.includes(context.origin)`: `fail("403", "forbidden")`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/story-server/src/stories/StoriesController.ts:26`.

### POST `/studio-api/stories`

Operation ID: `story-server_StoriesController_create`.

Signed-in story-service session and story authorization.

**TypeScript request and response**

```ts
export interface StoryServerStoriesControllerCreateRequest {
  body: {
    actor_id?: string;
    story_id?: string;
    title: string;
    description?: string;
    outline?: string;
    maturity_level?: number;
    create_only?: boolean;
    metadata_only?: boolean;
    [k: string]: unknown;
  };
}

export type StoryServerStoriesControllerCreateResponse =
  StoryServer_891 | StoryServer_892;
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/studio-api/stories",
    "body": {
      "title": "Arrival"
    }
  },
  "response": {
    "status": 201,
    "body": {
      "story_id": "00000000-0000-4000-8000-000000000001",
      "document": {
        "containment_nodes": [
          {
            "content_type": "character",
            "description": "",
            "id": "4a5c79a2-5afa-429c-81fa-f7d231414540",
            "kind": "root",
            "name": "untitled",
            "story_id": "00000000-0000-4000-8000-000000000001",
            "title": ""
          },
          {
            "content_type": "content",
            "description": "",
            "id": "865330e4-c981-452e-81da-e774ab737512",
            "kind": "root",
            "name": "untitled",
            "story_id": "00000000-0000-4000-8000-000000000001",
            "title": ""
          },
          {
            "content_type": "conversation",
            "description": "",
            "id": "af8ce2f1-48ec-5b46-be1d-c22d47a5822b",
            "kind": "root",
            "name": "initial_conversation",
            "story_id": "00000000-0000-4000-8000-000000000001",
            "title": "Initial Conversation"
          },
          {
            "content_type": "fact",
            "description": "",
            "id": "7d8bc1bd-09aa-4b53-802b-ab0d2b70ddcf",
            "kind": "root",
            "name": "untitled",
            "story_id": "00000000-0000-4000-8000-000000000001",
            "title": ""
          },
          {
            "content_type": "image",
            "description": "",
            "id": "1c41eaf8-0d65-426e-8898-8948f2ab42ca",
            "kind": "root",
            "name": "untitled",
            "story_id": "00000000-0000-4000-8000-000000000001",
            "title": ""
          },
          {
            "content_type": "place",
            "description": "",
            "id": "7ef6175a-35ae-41d8-8038-938a5a55226c",
            "kind": "root",
            "name": "untitled",
            "story_id": "00000000-0000-4000-8000-000000000001",
            "title": ""
          },
          {
            "content_type": "state",
            "description": "",
            "id": "72758714-894b-41aa-84ac-2b049836e966",
            "kind": "root",
            "name": "untitled",
            "story_id": "00000000-0000-4000-8000-000000000001",
            "title": ""
          },
          {
            "content_type": "story",
            "description": "",
            "id": "99af1a80-653c-5b35-b158-183e150304da",
            "kind": "sequence",
            "name": "main",
            "story_id": "00000000-0000-4000-8000-000000000001",
            "title": "Main"
          }
        ],
        "conversation_root_id": "af8ce2f1-48ec-5b46-be1d-c22d47a5822b",
        "conversations": [],
        "facts": [],
        "people": [],
        "state_initialized": true,
        "contents": [],
        "places": [],
        "references": [],
        "revision": 1,
        "schema_version": 5,
        "story_id": "00000000-0000-4000-8000-000000000001",
        "story_name": "a_taste_for_danger",
        "story_title": "A Taste for Danger",
        "containment_records": [],
        "containment_version": 5,
        "root_node_id": "99af1a80-653c-5b35-b158-183e150304da",
        "state_items": [],
        "state_options": [],
        "state_rules": []
      }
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

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `story-server_StoriesController_create`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `user.token_story_id`: `fail("403", "forbidden")`
- When `!user.actions.includes('story_edit_own') && !user.actions.includes('story_edit_any')`: `fail("403", "forbidden")`
- When `input.actor_id && input.actor_id !== user.id`: `fail("403", "actor_changed")`
- When `await this.repositories.admin.get_edition(id)`: `fail("403", "forbidden")`
- When `typeof input.title !== 'string' || !input.title.trim()`: `fail("422", "title_required")`
- When `existing && existing.creator_id !== user.id`: `fail("403", "forbidden")`
- When `existing && input.create_only === true`: `fail("409", "content_conflict")`
- When `context.authorization !== undefined`: `fail("401", "errors.invalid")`; `fail("401", "errors.invalid")`
- When `!match`: `fail("401", "errors.invalid")`
- When `!user`: `fail("401", "errors.invalid")`
- When `context.origin && !this.config.origins.includes(context.origin)`: `fail("403", "forbidden")`
- When `!value || typeof value !== 'object' || Array.isArray(value)`: `fail("422", "invalid_document")`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/story-server/src/stories/StoriesController.ts:30`.

### POST `/studio-api/stories/{id}/edit`

Operation ID: `story-server_StoriesController_edit`.

Signed-in story-service session and story authorization.

**TypeScript request and response**

```ts
export interface StoryServerStoriesControllerEditRequest {
  path: {
    id: string;
  };
  body: {
    base_revision: number;
    actor_id?: string;
    idempotency_key: string;
    /**
     * @maxItems 10000
     */
    changes: {
      resource_id: string;
      resource_type:
        | "story"
        | "containment_nodes"
        | "containment_records"
        | "contents"
        | "pages"
        | "references"
        | "facts"
        | "people"
        | "places"
        | "conversations"
        | "state_items"
        | "state_rules"
        | "state_options"
        | "actions"
        | "image_catalog"
        | "item_types"
        | "item_instances"
        | "shops"
        | "carrying_capacities"
        | "role_selling";
      operation: "put" | "delete";
      expected_revision: number;
      set?: {
        [k: string]: unknown;
      };
      unset?: string[];
      [k: string]: unknown;
    }[];
    [k: string]: unknown;
  };
}

export interface StoryServerStoriesControllerEditResponse {
  actor_id: string;
  story_id: string;
  deleted_ids: StoryServer_136;
  resources: StoryServer_1255;
  revision: number;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/studio-api/stories/00000000-0000-4000-8000-000000000001/edit",
    "body": {
      "base_revision": 1,
      "idempotency_key": "rename-arrival-001",
      "changes": [
        {
          "resource_type": "story",
          "resource_id": "00000000-0000-4000-8000-000000000001",
          "operation": "put",
          "expected_revision": 1,
          "set": {
            "story_title": "Arrival at the valley"
          }
        }
      ]
    }
  },
  "response": {
    "status": 201,
    "body": {
      "actor_id": "00000000-0000-4000-8000-000000000001",
      "story_id": "00000000-0000-4000-8000-000000000001",
      "deleted_ids": [],
      "resources": [],
      "revision": 1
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
| `id` | path | yes | `{"type":"string"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `story-server_StoriesController_edit`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `input.actor_id && input.actor_id !== user.id`: `fail("403", "actor_changed")`
- When `!Number.isSafeInteger(input.base_revision) || Number(input.base_revision) < 1 || !Array.isArray(input.changes) || input.changes.length > 10000 || typeof input.idempotency_key !== 'string' || !input.idempotency_key || input.idempotency_key.length > 128`: `fail("422", "invalid_resource_edit")`
- When `!resource_types.includes(change.resource_type as never) || !['put', 'delete'].includes(String(change.operation)) || !Number.isSafeInteger(change.expected_revision) || Number(change.expected_revision) < 0 || change.set !== undefined && (!change.set || typeof change.set !== 'object' || Array.isArray(change.set)) || change.unset !== undefined && (!Array.isArray(change.unset) || !change.unset.every(key => typeof key === 'string'))`: `fail("422", "invalid_resource_edit")`
- When `context.authorization !== undefined`: `fail("401", "errors.invalid")`; `fail("401", "errors.invalid")`
- When `!match`: `fail("401", "errors.invalid")`
- When `!user`: `fail("401", "errors.invalid")`
- When `context.origin && !this.config.origins.includes(context.origin)`: `fail("403", "forbidden")`
- When `!value || typeof value !== 'object' || Array.isArray(value)`: `fail("422", "invalid_document")`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/story-server/src/stories/StoriesController.ts:34`.

### GET `/studio-api/stories/{id}/images/{type}/{image_id}`

Operation ID: `story-server_StoriesController_image`.

Signed-in story-service session and story authorization.

**TypeScript request and response**

```ts
export interface StoryServerStoriesControllerImageRequest {
  path: {
    id: string;
    type: string;
    image_id: string;
  };
  query?: {
    slot?: "display" | "source";
    path?: string;
    v?: string;
  };
  headers?: {
    "If-None-Match"?: string;
  };
}

export type StoryServerStoriesControllerImageResponse = ArrayBuffer;
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/studio-api/stories/00000000-0000-4000-8000-000000000001/images/00000000-0000-4000-8000-000000000001/00000000-0000-4000-8000-000000000001"
  },
  "response": {
    "status": 200,
    "headers": {
      "Content-Type": "image/*"
    },
    "body_file": "downloaded-media.bin"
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
| `id` | path | yes | `{"type":"string"}` |
| `type` | path | yes | `{"type":"string"}` |
| `image_id` | path | yes | `{"type":"string"}` |
| `slot` | query | no | `{"type":"string","enum":["display","source"]}` |
| `path` | query | no | `{"type":"string","pattern":"^\\d+(?:\\.\\d+){0,63}$"}` |
| `v` | query | no | `{"type":"string","pattern":"^\\d+$"}` |
| `If-None-Match` | header | no | `{"type":"string"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `story-server_StoriesController_image`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!['blob', 'page', 'option', 'inline'].includes(String(input.type)) || !['display', 'source'].includes(String(input.slot))`: `fail("422", "invalid_image_query")`
- When `input.type === 'inline' && (typeof input.path !== 'string' || !/^\d+(?:\.\d+){0,63}$/.test(input.path))`: `fail("422", "invalid_image_query")`
- When `!row`: `fail("404", "resource_missing")`
- When `!match`: `fail("422", "invalid_image")`
- When `context.authorization !== undefined`: `fail("401", "errors.invalid")`; `fail("401", "errors.invalid")`
- When `!match`: `fail("401", "errors.invalid")`
- When `!user`: `fail("401", "errors.invalid")`
- When `context.origin && !this.config.origins.includes(context.origin)`: `fail("403", "forbidden")`
- When `!value || typeof value !== 'object' || Array.isArray(value)`: `fail("422", "invalid_document")`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/story-server/src/stories/StoriesController.ts:39`.

### GET `/studio-api/stories/{id}/query`

Operation ID: `story-server_StoriesController_query`.

Signed-in story-service session and story authorization.

**TypeScript request and response**

```ts
export interface StoryServerStoriesControllerQueryRequest {
  path: {
    id: string;
  };
  query: {
    route:
      | "flow"
      | "facts"
      | "state"
      | "people"
      | "places"
      | "conversations"
      | "inventory"
      | "actions"
      | "page"
      | "place"
      | "catalog"
      | "images";
    node_id?: string;
    record_id?: string;
  };
}

export interface StoryServerStoriesControllerQueryResponse {
  actor_id: string;
  story_id: string;
  resources: StoryServer_1255;
  revision: number;
  query: StudioQuery;
  complete_nodes: StoryServer_136;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/studio-api/stories/00000000-0000-4000-8000-000000000001/query",
    "query": {
      "route": "flow"
    }
  },
  "response": {
    "status": 200,
    "body": {
      "actor_id": "00000000-0000-4000-8000-000000000001",
      "story_id": "00000000-0000-4000-8000-000000000001",
      "resources": [],
      "revision": 1,
      "query": {
        "route": "page"
      },
      "complete_nodes": []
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
| `id` | path | yes | `{"type":"string"}` |
| `route` | query | yes | `{"type":"string","enum":["flow","facts","state","people","places","conversations","inventory","actions","page","place","catalog","images"]}` |
| `node_id` | query | no | `{"type":"string","format":"uuid"}` |
| `record_id` | query | no | `{"type":"string","format":"uuid"}` |

Query object schema:

```json
{
  "title": "Record",
  "type": "object",
  "properties": {},
  "additionalProperties": {
    "type": "string"
  }
}
```

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `story-server_StoriesController_query`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!studio_routes.includes(input.route as StudioRoute)`: `fail("422", "invalid_resource_query")`
- When `['page', 'place'].includes(route) && !record_id`: `fail("422", "resource_id_required")`
- When `!result`: `fail("404", "content_missing")`
- When `context.authorization !== undefined`: `fail("401", "errors.invalid")`; `fail("401", "errors.invalid")`
- When `!match`: `fail("401", "errors.invalid")`
- When `!user`: `fail("401", "errors.invalid")`
- When `context.origin && !this.config.origins.includes(context.origin)`: `fail("403", "forbidden")`
- When `!value || typeof value !== 'object' || Array.isArray(value)`: `fail("422", "invalid_document")`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/story-server/src/stories/StoriesController.ts:53`.

### GET `/studio-api/stories/{id}`

Operation ID: `story-server_StoriesController_read`.

Signed-in story-service session and story authorization.

**TypeScript request and response**

```ts
export interface StoryServerStoriesControllerReadRequest {
  path: {
    id: string;
  };
}

export interface StoryServerStoriesControllerReadResponse {
  actor_id: string;
  document: StoryDocument;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "GET",
    "path": "/studio-api/stories/00000000-0000-4000-8000-000000000001"
  },
  "response": {
    "status": 200,
    "body": {
      "actor_id": "00000000-0000-4000-8000-000000000001",
      "document": {
        "containment_nodes": [
          {
            "content_type": "character",
            "description": "",
            "id": "4a5c79a2-5afa-429c-81fa-f7d231414540",
            "kind": "root",
            "name": "untitled",
            "story_id": "00000000-0000-4000-8000-000000000001",
            "title": ""
          },
          {
            "content_type": "content",
            "description": "",
            "id": "865330e4-c981-452e-81da-e774ab737512",
            "kind": "root",
            "name": "untitled",
            "story_id": "00000000-0000-4000-8000-000000000001",
            "title": ""
          },
          {
            "content_type": "conversation",
            "description": "",
            "id": "af8ce2f1-48ec-5b46-be1d-c22d47a5822b",
            "kind": "root",
            "name": "initial_conversation",
            "story_id": "00000000-0000-4000-8000-000000000001",
            "title": "Initial Conversation"
          },
          {
            "content_type": "fact",
            "description": "",
            "id": "7d8bc1bd-09aa-4b53-802b-ab0d2b70ddcf",
            "kind": "root",
            "name": "untitled",
            "story_id": "00000000-0000-4000-8000-000000000001",
            "title": ""
          },
          {
            "content_type": "image",
            "description": "",
            "id": "1c41eaf8-0d65-426e-8898-8948f2ab42ca",
            "kind": "root",
            "name": "untitled",
            "story_id": "00000000-0000-4000-8000-000000000001",
            "title": ""
          },
          {
            "content_type": "place",
            "description": "",
            "id": "7ef6175a-35ae-41d8-8038-938a5a55226c",
            "kind": "root",
            "name": "untitled",
            "story_id": "00000000-0000-4000-8000-000000000001",
            "title": ""
          },
          {
            "content_type": "state",
            "description": "",
            "id": "72758714-894b-41aa-84ac-2b049836e966",
            "kind": "root",
            "name": "untitled",
            "story_id": "00000000-0000-4000-8000-000000000001",
            "title": ""
          },
          {
            "content_type": "story",
            "description": "",
            "id": "99af1a80-653c-5b35-b158-183e150304da",
            "kind": "sequence",
            "name": "main",
            "story_id": "00000000-0000-4000-8000-000000000001",
            "title": "Main"
          }
        ],
        "conversation_root_id": "af8ce2f1-48ec-5b46-be1d-c22d47a5822b",
        "conversations": [],
        "facts": [],
        "people": [],
        "state_initialized": true,
        "contents": [],
        "places": [],
        "references": [],
        "revision": 1,
        "schema_version": 5,
        "story_id": "00000000-0000-4000-8000-000000000001",
        "story_name": "a_taste_for_danger",
        "story_title": "A Taste for Danger",
        "containment_records": [],
        "containment_version": 5,
        "root_node_id": "99af1a80-653c-5b35-b158-183e150304da",
        "state_items": [],
        "state_options": [],
        "state_rules": []
      }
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
| `id` | path | yes | `{"type":"string"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `story-server_StoriesController_read`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `!document`: `fail("404", "content_missing")`
- When `context.authorization !== undefined`: `fail("401", "errors.invalid")`; `fail("401", "errors.invalid")`
- When `!match`: `fail("401", "errors.invalid")`
- When `!user`: `fail("401", "errors.invalid")`
- When `context.origin && !this.config.origins.includes(context.origin)`: `fail("403", "forbidden")`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/story-server/src/stories/StoriesController.ts:58`.

### POST `/studio-api/stories/{id}/initialize`

Operation ID: `story-server_StoriesController_initialize`.

Signed-in story-service session and story authorization.

**TypeScript request and response**

```ts
export interface StoryServerStoriesControllerInitializeRequest {
  path: {
    id: string;
  };
}

export type StoryServerStoriesControllerInitializeResponse =
  StoryServer_2066 | StoryServer_2067;
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/studio-api/stories/00000000-0000-4000-8000-000000000001/initialize"
  },
  "response": {
    "status": 200,
    "body": {
      "document": {
        "containment_nodes": [
          {
            "content_type": "character",
            "description": "",
            "id": "4a5c79a2-5afa-429c-81fa-f7d231414540",
            "kind": "root",
            "name": "untitled",
            "story_id": "00000000-0000-4000-8000-000000000001",
            "title": ""
          },
          {
            "content_type": "content",
            "description": "",
            "id": "865330e4-c981-452e-81da-e774ab737512",
            "kind": "root",
            "name": "untitled",
            "story_id": "00000000-0000-4000-8000-000000000001",
            "title": ""
          },
          {
            "content_type": "conversation",
            "description": "",
            "id": "af8ce2f1-48ec-5b46-be1d-c22d47a5822b",
            "kind": "root",
            "name": "initial_conversation",
            "story_id": "00000000-0000-4000-8000-000000000001",
            "title": "Initial Conversation"
          },
          {
            "content_type": "fact",
            "description": "",
            "id": "7d8bc1bd-09aa-4b53-802b-ab0d2b70ddcf",
            "kind": "root",
            "name": "untitled",
            "story_id": "00000000-0000-4000-8000-000000000001",
            "title": ""
          },
          {
            "content_type": "image",
            "description": "",
            "id": "1c41eaf8-0d65-426e-8898-8948f2ab42ca",
            "kind": "root",
            "name": "untitled",
            "story_id": "00000000-0000-4000-8000-000000000001",
            "title": ""
          },
          {
            "content_type": "place",
            "description": "",
            "id": "7ef6175a-35ae-41d8-8038-938a5a55226c",
            "kind": "root",
            "name": "untitled",
            "story_id": "00000000-0000-4000-8000-000000000001",
            "title": ""
          },
          {
            "content_type": "state",
            "description": "",
            "id": "72758714-894b-41aa-84ac-2b049836e966",
            "kind": "root",
            "name": "untitled",
            "story_id": "00000000-0000-4000-8000-000000000001",
            "title": ""
          },
          {
            "content_type": "story",
            "description": "",
            "id": "99af1a80-653c-5b35-b158-183e150304da",
            "kind": "sequence",
            "name": "main",
            "story_id": "00000000-0000-4000-8000-000000000001",
            "title": "Main"
          }
        ],
        "conversation_root_id": "af8ce2f1-48ec-5b46-be1d-c22d47a5822b",
        "conversations": [],
        "facts": [],
        "people": [],
        "state_initialized": true,
        "contents": [],
        "places": [],
        "references": [],
        "revision": 1,
        "schema_version": 5,
        "story_id": "00000000-0000-4000-8000-000000000001",
        "story_name": "a_taste_for_danger",
        "story_title": "A Taste for Danger",
        "containment_records": [],
        "containment_version": 5,
        "root_node_id": "99af1a80-653c-5b35-b158-183e150304da",
        "state_items": [],
        "state_options": [],
        "state_rules": []
      }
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
| `id` | path | yes | `{"type":"string"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `story-server_StoriesController_initialize`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `context.authorization !== undefined`: `fail("401", "errors.invalid")`; `fail("401", "errors.invalid")`
- When `!match`: `fail("401", "errors.invalid")`
- When `!user`: `fail("401", "errors.invalid")`
- When `context.origin && !this.config.origins.includes(context.origin)`: `fail("403", "forbidden")`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/story-server/src/stories/StoriesController.ts:62`.

### PUT `/studio-api/stories/{id}`

Operation ID: `story-server_StoriesController_save`.

Signed-in story-service session and story authorization.

**TypeScript request and response**

```ts
export interface StoryServerStoriesControllerSaveRequest {
  path: {
    id: string;
  };
  body: {
    actor_id?: string;
    base_revision: number;
    document: StoryDocument;
    idempotency_key?: string;
    [k: string]: unknown;
  };
}

export interface StoryServerStoriesControllerSaveResponse {
  document: StoryDocument;
  revision: number;
  [k: string]: unknown;
}
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "PUT",
    "path": "/studio-api/stories/00000000-0000-4000-8000-000000000001",
    "body": {
      "base_revision": 1,
      "document": {
        "containment_nodes": [
          {
            "content_type": "character",
            "description": "",
            "id": "4a5c79a2-5afa-429c-81fa-f7d231414540",
            "kind": "root",
            "name": "untitled",
            "story_id": "00000000-0000-4000-8000-000000000001",
            "title": ""
          },
          {
            "content_type": "content",
            "description": "",
            "id": "865330e4-c981-452e-81da-e774ab737512",
            "kind": "root",
            "name": "untitled",
            "story_id": "00000000-0000-4000-8000-000000000001",
            "title": ""
          },
          {
            "content_type": "conversation",
            "description": "",
            "id": "af8ce2f1-48ec-5b46-be1d-c22d47a5822b",
            "kind": "root",
            "name": "initial_conversation",
            "story_id": "00000000-0000-4000-8000-000000000001",
            "title": "Initial Conversation"
          },
          {
            "content_type": "fact",
            "description": "",
            "id": "7d8bc1bd-09aa-4b53-802b-ab0d2b70ddcf",
            "kind": "root",
            "name": "untitled",
            "story_id": "00000000-0000-4000-8000-000000000001",
            "title": ""
          },
          {
            "content_type": "image",
            "description": "",
            "id": "1c41eaf8-0d65-426e-8898-8948f2ab42ca",
            "kind": "root",
            "name": "untitled",
            "story_id": "00000000-0000-4000-8000-000000000001",
            "title": ""
          },
          {
            "content_type": "place",
            "description": "",
            "id": "7ef6175a-35ae-41d8-8038-938a5a55226c",
            "kind": "root",
            "name": "untitled",
            "story_id": "00000000-0000-4000-8000-000000000001",
            "title": ""
          },
          {
            "content_type": "state",
            "description": "",
            "id": "72758714-894b-41aa-84ac-2b049836e966",
            "kind": "root",
            "name": "untitled",
            "story_id": "00000000-0000-4000-8000-000000000001",
            "title": ""
          },
          {
            "content_type": "story",
            "description": "",
            "id": "99af1a80-653c-5b35-b158-183e150304da",
            "kind": "sequence",
            "name": "main",
            "story_id": "00000000-0000-4000-8000-000000000001",
            "title": "Main"
          }
        ],
        "conversation_root_id": "af8ce2f1-48ec-5b46-be1d-c22d47a5822b",
        "conversations": [],
        "facts": [],
        "people": [],
        "state_initialized": true,
        "contents": [],
        "places": [],
        "references": [],
        "revision": 1,
        "schema_version": 5,
        "story_id": "00000000-0000-4000-8000-000000000001",
        "story_name": "a_taste_for_danger",
        "story_title": "A Taste for Danger",
        "containment_records": [],
        "containment_version": 5,
        "root_node_id": "99af1a80-653c-5b35-b158-183e150304da",
        "state_items": [],
        "state_options": [],
        "state_rules": []
      }
    }
  },
  "response": {
    "status": 200,
    "body": {
      "revision": 2,
      "document": {
        "containment_nodes": [
          {
            "content_type": "character",
            "description": "",
            "id": "4a5c79a2-5afa-429c-81fa-f7d231414540",
            "kind": "root",
            "name": "untitled",
            "story_id": "00000000-0000-4000-8000-000000000001",
            "title": ""
          },
          {
            "content_type": "content",
            "description": "",
            "id": "865330e4-c981-452e-81da-e774ab737512",
            "kind": "root",
            "name": "untitled",
            "story_id": "00000000-0000-4000-8000-000000000001",
            "title": ""
          },
          {
            "content_type": "conversation",
            "description": "",
            "id": "af8ce2f1-48ec-5b46-be1d-c22d47a5822b",
            "kind": "root",
            "name": "initial_conversation",
            "story_id": "00000000-0000-4000-8000-000000000001",
            "title": "Initial Conversation"
          },
          {
            "content_type": "fact",
            "description": "",
            "id": "7d8bc1bd-09aa-4b53-802b-ab0d2b70ddcf",
            "kind": "root",
            "name": "untitled",
            "story_id": "00000000-0000-4000-8000-000000000001",
            "title": ""
          },
          {
            "content_type": "image",
            "description": "",
            "id": "1c41eaf8-0d65-426e-8898-8948f2ab42ca",
            "kind": "root",
            "name": "untitled",
            "story_id": "00000000-0000-4000-8000-000000000001",
            "title": ""
          },
          {
            "content_type": "place",
            "description": "",
            "id": "7ef6175a-35ae-41d8-8038-938a5a55226c",
            "kind": "root",
            "name": "untitled",
            "story_id": "00000000-0000-4000-8000-000000000001",
            "title": ""
          },
          {
            "content_type": "state",
            "description": "",
            "id": "72758714-894b-41aa-84ac-2b049836e966",
            "kind": "root",
            "name": "untitled",
            "story_id": "00000000-0000-4000-8000-000000000001",
            "title": ""
          },
          {
            "content_type": "story",
            "description": "",
            "id": "99af1a80-653c-5b35-b158-183e150304da",
            "kind": "sequence",
            "name": "main",
            "story_id": "00000000-0000-4000-8000-000000000001",
            "title": "Main"
          }
        ],
        "conversation_root_id": "af8ce2f1-48ec-5b46-be1d-c22d47a5822b",
        "conversations": [],
        "facts": [],
        "people": [],
        "state_initialized": true,
        "contents": [],
        "places": [],
        "references": [],
        "revision": 2,
        "schema_version": 5,
        "story_id": "00000000-0000-4000-8000-000000000001",
        "story_name": "a_taste_for_danger",
        "story_title": "A Taste for Danger",
        "containment_records": [],
        "containment_version": 5,
        "root_node_id": "99af1a80-653c-5b35-b158-183e150304da",
        "state_items": [],
        "state_options": [],
        "state_rules": []
      }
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
| `id` | path | yes | `{"type":"string"}` |

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `story-server_StoriesController_save`.

Default success status: `200`. See the shared HTTP rules for response headers and overrides.

<details>
<summary>Validation, access, and error rules</summary>

- When `input.actor_id && input.actor_id !== user.id`: `fail("403", "actor_changed")`
- When `!Number.isSafeInteger(input.base_revision) || Number(input.base_revision) < 1`: `fail("422", "revision_required")`
- When `context.authorization !== undefined`: `fail("401", "errors.invalid")`; `fail("401", "errors.invalid")`
- When `!match`: `fail("401", "errors.invalid")`
- When `!user`: `fail("401", "errors.invalid")`
- When `context.origin && !this.config.origins.includes(context.origin)`: `fail("403", "forbidden")`
- When `!value || typeof value !== 'object' || Array.isArray(value)`: `fail("422", "invalid_document")`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/story-server/src/stories/StoriesController.ts:72`.

