# Concurrency and retries

Three distinct mechanisms exist. Use the mechanism required by the operation;
a story revision is not a record-version UUID or a playback ETag.

## Native story revisions

Legacy whole-document `PUT /studio-api/stories/{id}` requires a positive
`base_revision` and complete native `document`. The server compares the editing
revision and returns 409 on a conflict. A successful save returns the new
revision/document. Do not increment revisions yourself or overwrite an edition.

The current-source `POST /studio-api/stories/{id}/edit` additionally requires
`idempotency_key` and per-resource `expected_revision` values. It accepts native
`changes` and returns the changed resource envelopes and new story revision.
See [resource operations](./resources). `expected_revision: 0` represents an
expected absent/new resource; existing resources use the version read.

The key's presence is validated, but the service does not forward it to the
resource store as a durable idempotency receipt. **Do not assume key reuse
alone guarantees safe replay.** Whole-document save has a limited lost-ack
recovery: after a revision conflict, a valid key and an exact submitted/current
content hash match can return the current saved document. That is not a general
request-ID system for arbitrary mutations.

## Legacy per-record versions

The resource service's versioned operations return `version_id` and
`version_key` fields on records. The globally registered record interceptor
accepts `If-Match` (quoted or unquoted version UUID) and `X-Record-Key`, or body
`expected_version_id` and `expected_version_key`. Headers take precedence.

```http
If-Match: "00000000-0000-4000-8000-000000000030"
X-Record-Key: the-exact-key-returned-by-the-read
```

For a versioned update, use the actual record/key just read. Do not construct
keys or use the version of a neighboring record. Depending on the operation,
missing, stale, or deleted versions produce `version_required`,
`version_conflict`, or `record_deleted`. Successful writes can return
`X-Record-Key` and `X-Record-Version` response headers. Browser CORS exposes
those headers. Some operations use a shared graph or policy key rather than an
individual visible record; the returned key identifies that scope.

Only operations backed by versioned handlers apply this contract. It is not a
blanket promise that every POST/DELETE supports retries or every JSON object
has a version. The endpoint pages identify source handlers reaching versioned
reads/updates, and their runtime checks still govern the operation.

## Playback ETags and commands

Read the `ETag` response header from draft/public playback. Send it as
`If-Match` when advancing a protected run. The native service accepts a weak
prefix introduced by a compression proxy by removing `W/` before comparison.
A stale run returns 409 `progress_conflict`; do not replay the choice against a
new run without reconciling the result.

A session command is a native JSON object with:

- `action_id`: nonempty string, maximum 512 characters.
- `expected_revision`: positive safe integer for the session snapshot.
- `request_id`: nonempty string, maximum 128 characters.
- Optional `input`: exactly `{ "avatar_id": "..." }`, with a nonempty string
  of at most 128 characters.

Unknown command keys are rejected. Use an action returned in the current
session's available actions; do not manufacture its ID. Supported runtime
commands depend on the session, such as avatar selection or restart. A generic
`{ "command": "restart" }` is not this command shape.

## Uncertain outcomes

A timeout, broken connection, or canceled client request can happen after a
server commit. Preserve the pending edit, read the current affected record or
run, and determine whether it arrived. Reconcile conflicts instead of fetching
a new revision solely to force an old full-record write through.

The proposed MCP's atomic batch and durable `request_id` receipts are a
separate explicit requirement. Do not claim those stronger guarantees for an
existing route whose source does not implement them.
