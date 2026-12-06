# Errors and recovery

Check HTTP status before parsing a response as content. The services do not all
use the same error envelope, and the older resource service does not promise a
machine-readable code for every failure.

## Native v5 authoring

Native `/v5/` authoring errors use `{ "error": "code" }`, with HTTP status
indicating the class of failure. A revision conflict can include
`current_revision`. Correct invalid requests, reauthenticate after 401, stop
after permission denial, and reread/reconcile after 409. Constraint failures
return native validation/reference codes. Unexpected server failures are
sanitized as 503 `temporarily_unavailable`. See [the exact v5
contract](./native-v5).

## Compatibility story service

A failed request normally returns a JSON object with `code`:

```json
{ "code": "content_conflict" }
```

| HTTP | Native code or condition | Recovery |
| --- | --- | --- |
| 400 | `invalid_json`, `invalid_uuid`, `invalid_pagination` | Correct input |
| 401 | `sign_in_required` | Authenticate again |
| 403 | `forbidden`, `actor_changed`, `story_access_denied` | Stop; do not bypass permissions |
| 404 | `metadata_missing`, `content_missing`, `resource_missing`, `publication_missing`, `edition_missing`, `not_found` | Check ID, visibility, and route/profile |
| 405 | `method_not_allowed` | Use the documented method |
| 409 | `content_conflict`, `progress_conflict`, `edition_already_reviewed`, `story_access_conflict` | Re-read and reconcile |
| 413 | `document_too_large`; playback can use `request_too_large` | Reduce request size |
| 415 | `json_required` | Send the documented JSON content type |
| 416 | `page_out_of_range` | Use a valid content window |
| 422 | `invalid_document`, `invalid_choice`, `choice_required`, `invalid_command`, `revision_required`, `invalid_resource_edit`, `invalid_resource_query`, `resource_id_required`, `invalid_image_query`, `invalid_image`, `invalid_story_access`, `invalid_story_metadata`, `title_required`, `segment_limit` | Correct native input |
| 500 | `edition_capture_mismatch` | Stop and report failed capture verification |
| 503 | `content_unavailable`, `playback_unavailable` | Preserve pending work; retry cautiously |

The native exception filter maps specific persistence conflicts to 409 and
constraint/reference failures to 422. Do not interpret those as permission to
access the database directly. Player progress conflicts have their own code,
not the story document's content-conflict semantics.

A stale targeted-access policy edit specifically returns:

```json
{
  "code": "story_access_conflict",
  "current": { "mode": "unrestricted", "grants": [], "revision": 2 }
}
```

## Legacy resource service

Framework HTTP exceptions usually have `statusCode`, `message`, and `error`:

```json
{
  "statusCode": 403,
  "message": "Forbidden",
  "error": "Forbidden"
}
```

A deliberate exception may instead provide its own object, including `code`,
`field`, or current record/version information. The response schemas are open
to that documented enrichment. Some ownership checks intentionally return 404
rather than reveal another author's story. Do not universally expect 403 for
cross-owner access.

Record-version conflicts can use `version_required`, `version_conflict`, or
`record_deleted`; see [concurrency](./concurrency). Validation normally returns
400 in this service, even where a native story-service route uses 422. An
unexpected server failure is sanitized rather than returning the underlying
stack or connection details.

## Recovery rules

A timeout does not prove a write failed. Read the affected current revision
before retrying, preserve pending work, and do not blindly replay uncertain
creates, AI applications, or publication transitions. Status 401 means
reauthenticate; 403/hidden 404 means stop or correct the selected resource.
Correct validation errors without changing the author's unrelated content.
Never use another person's cookie, a database writer, or a signing secret to
work around a denied request.

The MCP has a separate [tool-error contract](./mcp): failed tool calls return
`isError: true` with a JSON error payload in text content, without success
`structuredContent`. Its application codes do not replace HTTP error codes.
