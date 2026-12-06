# Staging Assist

<!-- compatibility-profile -->

> Compatibility reference: these retained controller contracts are not the dedicated native `/v5/` API. Use [native v5](/api/native-v5), [resource catalog](/api/native-resources) and [MCP](/api/mcp) for current authoring. A document schema version does not change an endpoint family.

<!-- /compatibility-profile -->

HTTP contracts for external content clients. Choose the matching source
profile; source availability is separate from deployment. Read
[versioning](../versioning) and [errors](../errors) first.

## compatible source profile

Pinned source: `b0a23791ec265d1b8b6e9d72a355c27ad51ae656`.

### POST `/stories/{story_id}/assist/staging`

Operation ID: `server_StagingAssistController_generate`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerStagingAssistControllerGenerateRequest {
  path: {
    story_id: string;
  };
  body: {
    action: "check_flow" | "feedback" | "add_content";
    board_id: string;
    document: {
      story_id: string;
      [k: string]: unknown;
    };
    request: string;
    [k: string]: unknown;
  };
}

export interface ServerStagingAssistControllerGenerateResponse {
  proposal: Server_21150;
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
    "path": "/stories/00000000-0000-4000-8000-000000000001/assist/staging",
    "body": {
      "action": "check_flow",
      "board_id": "00000000-0000-4000-8000-000000000001",
      "document": {
        "story_id": "00000000-0000-4000-8000-000000000001"
      },
      "request": "example"
    }
  },
  "response": {
    "status": 201,
    "body": {
      "proposal": {
        "advice": "example",
        "facts": [],
        "flows": []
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

**Schema reference:** [compatible OpenAPI](/specifications/http-compatible.openapi.json), operation `server_StagingAssistController_generate`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `staging_request_schema`, `staging_proposal_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!user_id`: `throw new UnauthorizedException();`
- When `!parsed.success || parsed.data.document.story_id !== story_id`: `throw new BadRequestException(text.invalid);`
- When `!key`: `throw new ServiceUnavailableException(text.failed);`
- When `input_bytes > assist_provider_defaults.max_input_bytes`: `throw new BadRequestException(text.invalid);`
- When `!response.ok`: `throw await provider_error(response);`
- When `result.status !== 'completed' || !result.usage`: `throw new Error(text.failed);`
- When `output.some(item => item.type === 'refusal')`: `throw new Error(text.failed);`
- When `!valid_staging_proposal(proposal) || (parsed.data.action !== 'add_content' && (proposal.flows.length || proposal.facts.length))`: `throw new Error(text.failed);`
- When `cause instanceof ServiceUnavailableException`: `throw cause;`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `!unlimited && (balance._sum.amount ?? 0) < credits`: `throw new HttpException( 'Buy AI credits before generating sections.', HttpStatus.PAYMENT_REQUIRED, );`
- When `charged_credits > input.reservation_credits`: `throw new ServiceUnavailableException('Text usage exceeded reservation.');`
- When `!reservation || reservation.account_id !== account.id || released || reservation.amount !== -input.reservation_credits`: `throw new ServiceUnavailableException('Text reservation unavailable.');`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/staging-assist/StagingAssistController.ts:16`.

## main source profile

Pinned source: `ba4b9b0a848b721283f48c514d67d3c7182f7d26`.

### POST `/stories/{story_id}/assist/staging`

Operation ID: `server_StagingAssistController_generate`.

Application session and the ownership, visibility, maturity, and role checks listed below. A player credential is insufficient.

**TypeScript request and response**

```ts
export interface ServerStagingAssistControllerGenerateRequest {
  path: {
    story_id: string;
  };
  body: {
    action: "check_flow" | "feedback" | "add_content";
    board_id: string;
    document: {
      story_id: string;
      [k: string]: unknown;
    };
    request: string;
    [k: string]: unknown;
  };
}

export interface ServerStagingAssistControllerGenerateResponse {
  proposal: Server_21150;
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
    "path": "/stories/00000000-0000-4000-8000-000000000001/assist/staging",
    "body": {
      "action": "check_flow",
      "board_id": "00000000-0000-4000-8000-000000000001",
      "document": {
        "story_id": "00000000-0000-4000-8000-000000000001"
      },
      "request": "example"
    }
  },
  "response": {
    "status": 201,
    "body": {
      "proposal": {
        "advice": "example",
        "facts": [],
        "flows": []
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

**Schema reference:** [main OpenAPI](/specifications/http-main.openapi.json), operation `server_StagingAssistController_generate`.

Default success status: `201`. See the shared HTTP rules for response headers and overrides.

Runtime validators: `staging_request_schema`, `staging_proposal_schema`. Their complete schemas are included with this OpenAPI operation.

<details>
<summary>Validation, access, and error rules</summary>

- When `!user_id`: `throw new UnauthorizedException();`
- When `!parsed.success || parsed.data.document.story_id !== story_id`: `throw new BadRequestException(text.invalid);`
- When `!key`: `throw new ServiceUnavailableException(text.failed);`
- When `input_bytes > assist_provider_defaults.max_input_bytes`: `throw new BadRequestException(text.invalid);`
- When `!response.ok`: `throw await provider_error(response);`
- When `result.status !== 'completed' || !result.usage`: `throw new Error(text.failed);`
- When `output.some(item => item.type === 'refusal')`: `throw new Error(text.failed);`
- When `!valid_staging_proposal(proposal) || (parsed.data.action !== 'add_content' && (proposal.flows.length || proposal.facts.length))`: `throw new Error(text.failed);`
- When `cause instanceof ServiceUnavailableException`: `throw cause;`
- When `!(await this.context.users.available(user_id))`: `throw new UnauthorizedException('Sign in required.');`
- When `!story || story.is_template || !current || current.is_deleted`: `throw new NotFoundException('Story not found.');`
- When `!allowed`: `throw new NotFoundException('Story not found.');`
- When `!unlimited && (balance._sum.amount ?? 0) < credits`: `throw new HttpException( 'Buy AI credits before generating sections.', HttpStatus.PAYMENT_REQUIRED, );`
- When `charged_credits > input.reservation_credits`: `throw new ServiceUnavailableException('Text usage exceeded reservation.');`
- When `!reservation || reservation.account_id !== account.id || released || reservation.amount !== -input.reservation_credits`: `throw new ServiceUnavailableException('Text reservation unavailable.');`

</details>

Read the [shared HTTP rules](../http-contract) for body limits,
headers, binary delivery, pagination, and failure envelopes.

Source: `apps/server/src/stories/staging-assist/StagingAssistController.ts:16`.

