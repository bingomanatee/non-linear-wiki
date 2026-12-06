# Story author-token contract

The native v5 owner-management routes below are implemented in the v5
authoring service. Use the story's v5 Access form or these supported owner
routes. The MCP endpoint and OAuth discovery are live. A particular client
connection and authenticated production writes remain separate checks;
see [MCP](./mcp).

The story's Access form issues tokens. It offers a named,
expiring token for that story, with a default lifetime of one hour. The owner
can also choose eight or twenty-four hours and revoke a token. The secret is
shown once. It is not a player credential or a schema-administration key.

## Owner management routes

All three routes require the signed-in **actual owner**, current editing
permission, and the application session cookie. A privileged non-owner cannot
issue tokens for another author. An `Authorization` header is explicitly
rejected on management requests: a bearer token cannot mint or manage tokens.

| Method | Path | Result |
| --- | --- | --- |
| GET | `/v5/stories/{story_id}/author-tokens` | Active token summaries |
| POST | `/v5/stories/{story_id}/author-tokens` | Create a token; secret returned once |
| DELETE | `/v5/stories/{story_id}/author-tokens/{token_id}` | Revoke; return remaining active summaries |

`story_id` and `token_id` are UUIDs. POST requires JSON `{label, hours}`.
`label` is trimmed, nonempty, maximum 100 characters. `hours` must be exactly
1, 8, or 24; the API does not default it when omitted. At most 20 unexpired,
unrevoked tokens may be active for one story. GET and DELETE return 200;
POST returns 200 in the native v5 API.

```ts
interface AuthorTokenSummary {
  id: string;
  label: string;
  created_at: string; // ISO timestamp
  expires_at: string; // ISO timestamp
}
interface ListAuthorTokensRequest {
  story_id: string; // Path UUID; authenticated owner session.
}
interface RevokeAuthorTokenRequest extends ListAuthorTokensRequest {
  token_id: string; // Path UUID; no JSON body.
}
interface CreateAuthorTokenRequest {
  label: string;
  hours: 1 | 8 | 24;
}
interface CreateAuthorTokenResponse extends AuthorTokenSummary {
  token: string; // Only returned by creation.
}
interface ListAuthorTokensResponse {
  tokens: AuthorTokenSummary[];
}
```

```json
{
  "request": { "label": "My editing assistant", "hours": 1 },
  "response": {
    "id": "00000000-0000-4000-8000-000000000050",
    "label": "My editing assistant",
    "created_at": "2026-12-02T20:00:00.000Z",
    "expires_at": "2026-12-02T21:00:00.000Z",
    "token": "<one-time-secret>"
  }
}
```

```json
{
  "request": {
    "method": "GET",
    "path": "/v5/stories/00000000-0000-4000-8000-000000000001/author-tokens"
  },
  "response": {
    "tokens": [
      {
        "id": "00000000-0000-4000-8000-000000000050",
        "label": "My editing assistant",
        "created_at": "2026-12-02T20:00:00.000Z",
        "expires_at": "2026-12-02T21:00:00.000Z"
      }
    ]
  }
}
```

```json
{
  "request": {
    "method": "DELETE",
    "path": "/v5/stories/00000000-0000-4000-8000-000000000001/author-tokens/00000000-0000-4000-8000-000000000050"
  },
  "response": { "tokens": [] }
}
```

Revocation is idempotent for a token that belongs to the selected story.
Revoking a token absent from that story returns 404 `author_token_missing`.
Lists include only unexpired, unrevoked tokens, newest first, and never include
hashes or secret values. Do not persist a displayed secret in browser storage.

## Using an issued token

The client sends `Authorization: Bearer <author-token>` to supported native
story-service authoring or draft-preview routes. The secret format is `nla_`
followed by 43 base64url characters. It remains opaque; do not derive identity
or permissions by decoding it.

Each request checks expiry, revocation, the issuer's current active account,
current story ownership, and editing permission. Read, editing, and private
preview are limited to exactly that story. Story creation, edition capture or
publication, player access changes, token management, account administration,
and database-schema/server-code changes remain unavailable. Native decorator
source is an editable story resource; it does not execute server code. The
MCP separately permits named unpublished snapshots with `edition:capture`. A
story-scoped token does not
implicitly authenticate legacy resource-service routes.

```http
Authorization: Bearer <author-token>
```

Do not paste the secret into a conversation or URL. Use the client's secret
configuration. Rotating a token means issuing a replacement through the owner
form and revoking the old one; there is no refresh or lifetime-extension API.

## Errors

| HTTP | Code | Meaning |
| --- | --- | --- |
| 401 | `invalid_author_token` | Malformed, expired, revoked, or unknown bearer |
| 401 | `sign_in_required` | Owner session/issuer is no longer valid |
| 403 | `author_token_forbidden` | Not the actual owner, or bearer used for management |
| 403 | `forbidden` | Story or requested operation is outside scope |
| 422 | `invalid_author_token` | Invalid label or unsupported lifetime |
| 422 | `author_token_limit` | Twenty active tokens already exist |
| 404 | `author_token_missing` | Revocation target does not belong to this story |

Source tests cover read/edit/readback, revision conflicts, wrong-story denial,
expiry, revocation, ownership changes, suspended issuers, and blocked privileged
operations. Those tests do not substitute for confirming deployment or a
completed OAuth connection in a particular ChatGPT client.
