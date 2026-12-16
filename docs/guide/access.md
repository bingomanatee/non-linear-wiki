# Access

Access is configured **per story**, not once for the entire author account.
It controls anonymous reading through approved players; it is not permission to
edit the story.

![The story Access tab](/screenshots/access.jpg)
<p class="screenshot-caption">Access settings with no credential displayed.</p>

## Unrestricted access

Unrestricted is the default. It keeps the story's normal public reading
behavior. This does not publish a private draft or override edition approval,
withdrawal, or maturity restrictions.

## Targeted access

Targeted reading requires a registered player's credential on requests for the
protected story. Add a player with a name and, optionally, its exact HTTPS
origin. Copy the generated credential while it is displayed, then hide it.
Only its hash is retained, so the original cannot be shown again.

Keep that credential in the player's backend. A browser player calls its own
backend, which proxies protected content. A browser redirect to a secret-bearing
URL would expose the credential and does not serve this purpose.

You can set up a player while the story is still unrestricted, verify its
backend, then switch to targeted access. Revoke a player to reject its future
requests. Previously downloaded content cannot be recalled.

## Reading and authoring are separate

A player credential does not grant story-editing permission. In native v5,
the story owner can create an expiring author token in Access, choose a
one-, eight- or twenty-four-hour lifetime, and revoke it. Its secret appears
once. Keep it in the MCP client's authentication settings, not story text.
See [author tokens](../api/author-tokens) and [MCP](../api/mcp).

Domain restrictions and CORS are supplementary controls. They do not prove that
a caller is the original browser player or stop another server making requests.

## Private wiki access

The same author token can open [the private story wiki](./story-wiki) for
human or AI editing. Its generated URL grants CRUD access to all wiki files;
keep it private. Revoking or expiring its source token disables that URL.
Memory survives expiry and is available after authorized sign-in again.
