# API reference

The authoring API is the server interface used by Story Studio. It saves native
story content with the same ownership and revision checks that protect editor
changes. It is not permission to modify application code or database schemas.

This reference describes the deployed HTTP authoring and reading interfaces
reviewed on **December 2, 2026**. The development branch can contain newer
protocols; do not assume those are available on the hosted service.

## Availability

| Capability | Current status |
| --- | --- |
| Signed-in Studio session | Available |
| List, create, read, and save owned stories | Available |
| Draft playback and reader progress | Available |
| Published reading | Available for eligible editions |
| Story-scoped player credentials | Available for targeted reading |
| Self-service author access tokens | Planned; not available yet |
| Turnkey connection for arbitrary AI editors | Depends on author-token work |

## API address

The direct API base URL is **`https://api.nonlinearstory.com`**. Append the
paths in this reference, for example:

```text
https://api.nonlinearstory.com/studio-api/session
https://api.nonlinearstory.com/studio-api/stories/{story_id}
```

Studio uses the same paths through `https://nonlinearstory.com` so its browser
requests remain on the signed-in site's origin. Relative `fetch` examples in
this guide use that Studio context. External tools should use the direct API
hostname with a supported credential; the hostname grants no access itself.
An unauthenticated session request returns HTTP 401 on either hostname.

Send JSON bodies as `Content-Type: application/json`. HTTP is documented here
first; Studio also has a Socket.IO transport sharing authorization checks.

Start with [Authentication](./authentication), then [Read and save stories](./stories).
Do not send a story-player credential to an authoring endpoint and expect
editing access.

## Compatibility

Treat the returned document as the contract for the story's server version.
Preserve IDs and unrelated fields. Rich page text is structured data, not a
plain string. Media delivery can substitute image references for inline bytes.
Do not construct a full document from a partial resource response, invent a
schema, or import development records into an older hosted protocol.
