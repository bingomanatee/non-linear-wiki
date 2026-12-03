# Authoring MCP

**Version 5.0.0: eight core tools implemented for universal containment v5;
production deployment pending.** This page specifies the external editing
contract. The implementation includes story-scoped author tokens and a ChatGPT
OAuth connection flow. Do not assume a public MCP URL is running yet.
[Download all tool input and output JSON Schemas](/specifications/mcp-tools.json).
Creation and movement remain separately identified optional extensions.

The server exposes a small tool interface over authenticated HTTPS using the
standard MCP SDK. Application Socket.IO connections are not required. ChatGPT,
Codex, or another compatible client can use the same service. A tool must use
supported application services; it receives no database, schema, shell, or
administration capability.

OAuth uses public dynamic client registration and authorization-code flow with
S256 PKCE. Access is bound to this MCP resource and the source story token.
Scopes are `story:read`, `story:edit`, and `edition:capture`. Expiry or revocation
of the source token disconnects derived OAuth access. Refresh tokens are not
issued; reconnect after expiry. Named unpublished snapshots are permitted;
publication and numbered HTTP edition capture remain forbidden to bearer users.

## Author workflow

1. Create an author token in the story's Access tab. Configure it in an
   editor's HTTP authentication settings, or enter it on the Non Linear OAuth
   consent page when connecting ChatGPT. Never paste it into tool arguments.
2. Supply a story ID and inspect its structural map, defaulting to live.
3. Explicitly read `editing` before modifying the working draft.
4. Fetch selected block contents and, only when needed, selected images.
5. Submit native JSON changes against the revisions just read.
6. Read the saved records and a flow preview to check the result.
7. Optionally capture a named, immutable edition as a checkpoint.

Saving edits does not publish them or change the live edition. Choosing live
for reads never grants permission to change that edition.

## Wire protocol

The implementation uses the standard MCP SDK with Streamable HTTP, not
application Socket.IO. Initialization negotiates the protocol; clients discover
tools through `tools/list` and invoke them through `tools/call`. Credentials
stay in HTTP authentication headers. The SDK handles session/protocol headers
and JSON or event-stream replies. See the official [transport
specification](https://modelcontextprotocol.io/specification/2025-11-25/basic/transports)
and [tool contract](https://modelcontextprotocol.io/specification/2025-11-25/server/tools).

The per-tool examples below show `input` and `output` data. On the wire, wrap
input in `params.arguments` and return output in `result.structuredContent`:

```ts
interface ToolCall<Arguments> {
  jsonrpc: '2.0';
  id: number | string;
  method: 'tools/call';
  params: { name: string; arguments: Arguments };
}
interface ToolReply<Output> {
  jsonrpc: '2.0';
  id: number | string;
  result: {
    content: { type: 'text'; text: string }[];
    structuredContent: Output;
    isError?: boolean;
  };
}
```

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "list_editions",
    "arguments": {
      "story_id": "00000000-0000-4000-8000-000000000001"
    }
  }
}
```

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "result": {
    "content": [
      { "type": "text", "text": "No captured editions exist yet." }
    ],
    "structuredContent": {
      "story_id": "00000000-0000-4000-8000-000000000001",
      "live_edition_id": null,
      "editing_revision": 42,
      "editions": [],
      "next_cursor": null
    },
    "isError": false
  }
}
```

The standard recommends also serializing structured output as text for older
clients. If the implementation provides both, count both toward its wire-size
budget and verify that the target client does not unnecessarily duplicate them
in model context. Tool annotations are hints, never authorization checks.

## Authentication and authorization

Credentials belong in the transport's authentication system, never in tool
arguments, example URLs, story text, or a shared chat. For a hosted ChatGPT MCP
connection, the intended integration is OAuth authorization-code with PKCE and
explicit story consent. That consent authorizes the authoring tool; it is
unrelated to anonymous readers using a player.

The MCP server must verify its own token's issuer, audience, expiry, scope, and
revocation before every call. Current story ownership and account permissions
still apply. The supported scopes are `story:read`, `story:edit`, and
`edition:capture`, each restricted to explicitly authorized stories. A reader
or player credential cannot authorize editing. An author token cannot create
another story token or authorize publication.

The OAuth connection flow is implemented and tested with the MCP. Deployment
and a completed connection in an external client remain separate checks.
Do not forward a token to a service that has not validated its audience.

## Shared fields

| Field | Contract |
| --- | --- |
| `story_id` | Required UUID; authorization is checked independently |
| `version` | `live`, `editing`, or an immutable edition UUID; defaults to `live` |
| `ids` | One UUID or an array of 1–50 distinct UUIDs |
| `base_revision` | Positive integer identifying the editing draft just read |
| `expected_revision` | Positive integer for the specific native resource |
| `request_id` | Unique nonempty string, at most 128 characters, for a mutation |
| `cursor` | Opaque continuation, at most 2,048 characters; never construct one |

All reads report `story_id`, `schema_profile`, and `resolved_version`:

```json
{
  "requested": "live",
  "edition_id": "00000000-0000-4000-8000-000000000010",
  "editing_revision": null
}
```

An editing read instead reports `edition_id: null` and its actual editing
revision. That revision is pinned for the whole response. A live read resolves
live once per call; subsequent requests should use its returned edition UUID
when they must read the same publication. No eligible live edition means
`live_edition_missing`, not an automatic fallback to unpublished edits.

Version 5 uses `studio-containment-v5`, with native document
`schema_version: 5` and `containment_version: 5`. Its isolated content database
is `nonlinear_v5_story`. Existing schema 3 imports preserve all identities and
content while changing only those markers. Historical schema 1/2 imports keep
their explicit legacy conversion. Production v4 and the existing local v3
database remain separate; neither is silently rewritten by this API.
Unsupported or mixed profiles fail before mutation. Native record models are
included in the schema download. See [versioning](./versioning).

## 1. `get_story_structure`

<!-- generated-mcp:get_story_structure -->
```ts
export interface GetStoryStructureInput {
  story_id: string;
  version?: ("live" | "editing") | string;
}

export interface GetStoryStructureOutput {
  story_id: string;
  resolved_version: {
    requested: ("live" | "editing") | string;
    edition_id: string | null;
    editing_revision: number | null;
  };
  schema_profile: "studio-containment-v5";
  root: StoryStructureItem;
  editing_revision: number;
  node_count: number;
}
```

**JSON use case:** Inspect the live story map without downloading prose or images.

```json
{
  "input": {
    "story_id": "00000000-0000-4000-8000-000000000001"
  },
  "output": {
    "story_id": "00000000-0000-4000-8000-000000000001",
    "resolved_version": {
      "requested": "live",
      "edition_id": "00000000-0000-4000-8000-000000000010",
      "editing_revision": null
    },
    "schema_profile": "studio-containment-v5",
    "editing_revision": 42,
    "node_count": 2,
    "root": {
      "id": "00000000-0000-4000-8000-000000000002",
      "kind": "root",
      "name": "main",
      "title": "Main",
      "parent_id": null,
      "placement_id": null,
      "position": 0,
      "content_id": null,
      "jumps": [],
      "children": [
        {
          "id": "00000000-0000-4000-8000-000000000003",
          "kind": "sequence",
          "name": "arrival",
          "title": "Arrival",
          "parent_id": "00000000-0000-4000-8000-000000000002",
          "placement_id": "00000000-0000-4000-8000-000000000020",
          "position": 0,
          "content_id": null,
          "jumps": [],
          "children": []
        }
      ]
    }
  }
}
```

Full [input types](/specifications/mcp-get_story_structure-input.d.ts) · [output types](/specifications/mcp-get_story_structure-output.d.ts).
<!-- /generated-mcp:get_story_structure -->

































































**Input:** `story_id`; optional `version`.

Flow item `id` identifies its native node for `preview_flow`.
`placement_id` identifies the containment occurrence for `get_blocks`, updates,
and record-target jump resolution. The root has `placement_id: null`. Content
item IDs already identify their placement. Names are labels; IDs identify
content. Capture accepts a unique name without reserving “Edition N.” Renaming
an existing immutable snapshot is outside the eight-tool contract.

**Output:** the root tree; `node_count`; the current `editing_revision`; and the
shared version fields. Each tree item has `id`, `kind`, `name`, `title`,
`parent_id`, `position`, nullable `content_id`, `children`, and `jumps`.
Each jump contains `reference_id`, `target_id`, `target_type` (`node` or
`record`), and `resolved`.

Return every structural placement in deterministic story order. Expand
containment only; jump destinations are references, not recursively duplicated
subtrees. Shared content may have multiple placements with different placement
IDs and the same content ID. Main is simply the root, not a special second
copy of its children. Deleted placements are excluded.

Exclude prose, statements, descriptions, image bytes, image URLs, rich text,
and styling. Titles and names remain because they are navigation labels.
Unresolved jumps are marked `resolved: false`, never invented or silently
removed. Reject a structural cycle as invalid source content.

This tool returns the entire map. If it exceeds the proposed 20,000-item or
1 MiB UTF-8 JSON budget, return `structure_too_large` with counts. Do not
silently provide a partial tree labeled complete.

## 2. `get_images`

<!-- generated-mcp:get_images -->
```ts
export interface GetImagesInput {
  story_id: string;
  version?: ("live" | "editing") | string;
  ids: string | string[];
  rendition?: "thumbnail" | "display" | "source";
}

export interface GetImagesOutput {
  story_id: string;
  resolved_version: {
    requested: ("live" | "editing") | string;
    edition_id: string | null;
    editing_revision: number | null;
  };
  schema_profile: "studio-containment-v5";
  /**
   * @maxItems 50
   */
  images: ImageMetadata[];
}
```

**JSON use case:** Inspect one display image from the live edition.

```json
{
  "input": {
    "story_id": "00000000-0000-4000-8000-000000000001",
    "ids": "00000000-0000-4000-8000-000000000030",
    "rendition": "display"
  },
  "output": {
    "story_id": "00000000-0000-4000-8000-000000000001",
    "resolved_version": {
      "requested": "live",
      "edition_id": "00000000-0000-4000-8000-000000000010",
      "editing_revision": null
    },
    "schema_profile": "studio-containment-v5",
    "images": [
      {
        "id": "00000000-0000-4000-8000-000000000030",
        "status": "found",
        "content_type": "image/webp",
        "width": 960,
        "height": 640,
        "byte_size": 84210,
        "url": "https://media.example.invalid/display.webp",
        "expires_at": "2026-12-02T20:05:00.000Z",
        "sha256": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
      }
    ]
  }
}
```

Full [input types](/specifications/mcp-get_images-input.d.ts) · [output types](/specifications/mcp-get_images-output.d.ts).
<!-- /generated-mcp:get_images -->

































































**Input:** `story_id`, `ids`; optional `version` and `rendition`
(`thumbnail`, `display`, or `source`; default `display`).

**Output:** an `images` array in requested order and shared version fields.
Each item contains `id` and `status`. A found item also contains `content_type`,
`width`, `height`, `byte_size`, `url`, `expires_at`, and `sha256`. A missing
item contains only its ID and `not_found` status.

Return metadata and a short-lived, authorized delivery URL, never embedded
base64. Thumbnail and display renditions should be bounded; request `source`
explicitly when original dimensions matter. The proposed URL lifetime is five
minutes. URLs must not carry a reusable authoring credential. Renewal repeats
this tool call with the same pinned edition.

If a client supports image display, it may retrieve the authorized rendition
for visual inspection. Merely browsing the map or reading blocks must not
retrieve image bytes. Existing publicly delivered content cannot be made
uncopyable by an expiring URL.

## 3. `get_blocks`

<!-- generated-mcp:get_blocks -->
```ts
export interface GetBlocksInput {
  story_id: string;
  version?: ("live" | "editing") | string;
  ids: string | string[];
  cursor?: string;
}

export interface GetBlocksOutput {
  story_id: string;
  resolved_version: {
    requested: ("live" | "editing") | string;
    edition_id: string | null;
    editing_revision: number | null;
  };
  schema_profile: "studio-containment-v5";
  /**
   * @maxItems 50
   */
  blocks: BlockContent[];
}
```

**JSON use case:** Read a conversation block from current edits.

```json
{
  "input": {
    "story_id": "00000000-0000-4000-8000-000000000001",
    "version": "editing",
    "ids": [
      "00000000-0000-4000-8000-000000000020"
    ]
  },
  "output": {
    "story_id": "00000000-0000-4000-8000-000000000001",
    "resolved_version": {
      "requested": "editing",
      "edition_id": null,
      "editing_revision": 42
    },
    "schema_profile": "studio-containment-v5",
    "blocks": [
      {
        "block_id": "00000000-0000-4000-8000-000000000020",
        "status": "found",
        "resources": [
          {
            "resource_type": "conversations",
            "resource_id": "00000000-0000-4000-8000-000000000021",
            "revision": 7,
            "data": {
              "id": "00000000-0000-4000-8000-000000000021",
              "title": "Arrival",
              "statements": [
                {
                  "id": "00000000-0000-4000-8000-000000000022",
                  "person_id": "00000000-0000-4000-8000-000000000023",
                  "text": "{\"root\":{\"type\":\"root\",\"version\":1,\"format\":\"\",\"indent\":0,\"direction\":null,\"children\":[{\"type\":\"paragraph\",\"version\":1,\"format\":\"\",\"indent\":0,\"direction\":null,\"textFormat\":0,\"textStyle\":\"\",\"children\":[{\"type\":\"text\",\"version\":1,\"text\":\"Welcome to the valley.\",\"detail\":0,\"format\":0,\"mode\":\"normal\",\"style\":\"\"}]}]}}"
                }
              ]
            },
            "omitted_fields": [],
            "complete": true
          }
        ],
        "image_ids": [],
        "next_cursor": null
      }
    ]
  }
}
```

Full [input types](/specifications/mcp-get_blocks-input.d.ts) · [output types](/specifications/mcp-get_blocks-output.d.ts).
<!-- /generated-mcp:get_blocks -->

































































**Input:** `story_id`, `ids`; optional `version` and `cursor`.

**Output:** a `blocks` array in requested order and shared version fields.
Each found item identifies the placement as `block_id`, contains native
`resources`, an `image_ids` array, and nullable `next_cursor`. A resource has
`resource_type`, `resource_id`, `revision`, `data`, `omitted_fields`, and
`complete`.

A block ID identifies its placement; a content or conversation ID identifies
its payload. They must not be treated as interchangeable. Retrieve the native
content and its linked conversation records, subject to the response budget.
Do not force a second request merely to discover which conversation a block
contains. Report shared payload identities so callers understand that changing
one shared conversation may affect more than one placement.

Exclude image bytes and inline image data from ordinary responses. Name every
omitted field, set `complete: false` for a projection, and expose image IDs for
`get_images`. A projection is never a valid replacement document. Long linked
conversations continue through an opaque cursor pinned to the same revision;
if editing changed, return `revision_conflict` rather than mix revisions.

Missing IDs produce `not_found` items after story authorization. An invalid
story authorization fails the call without revealing individual record
existence. The proposed output cap is 256 KiB per call.

## 4. `update_blocks`

<!-- generated-mcp:update_blocks -->
```ts
export interface UpdateBlocksInput {
  story_id: string;
  base_revision: number;
  request_id: string;
  /**
   * @minItems 1
   * @maxItems 50
   */
  updates: NativeBlockUpdate[];
}

export interface UpdateBlocksOutput {
  story_id: string;
  editing_revision: number;
  request_id: string;
  updated_ids: string[];
  deleted_ids: string[];
  affected_block_ids: string[];
  warnings: {
    code: string;
    message: string;
    block_id?: string;
    field?: string;
  }[];
}
```

**JSON use case:** Rename the conversation without replacing it.

```json
{
  "input": {
    "story_id": "00000000-0000-4000-8000-000000000001",
    "base_revision": 42,
    "request_id": "edit-arrival-001",
    "updates": [
      {
        "block_id": "00000000-0000-4000-8000-000000000020",
        "resource_type": "conversations",
        "resource_id": "00000000-0000-4000-8000-000000000021",
        "expected_revision": 7,
        "set": {
          "title": "Arrival at the valley"
        }
      }
    ]
  },
  "output": {
    "story_id": "00000000-0000-4000-8000-000000000001",
    "editing_revision": 43,
    "request_id": "edit-arrival-001",
    "updated_ids": [
      "00000000-0000-4000-8000-000000000020"
    ],
    "deleted_ids": [],
    "affected_block_ids": [
      "00000000-0000-4000-8000-000000000020"
    ],
    "warnings": []
  }
}
```

Full [input types](/specifications/mcp-update_blocks-input.d.ts) · [output types](/specifications/mcp-update_blocks-output.d.ts).
<!-- /generated-mcp:update_blocks -->

































































**Input:** `story_id`, `base_revision`, `request_id`, and `updates` (1–50).
Each update contains `block_id`, `resource_type`, `resource_id`,
`expected_revision`, and a nonempty `set` object and/or `unset` list.

**Output:** `story_id`, new `editing_revision`, `request_id`, `updated_ids`,
`deleted_ids` (empty for this tool), `affected_block_ids`, and `warnings`.

The target is always editing. There is no edition or version parameter; reject
one rather than ignore it. Supported resource types are
`contents`, `pages`, `conversations`, `references`, `containment_nodes`, and
`containment_records`. Fields and nested values follow their native JSON
schemas. `unset` names optional top-level native fields; required fields cannot
be removed. Arrays are native arrays, not Markdown or HTML fragments.

Protect identity, ownership, revision, schema-version, and publication fields.
Validate all changed fields, relationships, references, and the resulting
records before committing the batch. IDs must belong to the authorized story
and requested block's dependency set. A block ID is not authority to patch an
arbitrary record. Report every placement affected by a shared payload change.

The batch is atomic: any stale revision, missing resource, invalid field, or
invalid reference rejects the entire batch. No unrelated content is replaced.
The proposed request budget is 256 KiB; larger work is divided into deliberate
batches, each based on the preceding confirmed revision.

## 5. `delete_blocks`

<!-- generated-mcp:delete_blocks -->
```ts
export interface DeleteBlocksInput {
  story_id: string;
  base_revision: number;
  request_id: string;
  /**
   * @minItems 1
   * @maxItems 50
   */
  blocks: {
    id: string;
    expected_revision: number;
  }[];
}

export interface DeleteBlocksOutput {
  story_id: string;
  editing_revision: number;
  request_id: string;
  updated_ids: string[];
  deleted_ids: string[];
  affected_block_ids: string[];
  warnings: {
    code: string;
    message: string;
    block_id?: string;
    field?: string;
  }[];
}
```

**JSON use case:** Soft-delete an unreferenced draft block.

```json
{
  "input": {
    "story_id": "00000000-0000-4000-8000-000000000001",
    "base_revision": 42,
    "request_id": "edit-arrival-001",
    "blocks": [
      {
        "id": "00000000-0000-4000-8000-000000000020",
        "expected_revision": 7
      }
    ]
  },
  "output": {
    "story_id": "00000000-0000-4000-8000-000000000001",
    "editing_revision": 43,
    "request_id": "edit-arrival-001",
    "updated_ids": [],
    "deleted_ids": [
      "00000000-0000-4000-8000-000000000020"
    ],
    "affected_block_ids": [
      "00000000-0000-4000-8000-000000000020"
    ],
    "warnings": []
  }
}
```

Full [input types](/specifications/mcp-delete_blocks-input.d.ts) · [output types](/specifications/mcp-delete_blocks-output.d.ts).
<!-- /generated-mcp:delete_blocks -->

































































**Input:** `story_id`, `base_revision`, `request_id`, and `blocks` (1–50), each
with `id` and `expected_revision`.

**Output:** the same mutation receipt as updates, with `deleted_ids` populated.

Soft-delete editing placements only. Preserve immutable editions and journal
history. Do not cascade into shared conversations, images, or other payloads.
Reject deleting the story root. Reject a batch that leaves surviving jumps or
required containment references dangling; the author must retarget or remove
those references explicitly first. Duplicate IDs are invalid.

A retry with the same request ID returns the original receipt. Deleting an
already-deleted ID with a new request is a conflict or missing-content error,
not an undocumented successful second deletion. Restoration is outside the
eight-tool core and must not be implemented through direct database edits.

## 6. `create_branch_edition`

<!-- generated-mcp:create_branch_edition -->
```ts
export interface CreateBranchEditionInput {
  story_id: string;
  base_revision: number;
  request_id: string;
  name: string;
}

export interface CreateBranchEditionOutput {
  story_id: string;
  edition: EditionSummary;
  request_id: string;
}
```

**JSON use case:** Capture a named checkpoint server-side.

```json
{
  "input": {
    "story_id": "00000000-0000-4000-8000-000000000001",
    "base_revision": 42,
    "request_id": "edit-arrival-001",
    "name": "Before the arrival revision"
  },
  "output": {
    "story_id": "00000000-0000-4000-8000-000000000001",
    "request_id": "edit-arrival-001",
    "edition": {
      "id": "00000000-0000-4000-8000-000000000010",
      "name": "Before the arrival revision",
      "created_at": "2026-12-02T20:00:00.000Z",
      "source_editing_revision": 42,
      "state": "unpublished",
      "publication_status": "unpublished"
    }
  }
}
```

Full [input types](/specifications/mcp-create_branch_edition-input.d.ts) · [output types](/specifications/mcp-create_branch_edition-output.d.ts).
<!-- /generated-mcp:create_branch_edition -->

































































**Input:** `story_id`, `base_revision`, `request_id`, and `name`.

**Output:** `story_id`, `request_id`, and the new `edition` summary, including its
`id`, normalized name, creation timestamp, source editing revision, `state`,
and `publication_status`.

“Branch edition” means a **named immutable snapshot of the
current editing revision**, not another independently editable workspace.
That definition preserves the requirement that all edits target editing.
Capture happens server-side; the client does not download and re-upload the
story. It does not change editing, publish anything, or move live.

Names are trimmed and normalized to Unicode NFC, 1–100 characters, with no
control characters. Uniqueness is case-insensitive within one story, including
past editions. Reject collisions with `duplicate_name`; do not silently append
a suffix. A different naming or independently editable branch model would be
a separate product decision, not an implied feature of this tool.

Check the expected editing revision inside the capture transaction. Reusing
the same request ID with identical input returns the same edition ID.

## 7. `list_editions`

<!-- generated-mcp:list_editions -->
```ts
export interface ListEditionsInput {
  story_id: string;
  cursor?: string;
  limit?: number;
}

export interface ListEditionsOutput {
  story_id: string;
  live_edition_id: string | null;
  editing_revision: number;
  /**
   * @maxItems 100
   */
  editions: EditionSummary[];
  next_cursor: string | null;
}
```

**JSON use case:** Find the live edition and an unpublished checkpoint.

```json
{
  "input": {
    "story_id": "00000000-0000-4000-8000-000000000001",
    "limit": 25
  },
  "output": {
    "story_id": "00000000-0000-4000-8000-000000000001",
    "live_edition_id": "00000000-0000-4000-8000-000000000011",
    "editing_revision": 42,
    "next_cursor": null,
    "editions": [
      {
        "id": "00000000-0000-4000-8000-000000000010",
        "name": "Before the arrival revision",
        "created_at": "2026-12-02T20:00:00.000Z",
        "source_editing_revision": 42,
        "state": "unpublished",
        "publication_status": "unpublished"
      },
      {
        "id": "00000000-0000-4000-8000-000000000011",
        "name": "First publication",
        "created_at": "2026-12-02T20:00:00.000Z",
        "source_editing_revision": 35,
        "state": "live",
        "publication_status": "published"
      }
    ]
  }
}
```

Full [input types](/specifications/mcp-list_editions-input.d.ts) · [output types](/specifications/mcp-list_editions-output.d.ts).
<!-- /generated-mcp:list_editions -->

































































**Input:** `story_id`; optional opaque `cursor` and `limit` (1–100, default 25).

**Output:** `story_id`, `live_edition_id` (nullable), `editing_revision`, ordered
`editions`, and nullable `next_cursor`.

Each edition summary contains `id`, `name`, `created_at`, nullable
`source_editing_revision`, `state`, and `publication_status`.

- `live`: the edition selected by the current public-reading resolver.
- `unpublished`: an immutable edition that has never become live.
- `past`: a formerly live edition, including superseded or withdrawn editions.

`publication_status` separately records `unpublished`, `published`, or
`withdrawn`, so “past” does not incorrectly imply “still publicly accessible.”
Editing is reported separately because it is mutable and is not an edition.
Order by creation time descending, then ID for a stable tie-breaker. Bind the
cursor to the authorized story and listing snapshot.

These normalized classifications are proposed MCP output. Existing native
edition statuses and review transitions remain documented in the HTTP
reference; the MCP must not pretend those fields already have this shape.

## 8. `preview_flow`

<!-- generated-mcp:preview_flow -->
```ts
export interface PreviewFlowInput {
  story_id: string;
  version?: ("live" | "editing") | string;
  flow_id: string;
  format?: "markdown" | "html";
  include_ids?: boolean;
  cursor?: string;
  max_characters?: number;
}

export interface PreviewFlowOutput {
  story_id: string;
  resolved_version: {
    requested: ("live" | "editing") | string;
    edition_id: string | null;
    editing_revision: number | null;
  };
  schema_profile: "studio-containment-v5";
  flow_id: string;
  format: "markdown" | "html";
  content: string;
  next_cursor: string | null;
  truncated: boolean;
  warnings: {
    code: string;
    message: string;
    block_id?: string;
    field?: string;
  }[];
}
```

**JSON use case:** Review one editing flow with block identifiers.

```json
{
  "input": {
    "story_id": "00000000-0000-4000-8000-000000000001",
    "version": "editing",
    "flow_id": "00000000-0000-4000-8000-000000000003",
    "format": "markdown",
    "include_ids": true
  },
  "output": {
    "story_id": "00000000-0000-4000-8000-000000000001",
    "resolved_version": {
      "requested": "editing",
      "edition_id": null,
      "editing_revision": 42
    },
    "schema_profile": "studio-containment-v5",
    "flow_id": "00000000-0000-4000-8000-000000000003",
    "format": "markdown",
    "content": "```text\nid: 00000000-0000-4000-8000-000000000020\n```\n\nWelcome to the valley.",
    "next_cursor": null,
    "truncated": false,
    "warnings": []
  }
}
```

Full [input types](/specifications/mcp-preview_flow-input.d.ts) · [output types](/specifications/mcp-preview_flow-output.d.ts).
<!-- /generated-mcp:preview_flow -->

































































**Input:** `story_id`, `flow_id`; optional `version`, `format` (`markdown` or
`html`, default `markdown`), `include_ids` (default false), `cursor`, and
`max_characters` (1,000–20,000, default 10,000).

**Output:** shared version fields, `flow_id`, `format`, `content`, nullable
`next_cursor`, `truncated`, and `warnings`.

Render one flow's readable text in flow order, expanding linked conversations
within the budget. Show speaker names, choice labels, and jump destination
labels. Represent conditions and actions as explanatory labels; do not execute
them, select choices, advance progress, change facts, or simulate a complete
player. Describe a nested flow with its title and ID rather than recursively
expanding the entire story. Omit image bytes.

With `include_ids: true`, Markdown places a fenced identifier before **every**
block:

````markdown
```text
id: 00000000-0000-4000-8000-000000000020
```

A readable passage follows.
````

HTML uses `data-block-id` on each block wrapper. Escape author text; emit no
scripts, forms, event handlers, unsafe links, or executable embedded HTML.
Pagination must stop between blocks where possible. For an oversized single
conversation, identify a continued block explicitly and preserve its ID.
`truncated: true` requires a continuation cursor; do not silently drop text.

**HTML and Markdown are read-only projections.** No tool accepts either as an
update format. A serialized native rich-text JSON field stays native JSON
when edited; preview text is never parsed back into it.

Page prose is a separate native `pages` resource: `resource_id` is the panel's
content UUID and `set` can contain `page_text` and/or `page_document`.
`contents` holds its structural metadata and options, not those body fields.
The MCP patch schemas enforce this distinction. Serialized rich-text JSON
remains native JSON; no HTML or Markdown conversion occurs.

## Mutation retries, conflicts, and errors

A mutation request ID is scoped to author, story, and tool. Store a canonical
request hash and the receipt for 24 hours. An identical retry returns
the receipt; a different body using that ID returns `request_id_conflict`.
Validate authorization again on retries. A network timeout is not proof that a
write failed, so do not retry with a new ID blindly.

`revision_conflict` can include bounded editing/resource revision details when
known. It never dumps the whole story. Re-read affected records, reconcile the
author's intent, and submit a deliberate new change. Never replace an expected
revision merely to force an old edit through.

Malformed MCP envelopes use standard JSON-RPC errors. Application failures
return `isError: true` and a JSON error payload serialized in a text content
item. They omit `structuredContent`: that field is reserved for successful
results matching the tool's output schema. HTTP error envelopes are separate.

```ts
interface ToolFailure {
  isError: true;
  content: { type: 'text'; text: string }[];
}
interface ToolErrorPayload {
  error: {
    code: string;
    details?: {
      block_id?: string;
      resource_id?: string;
      editing_revision?: number;
      revision?: number;
      node_count?: number;
      byte_size?: number;
    };
  };
}
```

```json
{
  "isError": true,
  "content": [
    {
      "type": "text",
      "text": "{\"error\":{\"code\":\"revision_conflict\"}}"
    }
  ]
}
```

| Code | Meaning and caller action |
| --- | --- |
| `invalid_request` | Invalid fields, duplicate IDs, or an invalid cursor; correct input |
| `unauthenticated` | Missing, expired, or revoked credential; reconnect |
| `forbidden` | Story or operation not authorized; stop |
| `story_not_found` | Story unavailable to this author; check the ID |
| `edition_not_found` | Edition absent or outside this story |
| `live_edition_missing` | No eligible live edition; select editing explicitly if authorized |
| `content_not_found` | Requested editing target no longer exists |
| `revision_conflict` | Re-read and reconcile affected native records |
| `request_id_conflict` | Same request ID used for different input |
| `edition_immutable` | A mutation attempted to target an edition |
| `invalid_native_content` | Native JSON failed field or model validation |
| `invalid_reference` | Cross-story, dangling, cyclic, or incompatible reference |
| `duplicate_name` | Named edition already exists |
| `structure_too_large` | Complete map exceeds its advertised budget |
| `response_too_large` | Cannot produce a bounded response; narrow the request |
| `rate_limited` | Wait before retrying; do not parallelize retries |
| `temporarily_unavailable` | Service failed; preserve the pending edit |
| `unsupported_schema` | This MCP cannot safely handle the story's native profile |

Error messages must not contain credentials, database details, or another
story's content. Only explicitly allowlisted identifiers and numeric details are returned.

## Recommended extensions, outside the eight-tool core

`create_blocks` takes the mutation fields plus 1–50 native block creations.
Each has a unique `client_ref`, destination `parent_id`, optional `before_id`,
a native `content` object, and optional native `conversation`. The server
assigns new top-level identity fields and returns the client-reference →
block/content ID mapping. Validate all references and commit atomically.

`move_blocks` takes mutation fields plus 1–50 moves, each containing
`block_id`, `expected_revision`, `parent_id`, and nullable `before_id`.
`before_id: null` appends. A non-null anchor must be a surviving member of the
destination. Preserve relative order for items moved together. Reject cycles,
duplicate moves, incompatible parent kinds, and stale destinations atomically.

These extensions allow new writing and restructuring. They are fully described
in the downloadable schemas, but are **recommendations**, not additions
silently assumed approved or available.

## Proposed operating limits

| Resource | Draft limit |
| --- | --- |
| IDs or changes per batch | 50 distinct targets |
| Complete structure | 20,000 items and 1 MiB UTF-8 JSON |
| Block response or mutation input | 256 KiB UTF-8 JSON |
| Flow preview | At most 20,000 characters per response |
| Edition page | Default 25, maximum 100 summaries |
| Image URL | Five-minute lifetime; bytes fetched separately |
| Requests per author/story | 60 reads and 20 writes per minute |
| In-flight mutations | One per story from this client |
| Request-ID receipt retention | 24 hours |

These are proposed, testable defaults, not existing production guarantees.
The implementation should advertise its supported contract version and limits.
Enforce authorization before accessing caches. Cache immutable edition reads
by edition ID and schema version; key editing reads by revision. Never put
private author responses in a shared public cache.

## Implementation and acceptance checks

The current whole-document save route is not an acceptable hidden transport
for these tools. Implement server-side bounded native reads and patch batches;
do not route every tool call through a full story download/save or an LLM.
Snapshot creation can read server-side records without sending them through the
client or model. Media bytes remain a separate delivery path.

Before release, demonstrate:

1. A complete structural map contains IDs/titles/jumps but no prose or media.
2. Reading one block does not fetch the full story or inline image data.
3. Each native update changes only requested fields and reports shared effects.
4. Unauthorized stories, revoked credentials, and immutable targets are denied.
5. Stale or partly invalid batches leave every record unchanged.
6. A timed-out mutation can be retried without duplicate changes or editions.
7. Soft deletion preserves history and rejects dangling surviving jumps.
8. All versioned reads are internally consistent during concurrent publication.
9. HTML/Markdown previews cannot be submitted as content mutations.
10. The eight tools stay within payload/query budgets on a large story;
    extensions are tested separately before being enabled.

## Optional extension: `create_blocks`

<!-- generated-mcp:create_blocks -->
```ts
export interface CreateBlocksInput {
  story_id: string;
  base_revision: number;
  request_id: string;
  /**
   * @minItems 1
   * @maxItems 50
   */
  blocks: {
    client_ref: string;
    parent_id: string;
    before_id?: string | null;
    content: StudioContent;
    conversation?: Conversation;
  }[];
}

export interface CreateBlocksOutput {
  story_id: string;
  editing_revision: number;
  request_id: string;
  created: {
    client_ref: string;
    block_id: string;
    content_id: string;
  }[];
}
```

**JSON use case:** Optional extension: add one native page block.

```json
{
  "input": {
    "story_id": "00000000-0000-4000-8000-000000000001",
    "base_revision": 42,
    "request_id": "edit-arrival-001",
    "blocks": [
      {
        "client_ref": "arrival-page",
        "parent_id": "00000000-0000-4000-8000-000000000003",
        "before_id": null,
        "content": {
          "description": "",
          "kind": "panel",
          "name": "arrival",
          "title": "Arrival",
          "options": [],
          "page_document": "{\"root\":{\"type\":\"root\",\"version\":1,\"format\":\"\",\"indent\":0,\"direction\":null,\"children\":[{\"type\":\"paragraph\",\"version\":1,\"format\":\"\",\"indent\":0,\"direction\":null,\"textFormat\":0,\"textStyle\":\"\",\"children\":[{\"type\":\"text\",\"version\":1,\"text\":\"Welcome to the valley.\",\"detail\":0,\"format\":0,\"mode\":\"normal\",\"style\":\"\"}]}]}}"
        }
      }
    ]
  },
  "output": {
    "story_id": "00000000-0000-4000-8000-000000000001",
    "editing_revision": 43,
    "request_id": "edit-arrival-001",
    "created": [
      {
        "client_ref": "arrival-page",
        "block_id": "00000000-0000-4000-8000-000000000040",
        "content_id": "00000000-0000-4000-8000-000000000041"
      }
    ]
  }
}
```

Full [input types](/specifications/mcp-create_blocks-input.d.ts) · [output types](/specifications/mcp-create_blocks-output.d.ts).
<!-- /generated-mcp:create_blocks -->

































































## Optional extension: `move_blocks`

<!-- generated-mcp:move_blocks -->
```ts
export interface MoveBlocksInput {
  story_id: string;
  base_revision: number;
  request_id: string;
  /**
   * @minItems 1
   * @maxItems 50
   */
  moves: {
    block_id: string;
    expected_revision: number;
    parent_id: string;
    before_id: string | null;
  }[];
}

export interface MoveBlocksOutput {
  story_id: string;
  editing_revision: number;
  request_id: string;
  updated_ids: string[];
  deleted_ids: string[];
  affected_block_ids: string[];
  warnings: {
    code: string;
    message: string;
    block_id?: string;
    field?: string;
  }[];
}
```

**JSON use case:** Optional extension: append a block to another flow.

```json
{
  "input": {
    "story_id": "00000000-0000-4000-8000-000000000001",
    "base_revision": 42,
    "request_id": "edit-arrival-001",
    "moves": [
      {
        "block_id": "00000000-0000-4000-8000-000000000020",
        "expected_revision": 7,
        "parent_id": "00000000-0000-4000-8000-000000000004",
        "before_id": null
      }
    ]
  },
  "output": {
    "story_id": "00000000-0000-4000-8000-000000000001",
    "editing_revision": 43,
    "request_id": "edit-arrival-001",
    "updated_ids": [
      "00000000-0000-4000-8000-000000000020"
    ],
    "deleted_ids": [],
    "affected_block_ids": [
      "00000000-0000-4000-8000-000000000020"
    ],
    "warnings": []
  }
}
```

Full [input types](/specifications/mcp-move_blocks-input.d.ts) · [output types](/specifications/mcp-move_blocks-output.d.ts).
<!-- /generated-mcp:move_blocks -->
