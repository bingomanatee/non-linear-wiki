# Native v5 HTTP contract

Use `/v5/` routes for native v5 authoring. Retained `/studio-api/` contracts
describe the compatibility surface. Read the [native resource catalog](./native-resources)
for the complete current field inventory, including collections and code.

These routes belong to `@non-linear/story-api-v5`, an authoring server for
existing authorized stories. They do not wrap the MCP or older editor APIs.
[Public TypeScript declarations](/specifications/native-v5.d.ts) name every supported native
row and identity, plus the request and response envelopes below.

Use actual IDs and current revisions in requests. The UUIDs and content here
are synthetic examples. Separate examples are not a script to execute against
an author's story.

## Authentication, transport and limits

Supply the existing application session cookie or
`Authorization: Bearer <author-token>`. Tokens are scoped to one story and
checked again for expiry, revocation, issuer status, ownership and editing
permission. The signed-in owner manages expiring story author tokens through the
[author-token routes](./author-tokens). Bearer tokens cannot manage grants.
There is no login or new-story creation endpoint in this authoring API.

Cookie-authenticated POST/PUT requests require an exact configured `Origin`.
Bearer clients may omit Origin. Every request also checks its Host and any
supplied Origin. Responses use no-store caching. No socket is needed.

| Limit | Value |
| --- | --- |
| JSON request | 1 MiB |
| JSON response | 2 MiB |
| Selected identities per query | 1–50 distinct complete identities |
| Query page | 1–100 rows; default 50 |
| Changes per batch | 1–100 |
| Request ID | Nonblank string, maximum 128 characters |
| Native JSON depth | Maximum 64 |
| JSON operations | Maximum 100 per operation kind and changed record |
| JSON path | 1–16 nonempty string segments; each at most 256 characters |
| Reads/writes | 240 reads and 60 change requests per actor per minute |
| Raw image upload | 5 MiB |
| Decoded image response | 8 MiB |

Read requests use one repeatable-read database snapshot. Mutations serialize
on the story, validate expected revisions and commit one transaction. They do
not fetch, replace or return a whole story document.

## GET `/v5/author-health` through the public gateway

The public gateway exposes author readiness at `/v5/author-health` and
player readiness at `/v5/player-health`. The author service itself uses
internal `/health`; do not request that path on the public website.
No author credential is required. Host/Origin checks still apply. This checks service readiness and a database query; it does not verify
every authoring permission or feature.

```ts
interface HealthResponse {
  api_version: 5;
  ready: true;
  service: 'story-api-v5';
}
```

```json
{ "api_version": 5, "ready": true, "service": "story-api-v5" }
```

## GET `/v5/stories`

A session lists stories allowed by its current editing actions. A story token
lists its single authorized story. Only stories with native v5 content appear.
The response is limited to 1,000 entries. It is a list of story summaries.

```ts
interface StoriesResponse {
  stories: { id: string; revision: number; title: string }[];
}
```

```json
{
  "stories": [
    {
      "id": "00000000-0000-4000-8000-000000000001",
      "revision": 12,
      "title": "Example story"
    }
  ]
}
```

## GET `/v5/stories/{story_id}`

Returns one native `story` row and its global revision. The row's identity uses
`id`, not `story_id`. This route does not return a `StudioDocument`, all child
records, a published edition, or an executable preview.

```ts
interface StoryResponse {
  record: NativeRecordEnvelope<'story'>;
  story_revision: number;
}
```

```json
{
  "story_revision": 12,
  "record": {
    "identity": { "id": "00000000-0000-4000-8000-000000000001" },
    "revision": 12,
    "complete": true,
    "omitted_fields": [],
    "data": {
      "id": "00000000-0000-4000-8000-000000000001",
      "name": "example_story",
      "description": "",
      "root_node_id": "00000000-0000-4000-8000-000000000002",
      "revision": 12,
      "title": "Example story",
      "state_initialized": false,
      "conversation_root_id": null,
      "inventory_control": null
    }
  }
}
```

## GET `/v5/stories/{story_id}/schema`

Returns the closed native resource registry, after story authorization.
Resources use singular native names. `key_fields` exclude the server-injected
`story_id`; composite and text keys are preserved. `story.id` must equal the
path's story ID. The declarations provide `NativeRecordMap` and
`NativeIdentityMap` for all resources.

```ts
interface NativeColumn {
  data_type: string;
  generated: boolean;
  generated_on_insert?: boolean;
  has_default: boolean;
  name: string;
  nullable: boolean;
  udt_name: string;
}
interface NativeResourceSchema {
  columns: NativeColumn[];
  json_fields: string[];
  key_fields: string[];
  table: NativeResource;
  writable_fields: string[];
}
interface SchemaResponse {
  api_version: 5;
  resources: { [R in NativeResource]: NativeResourceSchema };
}
```

For example, this native `panel` registry entry appears within `resources`:

```json
{
  "table": "panel",
  "key_fields": ["content_id"],
  "json_fields": ["document"],
  "writable_fields": ["kind", "document"],
  "columns": [
    {
      "name": "story_id",
      "nullable": false,
      "udt_name": "uuid",
      "data_type": "uuid",
      "has_default": false,
      "generated": false
    },
    {
      "name": "content_id",
      "nullable": false,
      "udt_name": "uuid",
      "data_type": "uuid",
      "has_default": false,
      "generated": false
    },
    {
      "name": "kind",
      "nullable": false,
      "udt_name": "content_kind",
      "data_type": "USER-DEFINED",
      "has_default": true,
      "generated": false
    },
    {
      "name": "document",
      "nullable": false,
      "udt_name": "jsonb",
      "data_type": "jsonb",
      "has_default": true,
      "generated": false
    },
    {
      "name": "revision",
      "nullable": false,
      "udt_name": "int4",
      "data_type": "integer",
      "has_default": true,
      "generated": false
    }
  ]
}
```

This metadata describes storage fields, not every SQL domain, enum, check,
foreign key or ownership rule. Those constraints still apply. In particular,
`fact_expression.owner_id` is generated and read-only. Fact/person codes can
be generated on insert while remaining explicitly editable later.

Flexible JSON columns use the explicit recursive `JsonValue` type. This is
intentional native JSON, not an opaque numbered alias or an HTML interchange
format. No undeclared tables, account records or schema operations are exposed.

## POST `/v5/stories/{story_id}/records/{resource}/query`

List metadata with `filter`/`limit`, or request full available fields for up to
50 `identities`. Missing selected rows are absent from `records`. Returned rows
follow native query order, not the order of the requested identity array.

Filters are declared native fields ending in `_id`, excluding `story_id`.
They use exact scalar/null equality. Identity objects must contain every native
key and no extra keys. Partial identities and duplicate identities fail.

```ts
interface NativeQuery<R extends NativeResource> {
  after?: NativeIdentityMap[R];
  base_revision?: number;
  filter?: Partial<
    Pick<
      NativeRecordMap[R],
      Exclude<Extract<keyof NativeRecordMap[R], `${string}_id`>, 'story_id'>
    >
  >;
  identities?: NativeIdentityMap[R][];
  limit?: number;
}
interface NativeQueryResponse<R extends NativeResource> {
  next_after: NativeIdentityMap[R] | null;
  records: NativeRecordEnvelope<R>[];
  resource: R;
  story_revision: number;
}
```

List one parent's placements in position order:

```json
{ "filter": { "node_id": "00000000-0000-4000-8000-000000000002" }, "limit": 1 }
```

```json
{
  "resource": "containment_record",
  "story_revision": 12,
  "records": [
    {
      "identity": { "id": "00000000-0000-4000-8000-000000000003" },
      "revision": 3,
      "complete": true,
      "omitted_fields": [],
      "data": {
        "story_id": "00000000-0000-4000-8000-000000000001",
        "id": "00000000-0000-4000-8000-000000000003",
        "node_id": "00000000-0000-4000-8000-000000000002",
        "record_type": "content",
        "record_id": "00000000-0000-4000-8000-000000000004",
        "position": 0,
        "role": "member",
        "revision": 3
      }
    }
  ],
  "next_after": { "id": "00000000-0000-4000-8000-000000000003" }
}
```

Continue using the same filter and the returned `story_revision`:

```json
{
  "after": { "id": "00000000-0000-4000-8000-000000000003" },
  "base_revision": 12,
  "filter": { "node_id": "00000000-0000-4000-8000-000000000002" },
  "limit": 1
}
```

`after` requires `base_revision`. A changed story returns `revision_conflict`;
an anchor outside the current selection returns `invalid_cursor`.
`containment_node` queries use `position` plus full primary key order,
including queries without filters. Other positional resources with filters
use `position` plus full primary key order. Other queries use their full
native key order. Both orders are ascending.

Node display order is stored in `containment_node.position`, a nonnegative
integer defaulting to `0`. It is writable through the ordinary native change
batch. Equal positions are allowed and are ordered by `id`. Changing one node
position does not change other node or connector positions. Connector
`containment_record.position` remains the placement and execution order.

```json
{
  "base_revision": 12,
  "request_id": "node-display-position",
  "changes": [
    {
      "operation": "update",
      "resource_type": "containment_node",
      "identity": { "id": "00000000-0000-4000-8000-000000000002" },
      "expected_revision": 3,
      "set": { "position": 8 }
    }
  ]
}
```

Lists omit prose and bitmap bodies. Selected reads still omit media bytes.
For example, select a panel using its native key:

```json
{ "identities": [{ "content_id": "00000000-0000-4000-8000-000000000004" }] }
```

```json
{
  "resource": "panel",
  "story_revision": 12,
  "next_after": null,
  "records": [
    {
      "identity": { "content_id": "00000000-0000-4000-8000-000000000004" },
      "revision": 3,
      "complete": false,
      "omitted_fields": [
        "document.page_image.data_uri",
        "document.page_image.rendered_data_uri"
      ],
      "data": {
        "story_id": "00000000-0000-4000-8000-000000000001",
        "content_id": "00000000-0000-4000-8000-000000000004",
        "kind": "panel",
        "revision": 3,
        "document": { "text": "Welcome.", "page_image": { "alt": "Valley" } }
      }
    }
  ]
}
```

`complete: false` and `omitted_fields` identify projections. Never replace a
JSON field from that projection. If selected native content cannot fit the
response budget, the server returns `response_too_large`; it does not silently
truncate a field or pretend that omitted prose is complete.

## POST `/v5/stories/{story_id}/changes`

The batch accepts native creates, updates and deletes. Operations execute in
array order. Create parent/payload rows before their dependents, and delete
children before their parent when the native constraints require that order.
All changes commit together, including their journal and retry receipt.

```ts
interface ChangeRequest {
  base_revision: number;
  changes: NativeChange[];
  request_id: string;
}
interface ChangeReceipt {
  changes: {
    identity: { [field: string]: string | number };
    operation: 'create' | 'update' | 'delete';
    resource_type: NativeResource;
    revision: number | null;
  }[];
  request_id: string;
  revision: number;
  story_id: string;
}
```

Create one native page and its placement in an existing node:

```json
{
  "base_revision": 12,
  "request_id": "create-arrival-001",
  "changes": [
    {
      "operation": "create",
      "resource_type": "content",
      "identity": { "id": "00000000-0000-4000-8000-000000000020" },
      "expected_revision": 0,
      "set": { "kind": "panel", "name": "arrival", "title": "Arrival" }
    },
    {
      "operation": "create",
      "resource_type": "panel",
      "identity": { "content_id": "00000000-0000-4000-8000-000000000020" },
      "expected_revision": 0,
      "set": { "document": { "text": "Welcome." } }
    },
    {
      "operation": "create",
      "resource_type": "containment_record",
      "identity": { "id": "00000000-0000-4000-8000-000000000021" },
      "expected_revision": 0,
      "set": {
        "node_id": "00000000-0000-4000-8000-000000000002",
        "record_type": "content",
        "record_id": "00000000-0000-4000-8000-000000000020",
        "position": 1
      }
    }
  ]
}
```

```json
{
  "story_id": "00000000-0000-4000-8000-000000000001",
  "revision": 13,
  "request_id": "create-arrival-001",
  "changes": [
    {
      "operation": "create",
      "resource_type": "content",
      "revision": 1,
      "identity": { "id": "00000000-0000-4000-8000-000000000020" }
    },
    {
      "operation": "create",
      "resource_type": "panel",
      "revision": 1,
      "identity": { "content_id": "00000000-0000-4000-8000-000000000020" }
    },
    {
      "operation": "create",
      "resource_type": "containment_record",
      "revision": 1,
      "identity": { "id": "00000000-0000-4000-8000-000000000021" }
    }
  ]
}
```

Creates use revision zero, native identity fields, required nonnullable fields
without defaults, and optional database/trigger defaults. Do not include keys,
story scope, generated fields or revision inside `set`.

Updates require current record revisions. `set` replaces named native scalar
or whole JSON fields; `unset` assigns SQL NULL only to nullable writable
columns. It does not reset a database default. Omitting a column preserves it.
`panel.document` is the explicit update exception: change it with JSON paths,
not whole-column replacement.

```json
{
  "base_revision": 13,
  "request_id": "edit-arrival-001",
  "changes": [
    {
      "operation": "update",
      "resource_type": "panel",
      "identity": { "content_id": "00000000-0000-4000-8000-000000000020" },
      "expected_revision": 1,
      "json_set": [
        {
          "field": "document",
          "path": ["text"],
          "value": "An updated welcome."
        }
      ],
      "json_unset": [{ "field": "document", "path": ["temporary_note"] }]
    }
  ]
}
```

JSON paths address actual JSON columns. Each `json_set` entry has `field`,
`path`, and native JSON `value`; `json_unset` has `field` and `path`. Sibling
paths can be changed together. A direct setter/unsetter for the same field,
duplicate/overlapping paths, or a missing intermediate parent is rejected.
Array path segments are integer strings. An empty path cannot replace the
whole column. Paths can traverse JSON objects/arrays inside serialized JSON
strings, such as `document.page_document`. The stored field remains a string;
only its addressed native JSON leaf changes. Unchanged serialized containers
retain their original bytes. Edited containers serialize inside PostgreSQL,
keeping image URI values inside the database. No Markdown/HTML translation
occurs.

`json_copy` copies an existing native value inside the same story without
returning it to the API process. Sources are limited to `image.data_uri`,
`panel.document`, and `choice_option.image`; source identities and revisions
are mandatory. Optional `source.path` addresses a nested value; an omitted or
empty source path selects the whole field. Optional `source.fallback_path`
is consulted only if the primary path is absent. JSON null is a present value.
A missing row/path or stale revision rejects the entire batch.

```json
{
  "operation": "update",
  "resource_type": "panel",
  "identity": { "content_id": "30000000-0000-4000-8000-000000000001" },
  "expected_revision": 2,
  "json_set": [
    { "field": "document", "path": ["page_image"], "value": {} }
  ],
  "json_copy": [
    {
      "field": "document",
      "path": ["page_image", "data_uri"],
      "source": {
        "resource_type": "image",
        "identity": { "id": "40000000-0000-4000-8000-000000000001" },
        "field": "data_uri",
        "expected_revision": 1
      }
    }
  ]
}
```

Copies execute after ordinary JSON sets/removals. A copy may target a child
of an array/object replaced by `json_set`, supporting rich-text reordering
while the source image remains in PostgreSQL. Same-row sources read the
original rows before any batch changes. Sources are validated and frozen in
a transaction-local database table, supporting cross-row copy cycles without
exposing values to Node. Sources must exist before the batch; upload a new
image first. Creates can supply parent metadata with `set` and inject media using
`json_copy`. Copy targets use the same nonempty path and existing-parent rules;
there are at most 100 copy references per batch. Frozen distinct source
values have a cumulative 64 MiB budget, measured in PostgreSQL before any
copy materializes. Oversize sources return HTTP 413 `copy_source_too_large`.
The runtime database role needs TEMPORARY privilege on its v5 database; no
persistent-schema CREATE or history SELECT privilege is needed.

Deletes remove the addressed native row; they are not the MCP's soft-delete
operation. No implicit domain cascade occurs. Deleting a placement does not
delete its reusable content. Delete dependent native rows explicitly when
necessary. The story row cannot be created/deleted here, and protected root
nodes cannot be deleted.

```json
{
  "base_revision": 14,
  "request_id": "remove-placement-001",
  "changes": [
    {
      "operation": "delete",
      "resource_type": "containment_record",
      "identity": { "id": "00000000-0000-4000-8000-000000000021" },
      "expected_revision": 1
    }
  ]
}
```

Successful batches return 200 and increment the story revision once. Created
rows begin at revision one; updates increment their own revisions; deleted
receipt entries have `revision: null`. The receipt contains identities and
revisions, not full row bodies or images.

A request ID is scoped to actor/story and retained for 24 hours. An identical
retry returns its original receipt; a changed body with the same ID returns
`request_id_conflict`. Auth is checked again. On a revision conflict, read the
current records and reconcile intent before issuing a new request; do not
simply replace expected revisions to force an old change through.

## POST `/v5/stories/{story_id}/images/query`

Returns bytes from a referenced S3 object or redirects to its remote HTTPS
URL. Arbitrary upstream URLs are never fetched by the server.
The resource is `image`, `panel`, or `choice_option`, with that resource's
native identity. `display` is the default; panel/option images use the rendered
slot when present and otherwise their source. `source` explicitly selects the
original. The blob `image` resource has one stored source.

For a panel or choice image placement, an optional `path` selects a native
JSON location relative to `panel.document` or `choice_option.image`. It can
traverse serialized JSON inside rich text. Paths contain 1–32 nonempty string
segments, each at most 256 characters. The selected value must be an image
file reference or an image placement object.

```ts
interface ImageQuery<
  R extends 'artwork' | 'image' | 'panel' | 'choice_option'
> {
  identity: NativeIdentityMap[R];
  path?: R extends 'image' | 'artwork' ? never : string[];
  resource: R;
  slot?: 'source' | 'display' | 'thumbnail';
}
```

An inline rich-text image can be requested with
`"path": ["page_document", "root", "children", "1", "src"]`.

```json
{
  "resource": "panel",
  "identity": { "content_id": "00000000-0000-4000-8000-000000000020" },
  "slot": "display"
}
```

Read with `response.arrayBuffer()`/`response.blob()`, not `response.json()`.
The actual image MIME type, content length, private no-store caching,
`nosniff`, and a restrictive content-security policy accompany the bytes.
Supported stored formats are PNG, JPEG, WebP, GIF, AVIF and SVG. Reading media
does not change authoring records or reader progress.

## PUT `/v5/stories/{story_id}/images/{image_id}`

Uploads raw PNG, JPEG, WebP or GIF bytes, not base64 in JSON. The request must
use its exact image Content-Type and these headers:

| Header | Meaning |
| --- | --- |
| `If-Match` | Bare or quoted native image revision; `0` creates a new image |
| `X-Base-Revision` | Current global story revision |
| `X-Request-Id` | Normal mutation retry ID |
| `Content-Type` | `image/png`, `image/jpeg`, `image/webp`, or `image/gif` |

The body is the image file. The response is the same `ChangeReceipt` JSON used
by the change endpoint; for example:

```json
{
  "story_id": "00000000-0000-4000-8000-000000000001",
  "revision": 15,
  "request_id": "upload-illustration-001",
  "changes": [
    {
      "operation": "create",
      "resource_type": "image",
      "revision": 1,
      "identity": { "id": "00000000-0000-4000-8000-000000000030" }
    }
  ]
}
```

The endpoint checks MIME signatures and size. It does not decode/recompress
bitmaps or guarantee that a matching signature is a complete valid image.
Client compression and the later editor's upload UX are separate work.

## Errors and permissions

Errors use HTTP status and a bounded JSON code:

```ts
interface ErrorResponse {
  error: string;
}
```

```json
{ "error": "revision_conflict" }
```

- **400:** `invalid_request`, `invalid_json`, `invalid_identity`,
  `invalid_cursor`, `pagination_revision_required`, `protected_field`,
  `required_field_missing`.
- **401:** missing, malformed, expired or revoked authentication.
- **403:** `forbidden`, `untrusted_host`, `untrusted_origin`,
  `trusted_origin_required`.
- **404:** `story_not_found`, `resource_not_found`, `image_not_found`,
  `not_found`.
- **409:** `revision_conflict`, `request_id_conflict`, `resource_exists`,
  `resource_conflict`.
- **413:** `request_too_large`, `response_too_large`, `image_too_large`,
  `story_list_too_large`.
- **415:** `unsupported_image`.
- **422:** `invalid_native_content`, `invalid_reference`, `invalid_json_path`,
  `root_node_immutable`, `invalid_image`.
- **429:** `rate_limited`.
- **503:** `temporarily_unavailable` or incompatible startup/native schema.

Errors do not return database exceptions, credentials or whole content.
Failure leaves an atomic batch unchanged. Successful storage checks do not
claim that a future player has executed the story or that published/live
reader behavior has been verified.

## GET `/v5/session`

Returns the authenticated author and current editing actions. A story token
also returns its authorized `story_id`. This does not mint a session or token.

```ts
interface SessionResponse {
  story_id?: string;
  user: { actions: string[]; id: string; name: string };
}
```

```json
{
  "story_id": "00000000-0000-4000-8000-000000000001",
  "user": {
    "actions": ["story_edit_own"],
    "id": "00000000-0000-4000-8000-000000000099",
    "name": "Example author"
  }
}
```

## GET `/v5/stories/{story_id}/images/{resource}/{record_id}`

Authenticated binary image delivery for editor image elements. `resource` is
`image`, `panel`, or `choice_option`. The ID identifies `image.id`,
`panel.content_id`, or `choice_option.id` respectively. Authorization is the
same as other story routes. An image URL grants no independent access.

```ts
type ImageResource = 'artwork' | 'image' | 'panel' | 'choice_option';
interface ImageQuery {
  path?: string; // JSON.stringify(string[]), URL-encoded
  slot?: 'source' | 'display' | 'thumbnail'; // default: display
}
// Response: raw image bytes with the original validated Content-Type.
```

```json
{
  "method": "GET",
  "path": "/v5/stories/00000000-0000-4000-8000-000000000001/images/panel/00000000-0000-4000-8000-000000000003",
  "query": { "slot": "display" },
  "response": { "status": 200, "content_type": "image/png" }
}
```

Without `path`, panel and choice images use their image placement's selected
slot; display falls back to source. With `path`, the server reads that exact
JSON location, including inside serialized JSON documents. Missing images
return 404. No redirects expose upstream credentials. Cookie-authenticated
image elements need no custom request headers; the local v5 development proxy
adds its server-held author token before forwarding.

### Stored artwork and thumbnails

Artwork records persist remote HTTPS URLs or immutable S3 object references.
Binary upload bodies and inline data URLs are transient request inputs; the
server stores their bytes outside PostgreSQL before committing any mutation.
This applies to direct artwork updates and nested placement JSON, including
serialized rich-text documents. A storage failure rejects the mutation.

Use `slot: 'thumbnail'` with either image endpoint for a derivative fitting
inside 64 × 64 pixels without enlarging small artwork. Original authorization
and story scoping still apply. Remote HTTPS references redirect after those
checks; the server does not fetch arbitrary remote image URLs. The 64-pixel
bound applies to generated S3 derivatives. Remote-only sources return 404
`artwork_thumbnail_unavailable` for thumbnail requests.


## Audio and narration

`GET /v5/audio/speakers` lists available narration speakers.
`POST /v5/stories/{story_id}/audio/uploads` uploads an audio resource using
the native audio-upload contract; its JSON parser permits 12 MiB.
`GET /v5/stories/{story_id}/audio/{audio_id}/file` retrieves authorized bytes.

Upload JSON contains `mime_type` and base64 `data` (without a data-URI prefix).
Supported media types are `audio/mp4`, `audio/mpeg`, `audio/ogg`, `audio/wav`,
`audio/x-wav`, and `audio/webm`. Signature validation must match the declared
format, and decoded audio cannot exceed 8 MiB. The result is
`{ bytes, format, mime_type, path, sha256 }`: retain these values when creating
the story's `audio` record. Uploading bytes alone does not attach narration
or create a playlist. File reads support one valid HTTP byte range.

The [collections guide](./collections) explains reusable clips, collections,
ordered playlists, and attachment fields. Metadata CRUD uses the ordinary
record query/change routes; audio bytes use the upload/file routes.

## Author-token management

The actual story owner uses a signed login cookie to list, create or revoke
expiring tokens. See [author tokens](./author-tokens) for exact paths, fields
and permissions. This is separate from a bearer token editing native records.

## Complete current field inventory

[Download the native resource catalog](/specifications/native-v5-resources.json).
The [rendered catalog](./native-resources) lists every declared field, key,
nullability and default. Illustrative rows above may omit optional newer
columns; omissions never authorize erasing audio, artwork or decorator data.
Use the authenticated `/schema` route to confirm the selected deployment.

## Private story Wiki

[The Wiki API](./story-wiki) exposes files, previews, raw downloads, history
and polling under `/v5/stories/{story_id}/wiki`, with standard login or author
token authorization. It shares persistent memory and references with MCP and
the human Wiki editor. Wiki content lives outside native record/edition data.
