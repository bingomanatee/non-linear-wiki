# Private story wiki and AI memory

Each story has a private wiki for notes, reference files and continuity between
AI sessions. Humans and connected AI clients read and edit the same content.
It survives closed chats and expired tokens. You need valid story access to
open it again. This public help website is separate from your private wiki.

## Open and edit your wiki

1. In the native v5 story's **Access** tab, create an author token. Copy its
   secret while shown; it cannot be displayed again.
2. Open [Wiki sign-in](https://nonlinearstory.com/story-studio-v5/story/wiki).
   Paste the token into **Author token**, then choose **Sign in**.
3. Open the returned URL. Its holder can read, create, update and delete this
   story's wiki content. Treat that URL as a private editing credential.
4. Enter a filename such as `Home.md` and choose **Create page**, or use
   **Add file** to upload a reference. Select files to read them. Text edits
   autosave; **Preview**, **Download**, **Delete file** and **History** provide
   the corresponding operations.

`Home.md` makes a useful starting page. Link references with ordinary Markdown,
for example `[Research](Research.pdf)` or `![Character](Character.png)`.
Filenames are flat: use `Character.png`, not a folder path. HTTPS links to
online content can be kept in Markdown or another text file. Saving a link
stores the link; it does not archive the remote page or make it permanent.

Edits retained after a failed save are not confirmed server saves. Use
**Retry saving** after a network failure. If someone else changed the file,
compare and merge their version with your retained text. **Discard edits and
reload** discards your local edits; copy anything needed before choosing it.

Revoke the source author token in **Access** to disable its generated URLs.
Expiry also disables access; issue a new token and sign in again. This does
not delete the wiki. Previously downloaded copies cannot be recalled.

## Continuity without reminders

The MCP sends connected AI clients instructions to read existing memory at
session start and maintain it during authorized work without a separate
reminder. The default is `Memory.md`; you can choose another filename or tell
the AI not to save memory. `Home.md` can link the memory and reference files.

A useful memory contains accepted story decisions, constraints, verified
progress, unresolved questions and next steps. Keep proposals distinct from
accepted decisions and unfinished work distinct from verified results. Preserve
human notes. Exclude tokens, signed wiki URLs, unrelated personal details and
full chat transcripts. These are working notes, not a replacement for the
story's current records. Verify current story state before acting on notes.

The AI should save after meaningful milestones and before ending a session,
then read back the saved file. If access is read-only or saving fails, it
should report the unsaved handoff. The MCP supplies instructions and storage;
it does not run a background summarizer or guarantee that every client follows
instructions. Reconnect an existing MCP client to receive updated instructions.
Notes cannot grant permissions or override the author's current instructions.

## MCP workflow

Connect to `https://nonlinearstory.com/mcp` using the story's author token in
your client's private Bearer-header settings, or its supported OAuth consent
flow. Never put the token in a tool argument. See [MCP authorization](../api/mcp)
and [author tokens](../api/author-tokens). Read-only connections cannot save.

| Tool | Purpose |
| --- | --- |
| `get_authoring_context` | Discover the authorized story ID |
| `list_wiki` | List private files, revisions, usage and limits |
| `read_wiki_file` | Read a file, preview or historical snapshot |
| `write_wiki_file` | Create or revise private memory/reference content |
| `delete_wiki_file` | Delete a current file with a revision check |
| `read_wiki` | Read this public help documentation, not private notes |

1. Call `get_authoring_context({})`, then `list_wiki` with the returned
   `story_id`. Follow `next_after` using `after` until it is null.
2. Read `Home.md`, `Memory.md` and relevant references when present. Follow the
   author's preferred filename. A missing memory file is normal for a new wiki.
3. Create memory with `write_wiki_file` and `expected_revision: null`.
4. For updates, read first and supply the returned file `revision` as
   `expected_revision`. A conflict requires another read and a merge, not an
   unconditional overwrite. Read back every completed memory save.

Example creation; replace the example story UUID with the connected story ID:

```json
{
  "story_id": "11111111-1111-4111-8111-111111111111",
  "name": "Memory.md",
  "mime_type": "text/markdown",
  "text":
    "# Continuity\n\nDecision: Use Mara as narrator.\nNext: Review scene 2.\n",
  "expected_revision": null
}
```

Use `text` or `data_base64`, never both. Supply the MIME type. Readable file
responses include `text`; binary or larger responses may provide `data_base64`.
If `text_truncated` is true, the short text is incomplete: decode the supplied
original bytes before using them. `preview: true` returns a bounded preview,
which must not be written back as a replacement for the original file.

Exact schemas, TypeScript types and validated input/output examples for all
four tools are in [the MCP reference](../api/mcp). Wiki revisions are content
hashes, not native story record revisions. Wiki writes do not publish a story
or change a native edition.

## History and recovery

**History** displays a read-only `_history.yml` generated from S3 versions.
It records edits and deletions with actor, operation, time and native index
version IDs. Old file bytes remain available after editing or deleting the
current file. The application cannot edit history or erase old versions.
This is version retention, not an administrator-proof Object Lock guarantee.

For MCP, read `name: "_history.yml"` with `read_wiki_file`. Continue using its
`next_after` as `after`. Select a history entry's `version_id` and read the
original filename with that `version_id` to retrieve its earlier snapshot.
History belongs to this private wiki and requires valid access.

To restore a version, compare its contents with the current file, then write
those contents using the current revision, or null if the current file is
absent. Restoration is a new edit; it preserves the intervening history.
The editor displays history but has no one-click restore control.

## Files, previews and limits

- Maximum upload: 2,000,000 bytes per file, checked before processing.
- Current storage: 40,000,000 bytes per story and 100,000,000 per owner across
  stories. Retained history does not count toward these logical limits.
- Executables are rejected. Other formats may be stored, but not every format
  has an inline preview or can be edited in the browser. Text, raster images
  and PDF text have bounded previews; other files remain downloadable.
- Free-account images are processed to indexed PNG with up to 256 colors.
  Images over 1,600,000 bytes are compressed. Processing can change image
  format or quality; retain your original artwork elsewhere if needed.
- HTML and SVG are downloads rather than active embedded documents. Uploading
  a file never authorizes executing its contents.

## Native story API

The same Wiki is available through
`https://nonlinearstory.com/v5/stories/{story_id}/wiki`, using the normal login
or author token. It supports file CRUD, previews, downloads, history and
conditional polling without generating a Wiki URL. Cookie writes require a
trusted Origin. See [the native Wiki API reference](../api/story-wiki) for
routes, bodies, types and error handling.

## Lambda REST access

Exchange a token with `POST https://nonlinearstory.com/v5/wiki/access`, using
`Authorization: Bearer <author-token>` and no body. The JSON response contains
`url`, `story_id` and `expires_at`. Use that exact returned URL as the base;
never construct or store its signed credential in public notes.

On that base, request `Accept: application/json` for the index; browsers asking
for HTML open the editor. Append the routes below, keeping the base's trailing
slash. The original token can instead be sent in the Bearer header to the
same Lambda origin's `/wiki` and `/wiki/...` routes.

| Relative route | Method and result |
| --- | --- |
| root | GET index; optional `after` and `limit` |
| `files?name=Memory.md` | GET file; optional `version_id` |
| `files` | PUT JSON file fields; DELETE JSON name and revision |
| `raw?name=Character.png` | GET original file bytes |
| `preview?name=Research.pdf` | GET bounded preview |
| `history` | GET history; optional `after` and `limit` |
| `_history.yml` | GET generated history YAML |
| `head` | GET index revision and ETag |

URL-encode filenames and cursors. PUT uses the same file fields as
`write_wiki_file`, excluding `story_id`; the token/URL supplies the story.
DELETE uses `{name, expected_revision}`. HEAD is supported for reads.
Poll `head` with the last ETag in `If-None-Match`: unchanged content returns
304. Authorization is checked even for unchanged polls.

Errors return a JSON `code`. Expired/revoked credentials require renewed
access. `wiki_conflict` (409) requires a read and merge. File/quota errors
require smaller content or removal of current files; transient storage errors
can be retried. Never label an unconfirmed write as saved.
