# External API reference

Use **`https://api.nonlinearstory.com`** for external HTTP requests. Append the
paths documented here, for example `/studio-api/stories/{story_id}`. Studio
uses the same paths through `https://nonlinearstory.com` to keep its browser
session on the signed-in origin. The hostname itself grants no access.

This reference documents external story authoring, editions, media, draft
preview, and published-player requests. Internal system APIs and socket
contracts are excluded. External clients do not need Socket.IO.

## Start here

- [Endpoint contracts](./endpoints): methods, paths, parameters, native JSON
  bodies, response schemas, validation, permissions, and error conditions.
- [HTTP conventions and delivery](./http-contract): headers, limits,
  pagination, binary responses, and public-player behavior.
- [Authentication](./authentication): author sessions, player credentials,
  and the status of independent author authentication.
- [Concurrency and retries](./concurrency): story revisions, record versions,
  progress ETags, and uncertain writes.
- [Native schemas and compatibility](./versioning): source profiles and
  immutable editions; never mix schemas between versions.
- [Errors](./errors): the different error envelopes and recovery rules.

## Authoring and reading guides

- [Read and save stories](./stories)
- [Resource queries and native patches](./resources)
- [Preview and published reading](./preview)
- [Choose your own player](./choose-your-own-player): run and customize a
  small HTML, CSS, and JavaScript reader.
- [Player access policy](./player-access)
- [Published image and audio delivery](./media)
- [Author-token contract](./author-tokens)
- [Working with AI editors](./ai-editors)

## Authoring MCP v5

[The complete authoring MCP contract](./mcp) specifies all eight requested
tools: structural map, images, block reads, native block updates, soft deletion,
named edition snapshots, edition listing, and read-only flow previews.

It includes input/output schemas, version resolution, authorization, atomic
writes, revision checks, retries, limits, and error semantics. Block creation
and movement are documented as optional extensions, not assumed additions.
**The eight core tools are implemented; deployment is not yet confirmed.** HTML and Markdown are
read-only preview outputs; updates use native structured JSON only.

## Downloadable specifications

- [Current source HTTP API — OpenAPI 3.1](/specifications/http-main.openapi.json)
- [Compatible source HTTP API — OpenAPI 3.1](/specifications/http-compatible.openapi.json)
- [Access, media, and author-token extensions — OpenAPI 3.1](/specifications/http-extensions.openapi.json)
- [MCP v5 tool input/output schemas](/specifications/mcp-tools.json)

The two HTTP specifications identify exact source commits. They describe
source contracts, not a claim that every development route is deployed.
[Versioning](./versioning) explains the hosted baseline and deployed media
extensions. Do not call newer development routes on the hosted service merely
because they appear in the current-source specification.
