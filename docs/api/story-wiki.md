# Native story Wiki API

Use the normal v5 API to create, read, revise and delete private Wiki files,
preview references and review history. These routes share storage with the
human Wiki editor, MCP and the Lambda REST access points. There is no separate
Wiki database and no need to exchange an author token for a URL first.

## Authorization

The base is `https://nonlinearstory.com/v5/stories/{story_id}/wiki`.
Authenticate with the normal signed login cookie or
`Authorization: Bearer <author-token>`. A token is limited to its story.
Every request checks current ownership and editing permission. Cookie writes
also require a configured trusted `Origin`; bearer clients do not need a
browser session. An explicit invalid Authorization header cannot fall back to
a cookie. See [author tokens](./author-tokens).

## Routes

All paths below are relative to the story's Wiki base. Read routes also
support HEAD. URL-encode filenames, version IDs and pagination cursors.

| Path | Method | Query/body and response |
| --- | --- | --- |
| root | GET | `after`, `limit`; file index, usage, limits, `next_after` |
| `/files` | GET | `name`, optional `version_id`; original bytes as base64 |
| `/files` | PUT | `WikiWriteRequest`; file metadata, usage and limits |
| `/files` | DELETE | `WikiDeleteRequest`; deletion receipt and usage |
| `/raw` | GET | `name`, optional `version_id`; original binary bytes |
| `/preview` | GET | `name`, optional `version_id`; bounded preview |
| `/history` | GET | `after`, `limit`; native history entries |
| `/_history.yml` | GET | `after`, `limit`; generated read-only YAML |
| `/head` | GET | Current index revision and ETag |

`limit` is 1–100. Continue with `next_after` as `after`. On `/files`, `after`
also supports `name=_history.yml`. Unknown query fields and repeated values
are rejected. Raw raster images may display inline; other raw content is a
download with sandbox headers. Previews are not replacement source files.

## Create, update and delete

A PUT to `/files` creates a note with this JSON body:

```json
{
  "expected_revision": null,
  "mime_type": "text/markdown",
  "name": "Memory.md",
  "text": "# Continuity\n\nDecision: Mara narrates.\n"
}
```

The response has `file` (name, MIME type, byte length and revision), `usage`
and `limits`. Read `/files?name=Memory.md` before revising, then send the
returned `revision` as `expected_revision` in the next PUT. Supply exactly one
of `text` and `data_base64`; binary formats use base64. Filenames are flat.

DELETE `/files` takes this shape; substitute the current file revision:

```json
{
  "expected_revision":
    "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
  "name": "Memory.md"
}
```

A stale revision returns HTTP 409 with `{error: "wiki_conflict"}`. Read again
and merge concurrent edits before retrying. Do not confuse Wiki hashes with
native story record revision numbers. A Wiki write does not create a native
story change batch, change an edition or publish the story.

Download the exact [Wiki TypeScript declarations](/specifications/native-wiki.d.ts). Shared storage, revision and processing
behavior are defined by the same implementation as [the MCP tools](./mcp).

## History, recovery and polling

History entries contain native S3 `version_id` values, timestamps and, where
recorded, actor, filename and operation. Read a previous file with
`/files?name=Memory.md&version_id={version_id}`. Deleted current files remain
readable at retained snapshots. To restore an old version, write its contents
as a new edit against the current revision, or null when currently absent.
`_history.yml` and retained historical versions are read-only.

GET `/head` returns `revision` and `index: "_history.yml"`, with an ETag header.
Send that ETag in `If-None-Match` on later polls: unchanged authorized content
returns 304 without a body. Revoked/expired tokens and lost ownership still
fail authentication or authorization. CORS permits If-None-Match and exposes
ETag to configured trusted origins.

## Limits and errors

Files are at most 2,000,000 bytes before image processing. Current logical
storage is limited to 40,000,000 bytes per story and 100,000,000 per owner;
retained history is excluded. Executables are rejected. Free-account images
are normalized to indexed PNG, and images over 1,600,000 bytes are compressed.
Image, text and PDF previews are bounded. Other formats remain downloadable.

Wiki JSON request/response envelopes are limited to 4,400,000 bytes, separate
from ordinary native record request limits. Use base64 for large text whose
JSON escaping would exceed the transport envelope. Raw downloads contain
binary bytes. File reads include `data_base64` and may include readable `text`;
large text may require decoding the original base64.

Errors use the native `{error: string}` envelope. Authentication errors require
valid credentials; 403 requires permission or a trusted cookie-write Origin.
`wiki_conflict` requires a read/merge; `wiki_file_missing` means no file in the
selected snapshot. File/quota errors require smaller or fewer current files.
Transient storage failures return 503 and may be retried. Check responses and
read back successful writes before declaring memory saved.

See [the human and AI memory guide](../guide/story-wiki) for continuity
instructions and [MCP](./mcp) for tool schemas. The separate Lambda REST routes
continue to accept generated Wiki URLs and original bearer tokens.
