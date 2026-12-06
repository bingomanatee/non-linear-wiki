# Character Ai

<!-- compatibility-profile -->

> Compatibility reference: these retained controller contracts are not the dedicated native `/v5/` API. Use [native v5](/api/native-v5), [resource catalog](/api/native-resources) and [MCP](/api/mcp) for current authoring. A document schema version does not change an endpoint family.

<!-- /compatibility-profile -->

HTTP contracts for external content clients. Choose the matching source
profile; source availability is separate from deployment. Read
[versioning](../versioning) and [errors](../errors) first.

## compatible source profile

Pinned source: `b0a23791ec265d1b8b6e9d72a355c27ad51ae656`.

### POST `/stories/{story_id}/characters/generate`

Operation ID: `server_CharacterAiController_generate`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerCharacterAiControllerGenerateRequest {
  path: {
    story_id: string;
  };
  body: {
    image_context_id?: string;
    /**
     * @maxItems 3
     */
    reference_image_ids?: string[];
    character: {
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
      description?: string;
      first_name?: string;
      last_name?: string;
      image_for_authors_only?: boolean;
      image_id?: string | null;
      image_ids?: string[];
      game_character?: boolean;
      is_avatar?: boolean;
      name?: string;
      regard?: {
        affinity: number;
        allegiance: number;
        trust: number;
      } | null;
      traits?: {
        body: number | null;
        mind: number | null;
        speed: number | null;
        status: number | null;
        will: number | null;
      } | null;
    };
    image_only?: boolean;
    generate_image?: boolean;
    override_existing?: boolean;
    prompt: string;
    /**
     * @maxItems 3
     */
    reference_images?: string[];
  };
}

export type ServerCharacterAiControllerGenerateResponse =
  CharacterGenerateResult | Server_19870;
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-compatible.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/characters/generate",
    "body": {
      "character": {},
      "prompt": "example"
    }
  },
  "response": {
    "status": 201,
    "body": {
      "character": {
        "abilities": [],
        "description": "The reader arrives in the valley.",
        "image_for_authors_only": false,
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
      },
      "usage": {
        "charged_credits": 0,
        "input_tokens": 0,
        "output_tokens": 0,
        "remaining_credits": 0,
        "total_tokens": 0,
        "unlimited": false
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

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_CharacterAiController_generate`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `character_generate_schema`, `character_data_schema`, `character_data_schema.partial()`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!user_id`: `throw new UnauthorizedException();`
- When `!parsed.success`: `throw new BadRequestException(text.invalid);`
- When `input.reference_images.length > 3`: `throw new BadRequestException(text.invalid);`
- When `!path`: `throw new NotFoundException();`
- When `!image || image.updates[0]?.is_deleted`: `throw new NotFoundException();`
- When `image.creator_id !== user_id || image.blocked_at || image.flagged_pornography`: `throw new ForbiddenException();`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `context?.released_at`: `throw new ForbiddenException();`
- When `image.blocked_at || image.flagged_pornography || image.updates[0]?.is_deleted`: `throw new ForbiddenException();`
- When `!key`: `throw new ServiceUnavailableException(text.key_missing);`
- When `!response.ok`: `throw new Error(text.failed);`
- When `!base64`: `throw new Error(text.failed);`
- When `!metadata.width || !metadata.height`: `throw new Error(text.failed);`
- When `input_bytes > character_ai.max_text_bytes`: `throw new BadRequestException(text.too_large);`
- When `result.status !== 'completed' || !result.usage`: `throw new Error(text.failed);`
- When `output.some((row) => row.type === 'refusal')`: `throw new Error(text.failed);`
- When `Object.values(character.traits ?? {}).some((value) => value !== null && !valid(value, 6)) || character.abilities.some((ability) => !valid(ability.value, 10))`: `throw new Error(text.failed);`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/character/ai/CharacterAiController.ts:16`.

## main source profile

Pinned source: `ba4b9b0a848b721283f48c514d67d3c7182f7d26`.

### POST `/stories/{story_id}/characters/generate`

Operation ID: `server_CharacterAiController_generate`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerCharacterAiControllerGenerateRequest {
  path: {
    story_id: string;
  };
  body: {
    image_context_id?: string;
    /**
     * @maxItems 3
     */
    reference_image_ids?: string[];
    character: {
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
      description?: string;
      first_name?: string;
      last_name?: string;
      image_for_authors_only?: boolean;
      image_id?: string | null;
      image_ids?: string[];
      game_character?: boolean;
      is_avatar?: boolean;
      name?: string;
      regard?: {
        affinity: number;
        allegiance: number;
        trust: number;
      } | null;
      traits?: {
        body: number | null;
        mind: number | null;
        speed: number | null;
        status: number | null;
        will: number | null;
      } | null;
    };
    image_only?: boolean;
    generate_image?: boolean;
    override_existing?: boolean;
    prompt: string;
    /**
     * @maxItems 3
     */
    reference_images?: string[];
  };
}

export type ServerCharacterAiControllerGenerateResponse =
  CharacterGenerateResult | Server_19870;
```

Shared native models are defined in the [downloadable TypeScript declarations](/specifications/http-main.d.ts).

**JSON use case**

```json
{
  "request": {
    "method": "POST",
    "path": "/stories/00000000-0000-4000-8000-000000000001/characters/generate",
    "body": {
      "character": {},
      "prompt": "example"
    }
  },
  "response": {
    "status": 201,
    "body": {
      "character": {
        "abilities": [],
        "description": "The reader arrives in the valley.",
        "image_for_authors_only": false,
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
      },
      "usage": {
        "charged_credits": 0,
        "input_tokens": 0,
        "output_tokens": 0,
        "remaining_credits": 0,
        "total_tokens": 0,
        "unlimited": false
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

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_CharacterAiController_generate`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `character_generate_schema`, `character_data_schema`, `character_data_schema.partial()`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!user_id`: `throw new UnauthorizedException();`
- When `!parsed.success`: `throw new BadRequestException(text.invalid);`
- When `input.reference_images.length > 3`: `throw new BadRequestException(text.invalid);`
- When `!path`: `throw new NotFoundException();`
- When `!image || image.updates[0]?.is_deleted`: `throw new NotFoundException();`
- When `image.creator_id !== user_id || image.blocked_at || image.flagged_pornography`: `throw new ForbiddenException();`
- When `active?.active`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel && options.isolationLevel !== active.options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `!('$connect' in database)`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `options.isolationLevel`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `current?.transaction_isolation !== authoring_isolation_names[options.isolationLevel]`: `throw new TypeError(authoring_transaction_errors.isolation);`
- When `context?.released_at`: `throw new ForbiddenException();`
- When `image.blocked_at || image.flagged_pornography || image.updates[0]?.is_deleted`: `throw new ForbiddenException();`
- When `!key`: `throw new ServiceUnavailableException(text.key_missing);`
- When `!response.ok`: `throw new Error(text.failed);`
- When `!base64`: `throw new Error(text.failed);`
- When `!metadata.width || !metadata.height`: `throw new Error(text.failed);`
- When `input_bytes > character_ai.max_text_bytes`: `throw new BadRequestException(text.too_large);`
- When `result.status !== 'completed' || !result.usage`: `throw new Error(text.failed);`
- When `output.some((row) => row.type === 'refusal')`: `throw new Error(text.failed);`
- When `Object.values(character.traits ?? {}).some((value) => value !== null && !valid(value, 6)) || character.abilities.some((ability) => !valid(ability.value, 10))`: `throw new Error(text.failed);`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/character/ai/CharacterAiController.ts:16`.

