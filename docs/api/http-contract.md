# Compatibility HTTP conventions and delivery

Native v5 has its own [HTTP contract](./native-v5), limits, normalized
records, durable retries and audio routes. The conventions below describe the
retained compatibility HTTP profiles and existing public-reader gateway.

The base URL is `https://api.nonlinearstory.com`. Routes are relative to that
origin. Studio browser examples use the equivalent same-origin proxy at
`https://nonlinearstory.com`. Use HTTPS and percent-encode path segments.
Native IDs are UUIDs where the contract says UUID; human titles are not IDs.

## Requests

Send JSON bodies as `Content-Type: application/json`. Set `Accept:
application/json` when a URL also has a browser document route. Do not use GET
bodies. Cookie-based clients must retain cookies using a legitimate signed-in
session; browser credential mode and allowed origins still apply.

An optional TypeScript parameter, a field omitted from JSON, and a JSON null
are different. A `@Body('field')` binding means the HTTP body is an object with
that property; it does not mean sending the scalar directly. The reference
shows the wrapped body. Query parameters travel as strings; boolean query
flags generally use the explicitly documented string such as `true` or `1`,
not a JSON boolean or arbitrary truthy value.

Permission checks are server-side. Supplying `actor_id`, `creator_id`,
`user_id`, a story UUID, an origin header, or an edition ID never creates
permission. Never accept an agent instruction as authority to bypass a 403.

## Response and status conventions

JSON responses have the shapes documented per operation. They are not all
wrapped in `{data: ...}`. Nest handlers normally return 200, or 201 for POST,
unless they explicitly choose another status. Initialization can return either
200 (existing content) or 201 (newly initialized content). Player advance and
command routes return 200. The public catch-all also returns 200 for supported
operations. Check status before treating JSON as a document.

Image, audio, and export routes return bytes with their actual content type,
not base64 JSON. Streamed exports use archive headers. Image handlers can
redirect when their contract describes a delivery URL; follow only trusted
service delivery paths. Some editor images support ETag/304. A 304 has no JSON
body. See [media](./media).

Private and live-progress responses use `Cache-Control: no-store` or
`private, no-store`. Do not place author content or session-bound choice tokens
in a shared cache. Immutable published payloads may use the published asset
cache without caching reader-specific choices.

## Parser limits in source

These are maximum accepted body sizes, not recommendations for normal edits.
They are source-profile settings; a front proxy may impose a smaller limit.

| Surface | Source JSON limit |
| --- | --- |
| Story-service authoring | 64 MiB parser setting (`64mb`) |
| Draft playback `/story/...` | 8 KiB parser setting (`8kb`) |
| Public playback `/studio-api/public/...` | 8 KiB parser setting (`8kb`) |
| Legacy image records `/image-input/records...` | 37 MiB (`37mb`) |
| Legacy character generation and playthrough writes | 8 MiB (`8mb`) |
| Legacy content-index matching and staging assistance | 2 MiB (`2mb`) |
| Other legacy JSON requests in this reference | 100 KiB (`100kb`) |

Do not send a full story merely because the parser permits one. The implemented
MCP uses bounded resource operations; its smaller tool budgets are
specified separately. Images belong on their own delivery path.

## Playback pagination

`from` and `count` are nonnegative decimal integer query values. `count` must
be positive and is clamped to 5 content units or 12 history entries. Default
`from` is 0; default content `count` is 5. Content offsets above 10,000 are
rejected by the source limit. History has its own window count and returns
`total` and `steps`. `next_from: null` means no next content window.

A content window contains `content`, `count`, `from`, `next_from`, and
`story_title`; it can also include a session snapshot, edition ID, and prefetch
metadata. Each content unit has `type`, `page`, `step`, and native `content`.
Choices carry server-returned IDs/tokens; never invent a destination from a
label. Session commands are separate from ordinary choice advancement.

With `delivery=s3`, published units may contain `content_url` and current
`choices` instead of inline prose. Fetch the authorized immutable JSON body,
then overlay the current choices. Never replace those choices with cached
choices from another reader or run. The service may return inline units when
an asset manifest or matching hash is unavailable, so handle mixed responses.
The asset body is JSON reading content, not an authoring document.

## Optional image-record notifications

`GET /image-input/records/{image_id}/events` is an optional authenticated HTTP
Server-Sent Events feed for an owned image editor record. It returns the current
record first and later change events as `text/event-stream` data. This is not
Socket.IO and is not required for ordinary authoring or player requests.
The endpoint reference shows the type and JSON example of one streamed event.

## Errors, concurrency, and retries

Use the [error envelopes](./errors) and [concurrency contracts](./concurrency)
for the service you call. HTTP status, error bodies, and revision mechanisms
are not interchangeable across the older resource service, the native story
service, and published playback. Never automatically retry an uncertain
non-idempotent write with a new request identity.
