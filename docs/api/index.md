# External APIs and MCP

Use the native **v5 API** for v5 authoring and the **authoring MCP** for an AI
editor. Both work with the same story records. Story IDs select records;
authentication and story permissions still determine access.

- [Native v5 HTTP contract](./native-v5): exact routes, envelopes and limits.
- [Native resource catalog](./native-resources): every declared table, key,
  column, nullability and default.
- [Authoring MCP](./mcp): discovered tools, schemas, source readback and wiki.
- [Native Wiki API](./story-wiki): normal v5 authentication, file CRUD,
  previews, history and polling.
- [Private wiki and memory](../guide/story-wiki): human editing, AI continuity,
  persistent references, revisions, history and REST access.
- [Test the draft through MCP](./test-player): source-implemented simulated
  reading, choices and state checks; production rollout pending.
- [Authoring recipes](./authoring-v5): reader choices, remembered facts,
  automatic branches, reusable scenes and validation.
- [Collections](./collections): shared artwork, contextual tags, audio clip
  collections, ordered playlists and attachment fields.
- [Script decorators](./decorators): write and retrieve source associated with
  a resource; execution belongs to the consuming engine.
- [Native preview and reading](./preview): validate a draft and read an edition.
- [Author tokens](./author-tokens) and [authentication](./authentication).
- [Concurrency and retries](./concurrency) and [errors](./errors).

The main website serves native routes at `https://nonlinearstory.com/v5/`.
The API hostname serves the corresponding `/v5/` routes where deployed.
The live MCP endpoint is `https://nonlinearstory.com/mcp`; see its
[connection guide](./mcp). OAuth discovery is verified; an authenticated
production authoring session remains a separate check.

## Start with the authoring model

A payload is a reusable resource. A placement connects it to a parent and
position. For example, `content` defines a page while `panel` stores its body;
`containment_record` places it in a `containment_node`. Moving a placement
preserves the payload identity. Native table names are singular, not the
whole-document collection names used by earlier adapters.

Read schema and records, submit a bounded patch with the revisions just read,
then read back the result. Saving a draft is separate from publishing it.

## Download contracts

- [Native v5 TypeScript declarations](/specifications/native-v5.d.ts)
- [Native v5 resource catalog](/specifications/native-v5-resources.json)
- [Exact MCP input/output JSON Schemas](/specifications/mcp-tools.json)
- [MCP examples](/specifications/mcp.examples.json)

## Compatibility APIs

The retained [controller endpoint reference](./endpoints) documents the older
`/studio-api/` and resource-controller surfaces. Its `http-main` snapshot has
v5 document markers but is **not** the dedicated native `/v5/` API. The
`http-compatible` snapshot describes the older document protocol 2 baseline.
Use them only for a client that deliberately targets those adapters. A JSON
body for one surface is not a body for another. See [versioning](./versioning).

[Custom player tutorial](./choose-your-own-player) uses the supported public
reading gateway; it does not grant authoring access or expose a player secret.
