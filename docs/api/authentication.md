# Authentication and permissions

A story ID selects a resource; it grants no permission. Authoring and published
reading use different credentials. All authorization remains on the server.

## Native v5 author sessions

Use `GET /v5/session` for the native v5 author identity. The signed-in
application cookie or a valid story-scoped author bearer token authorizes
native `/v5/` resource requests. Cookie writes require the configured browser
Origin. Bearer clients may omit Origin. See [native v5](./native-v5).

## Compatibility author sessions

The baseline authoring interfaces use the signed-in application's
`non_linear_session` cookie. A cookie-capable external client needs a legitimate
session; a same-origin Studio request uses its existing session. A specifically
privileged editor can have broader rights, but an ordinary author can edit only
their own stories. Some legacy ownership checks intentionally respond with 404
instead of revealing another author's story; native routes commonly use 403.

```ts
interface AuthorSessionResponse {
  user: { actions: string[]; id: string; name: string };
}
const response = await fetch('/studio-api/session', {
  credentials: 'same-origin',
});
if (!response.ok) throw new Error(`Session failed: ${response.status}`);
const session: AuthorSessionResponse = await response.json();
```

```json
{
  "user": {
    "actions": ["story_edit_own"],
    "id": "00000000-0000-4000-8000-000000000001",
    "name": "Example author"
  }
}
```

This browser example assumes a signed-in Studio context. It is not a login
method for an arbitrary third-party website. CORS governs browser-origin
access; it does not authenticate another server. Changing an actor, creator,
or user ID in JSON does not change the signed-in identity.

## Story author tokens

The [author-token contract](./author-tokens) documents the implemented
v5 source, issuance/revocation endpoints, exact request/response types, and its
connection/deployment status. Supported native requests use
`Authorization: Bearer <author-token>` on a deployment running the v5 authoring
service.

Author tokens are scoped to one story, expire, and are revocable. They do not
extend their own lifetime, issue other credentials, publish editions, change
player access, or grant server, database or deployment access. They can author
the native
`code` resource within their story: this is decorator source, not executable
server code or permission to run it. Do not assume they authenticate
older resource-service endpoints merely because those endpoints share a host.

## Published readers and players

An unrestricted eligible publication permits anonymous reading. The public
`/session` endpoint issues/recovers a `non_linear_reader` cookie and returns
`{user:{id}}`. Subsequent playback must use that returned reader ID and retain
the cookie. A supplied reader ID cannot impersonate another run.

Targeted stories additionally require the approved player backend's story
credential. The backend sends `Authorization: Bearer <player-credential>` and,
when the grant has a domain restriction, `X-Player-Origin` with that exact
configured HTTPS origin. This is a reading credential, never an author token.
Store it server-side. The browser receives responses from the player backend,
not its reusable upstream secret. See [player access](./player-access).

## MCP v5 connection

The [MCP v5 contract](./mcp) documents the implemented OAuth connection with
explicit story consent, authorization-code flow and S256 PKCE. Public dynamic
client registration does not grant story access. The public endpoint and
discovery are verified. Each external client
connection and authenticated production write still needs its own check. No
token is accepted inside ordinary
tool input.
Keep credentials in a client's secret/authentication configuration, not wiki
examples, shared chat, browser URLs, or Git.
