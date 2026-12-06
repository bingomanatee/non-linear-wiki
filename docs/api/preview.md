# Native preview and published reading

Use `/v5/preview/stories/{story_id}` for an authorized editing preview and
`/v5/player/stories/{story_id}` for a published reader. These are distinct
from the compatibility routes retained below.

## Native v5 session workflow

| Method | Path after the selected prefix | Purpose |
| --- | --- | --- |
| POST | `/sessions` | Start a run with JSON `{}` |
| GET | `/frame?from=0&count=5` | Read a content window |
| POST | `/choices` | Advance with `{ "choice": "<returned-choice>" }` |
| POST | `/commands` | Submit a native session command |
| GET | `/history` | Read retained history |
| GET | `/history-images/{ticket}` | Retrieve an authorized historical image |
| GET | `/media/{resource}/{id}` | Read scoped story imagery |
| GET | `/audio-clips/{audio_id}` | Read an attached audio clip |

Retain the returned signed cookie. The preview uses `non_linear_preview_v5`;
the published reader uses `non_linear_reader_v5`. Preview requests
also recheck the author session or story-scoped author token on every request.
A reader ID, a choice label or a guessed destination does not grant access.

Frames return `{ "etag": "...", "frame": { ... } }` and an ETag header.
Use the exact returned choice and `If-Match` value for protected advances.
Commands have `action_id`, `expected_revision`, `request_id`, and optional
native `input`; do not substitute `{ "command": "restart" }`.
Content windows permit at most five units; history permits fifty entries.

Starting a preview creates a fresh run at the current draft revision. A draft
change during a run can return `story_changed`; start a new preview rather
than silently mixing draft versions. An edition reader remains attached to its
resolved publication. Saving a draft does not publish it.

MCP `preview_flow` returns saved prose as Markdown or inert HTML. It does not
execute a full reader session. Test every choice, fact update and automatic
branch in the actual player, including fallback, joins and saved state.

## Simulated MCP test runs

The source-implemented `test_player` tool executes the native draft engine
without writing public reader progress. Its production rollout is separate
from the verified authoring endpoint. See [test the draft through MCP](./test-player)
for bounded events, returned choice IDs and revision-bound session tokens.

## Compatibility reading routes


Draft playback requires an authoring session and permission to the story.
Published reading uses a different route and an anonymous reader session where
publication and access settings allow it. Reading progress does not rewrite the
source story.

## Draft preview

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/story/{story_id}/user/{user_id}` | Read playback content |
| POST | `/story/{story_id}/user/{user_id}` | Advance with a choice |
| POST | `/story/{story_id}/user/{user_id}/command` | Send a playback command |
| GET | `/story/{story_id}/user/{user_id}/history` | Read playback history |

Use the authenticated user's ID for private draft playback. Do not substitute
another user's ID. The server checks the identity as well as story ownership.

A choice request has a JSON object containing `choice`. Use the choice value
returned by the player response, not a destination guessed from its label.

```json
{ "choice": "returned-choice-value" }
```

Playback responses can include an `ETag`. Send that value as `If-Match` when
advancing a session that requires concurrency protection. Keep progress updates
sequential; simultaneous advances are not separate independent reads.

## Published reading

The published prefix is `/studio-api/public/stories/{story_id}`:

| Method | Suffix | Purpose |
| --- | --- | --- |
| GET | `/session` | Establish or recover the reader identity |
| GET | `/user/{user_id}` | Read published playback |
| POST | `/user/{user_id}` | Advance the reader |
| POST | `/user/{user_id}/command` | Run a reader command |
| GET | `/user/{user_id}/history` | Read the reader's history |

Keep the reader cookie set by `/session` and use its returned `user.id`.
Targeted stories also require the approved player backend's credential. The
server resolves an eligible published edition; a private authoring draft is not
made public by knowing its UUID.

Image URLs and media metadata are returned by the service. Follow those
supported delivery routes rather than building direct storage URLs.

## Publication capture

`POST /studio-api/stories/{story_id}/editions/{edition_id}/capture` captures an
edition for an authorized publishing workflow. It is not a complete public
publish endpoint. Capture does not itself grant approval, public visibility, or
permission to edit someone else's story.
