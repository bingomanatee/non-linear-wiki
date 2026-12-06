# Conversation Ai

<!-- compatibility-profile -->

> Compatibility reference: these retained controller contracts are not the dedicated native `/v5/` API. Use [native v5](/api/native-v5), [resource catalog](/api/native-resources) and [MCP](/api/mcp) for current authoring. A document schema version does not change an endpoint family.

<!-- /compatibility-profile -->

HTTP contracts for external content clients. Choose the matching source
profile; source availability is separate from deployment. Read
[versioning](../versioning) and [errors](../errors) first.

## compatible source profile

Pinned source: `b0a23791ec265d1b8b6e9d72a355c27ad51ae656`.

### POST `/stories/{story_id}/conversations/assist/generate`

Operation ID: `server_ConversationAiController_generate`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerConversationAiControllerGenerateRequest {
  path: {
    story_id: string;
  };
  body: {
    conversation: {
      links: {
        one_way_source_handle?: string;
        two_way?: boolean;
        id: string;
        source: string;
        target: string;
        source_handle?: string;
        target_handle?: string;
        traversal?: "normal" | "once" | "else";
        once_key?: string;
      }[];
      name: string;
      nodes: {
        gate_spacing?: number;
        created_at?: string;
        meta_state?: {
          state: Validator_5__Schema0;
          include_other?: boolean;
          branch_value_ids?: string[];
          /**
           * @minItems 2
           */
          inputs: Validator_5__Schema0[];
        } | null;
        state_change_mode?: "multiple" | "single";
        state_change_state_id?: string;
        state_change_value_ids?: string[];
        state_change_from?: {
          [k: string]: string[];
        };
        state_changes?: {
          [k: string]: string | number;
        };
        character_actions?: {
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
        }[];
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
        chapter_id?: string;
        conversation_id?: string;
        part_id?: string;
        character_id: string | null;
        condition?: {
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
                | "subject"
                | "trait"
                | "skill"
                | "item_quality"
                | "tag"
                | "state";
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
        id: string;
        isNarration?: boolean;
        kind:
          | "avatar_branch"
          | "entry"
          | "statement"
          | "conversation"
          | "chapter"
          | "conversation_link"
          | "condition"
          | "result"
          | "regard_change"
          | "connector"
          | "once"
          | "else"
          | "end"
          | "exit";
        position: {
          x: number;
          y: number;
        };
        text: string;
      }[];
    };
    prompt: string;
    source_id: string;
  };
}

export interface ServerConversationAiControllerGenerateResponse {
  conversation: ConversationData;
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
    "path": "/stories/00000000-0000-4000-8000-000000000001/conversations/assist/generate",
    "body": {
      "conversation": {
        "name": "Arrival",
        "links": [
          {
            "id": "00000000-0000-4000-8000-000000000104",
            "source": "00000000-0000-4000-8000-000000000101",
            "target": "00000000-0000-4000-8000-000000000102",
            "source_handle": "responses"
          },
          {
            "id": "00000000-0000-4000-8000-000000000105",
            "source": "00000000-0000-4000-8000-000000000102",
            "target": "00000000-0000-4000-8000-000000000103",
            "source_handle": "responses"
          }
        ],
        "nodes": [
          {
            "id": "00000000-0000-4000-8000-000000000101",
            "kind": "entry",
            "character_id": null,
            "position": {
              "x": 0,
              "y": 0
            },
            "text": ""
          },
          {
            "id": "00000000-0000-4000-8000-000000000102",
            "kind": "statement",
            "character_id": null,
            "isNarration": true,
            "position": {
              "x": 200,
              "y": 0
            },
            "text": "{\"root\":{\"type\":\"root\",\"version\":1,\"format\":\"\",\"indent\":0,\"direction\":null,\"children\":[{\"type\":\"paragraph\",\"version\":1,\"format\":\"\",\"indent\":0,\"direction\":null,\"textFormat\":0,\"textStyle\":\"\",\"children\":[{\"type\":\"text\",\"version\":1,\"text\":\"Welcome to the valley.\",\"detail\":0,\"format\":0,\"mode\":\"normal\",\"style\":\"\"}]}]}}"
          },
          {
            "id": "00000000-0000-4000-8000-000000000103",
            "kind": "end",
            "character_id": null,
            "position": {
              "x": 400,
              "y": 0
            },
            "text": ""
          }
        ]
      },
      "prompt": "Add a brief welcoming response.",
      "source_id": "00000000-0000-4000-8000-000000000102"
    }
  },
  "response": {
    "status": 201,
    "body": {
      "conversation": {
        "links": [],
        "name": "Arrival",
        "nodes": []
      },
      "usage": {}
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

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_ConversationAiController_generate`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `conversation_assist_schema`, `conversation_addition_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!user_id`: `throw new UnauthorizedException();`
- When `!parsed.success`: `throw new BadRequestException(text.invalid);`
- When `conversation_assist_source(input.conversation, input.source_id) !== input.source_id`: `throw new BadRequestException(text.selection);`
- When `input.conversation.nodes.some((node) => node.character_id && !characters.some((character) => character.id === node.character_id))`: `throw new BadRequestException(text.invalid);`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `!key`: `throw new ServiceUnavailableException(text.key_missing);`
- When `input_bytes > conversation_ai.max_input_bytes`: `throw new BadRequestException(text.too_large);`
- When `!response.ok`: `throw new Error(text.failed);`
- When `result.status !== 'completed' || !result.usage`: `throw new Error(text.failed);`
- When `output.some((row) => row.type === 'refusal')`: `throw new Error(text.failed);`
- When `keys.has(node.key) || !keys.has(node.parent_key) || (node.character_id && !character_ids.includes(node.character_id))`: `throw new Error(text.failed);`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/conversation/ai/ConversationAiController.ts:16`.

## main source profile

Pinned source: `ba4b9b0a848b721283f48c514d67d3c7182f7d26`.

### POST `/stories/{story_id}/conversations/assist/generate`

Operation ID: `server_ConversationAiController_generate`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerConversationAiControllerGenerateRequest {
  path: {
    story_id: string;
  };
  body: {
    conversation: {
      links: {
        one_way_source_handle?: string;
        two_way?: boolean;
        id: string;
        source: string;
        target: string;
        source_handle?: string;
        target_handle?: string;
        traversal?: "normal" | "once" | "else";
        once_key?: string;
      }[];
      name: string;
      nodes: {
        gate_spacing?: number;
        created_at?: string;
        meta_state?: {
          state: Validator_5__Schema0;
          include_other?: boolean;
          branch_value_ids?: string[];
          /**
           * @minItems 2
           */
          inputs: Validator_5__Schema0[];
        } | null;
        state_change_mode?: "multiple" | "single";
        state_change_state_id?: string;
        state_change_value_ids?: string[];
        state_change_from?: {
          [k: string]: string[];
        };
        state_changes?: {
          [k: string]: string | number;
        };
        character_actions?: {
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
        }[];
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
        chapter_id?: string;
        conversation_id?: string;
        part_id?: string;
        character_id: string | null;
        condition?: {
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
                | "subject"
                | "trait"
                | "skill"
                | "item_quality"
                | "tag"
                | "state";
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
        id: string;
        isNarration?: boolean;
        kind:
          | "avatar_branch"
          | "entry"
          | "statement"
          | "conversation"
          | "chapter"
          | "conversation_link"
          | "condition"
          | "result"
          | "regard_change"
          | "connector"
          | "once"
          | "else"
          | "end"
          | "exit";
        position: {
          x: number;
          y: number;
        };
        text: string;
      }[];
    };
    prompt: string;
    source_id: string;
  };
}

export interface ServerConversationAiControllerGenerateResponse {
  conversation: ConversationData;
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
    "path": "/stories/00000000-0000-4000-8000-000000000001/conversations/assist/generate",
    "body": {
      "conversation": {
        "name": "Arrival",
        "links": [
          {
            "id": "00000000-0000-4000-8000-000000000104",
            "source": "00000000-0000-4000-8000-000000000101",
            "target": "00000000-0000-4000-8000-000000000102",
            "source_handle": "responses"
          },
          {
            "id": "00000000-0000-4000-8000-000000000105",
            "source": "00000000-0000-4000-8000-000000000102",
            "target": "00000000-0000-4000-8000-000000000103",
            "source_handle": "responses"
          }
        ],
        "nodes": [
          {
            "id": "00000000-0000-4000-8000-000000000101",
            "kind": "entry",
            "character_id": null,
            "position": {
              "x": 0,
              "y": 0
            },
            "text": ""
          },
          {
            "id": "00000000-0000-4000-8000-000000000102",
            "kind": "statement",
            "character_id": null,
            "isNarration": true,
            "position": {
              "x": 200,
              "y": 0
            },
            "text": "{\"root\":{\"type\":\"root\",\"version\":1,\"format\":\"\",\"indent\":0,\"direction\":null,\"children\":[{\"type\":\"paragraph\",\"version\":1,\"format\":\"\",\"indent\":0,\"direction\":null,\"textFormat\":0,\"textStyle\":\"\",\"children\":[{\"type\":\"text\",\"version\":1,\"text\":\"Welcome to the valley.\",\"detail\":0,\"format\":0,\"mode\":\"normal\",\"style\":\"\"}]}]}}"
          },
          {
            "id": "00000000-0000-4000-8000-000000000103",
            "kind": "end",
            "character_id": null,
            "position": {
              "x": 400,
              "y": 0
            },
            "text": ""
          }
        ]
      },
      "prompt": "Add a brief welcoming response.",
      "source_id": "00000000-0000-4000-8000-000000000102"
    }
  },
  "response": {
    "status": 201,
    "body": {
      "conversation": {
        "links": [],
        "name": "Arrival",
        "nodes": []
      },
      "usage": {}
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

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_ConversationAiController_generate`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `conversation_assist_schema`, `conversation_addition_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!user_id`: `throw new UnauthorizedException();`
- When `!parsed.success`: `throw new BadRequestException(text.invalid);`
- When `conversation_assist_source(input.conversation, input.source_id) !== input.source_id`: `throw new BadRequestException(text.selection);`
- When `input.conversation.nodes.some((node) => node.character_id && !characters.some((character) => character.id === node.character_id))`: `throw new BadRequestException(text.invalid);`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `!key`: `throw new ServiceUnavailableException(text.key_missing);`
- When `input_bytes > conversation_ai.max_input_bytes`: `throw new BadRequestException(text.too_large);`
- When `!response.ok`: `throw new Error(text.failed);`
- When `result.status !== 'completed' || !result.usage`: `throw new Error(text.failed);`
- When `output.some((row) => row.type === 'refusal')`: `throw new Error(text.failed);`
- When `keys.has(node.key) || !keys.has(node.parent_key) || (node.character_id && !character_ids.includes(node.character_id))`: `throw new Error(text.failed);`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/conversation/ai/ConversationAiController.ts:16`.

