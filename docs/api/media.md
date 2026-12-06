# Images, published assets, and audio

Media is delivered separately from story structure and block JSON. Follow
service-returned references; do not build direct storage URLs or put upstream
credentials in a browser.

## Native v5 media and collections

For v5 authoring, use `POST /v5/stories/{story_id}/images/query`,
`PUT /v5/stories/{story_id}/images/{image_id}` for raw image uploads, and
`GET /v5/stories/{story_id}/images/{resource}/{record_id}` for private image
URLs. Read the [native contract](./native-v5) for exact bodies and selectors.
Shared assets use `artwork`, collection memberships and contextual tags;
source and rendered Rive fallbacks retain distinct asset identities.

Audio bytes use the authorized native upload/file endpoints, while clip
metadata, audio collections, ordered playlists and attachments use ordinary
resource queries/changes. [Collections](./collections) explains reuse and
intentional repeated clips. Native preview/published audio routes are listed
in [preview and reading](./preview).

The remaining paths below document compatibility delivery used by existing
players. A source URL or file is not an authoring token.

## Compatibility author images

`GET /studio-api/stories/{story_id}/images/{type}/{image_id}` requires author
permission for that story. `type` is `blob`, `page`, `option`, or `inline`.
Use IDs returned by native content; a content ID and an image-blob ID are not
interchangeable. `slot=display` is the default; `slot=source` requests the
original author image. `path` identifies an inline image by dot-separated
nonnegative child indices, at most 64 indices. Current source requires it for
an inline image query. The compatible controller has its own runtime checks.

The response is raw `image/*` bytes, `Cache-Control: private, no-store`, and
`X-Content-Type-Options: nosniff`. Current-source editor images set an ETag and
support `If-None-Match`/304. A `v` query marker in a returned editor URL is a
cache version, not permission to read another edition.

The legacy `/image-input/records` HTTP family separately manages owned image
records, editor leases, generation, display files, and source files. Its exact
requests and native editor-data schemas are in the
[image-record reference](./reference/server-image-records-controller). An
image record belonging to another author is not made editable by attaching its
UUID to a story. AI-generation routes can consume account credits; the MCP
contract does not include an image-generation tool.

## Published images and payloads

`GET /studio-api/public/stories/{story_id}/images/{type}/{image_id}` resolves
the
currently eligible published edition and enforces reader origin and player
policy. It delivers the display rendition, not the private source slot.
Image queries can require an inline `path`. Response bytes use their actual
image content type and `X-Content-Type-Options: nosniff`.

With `delivery=s3`, reading responses may include a `content_url` referring to
an immutable JSON page body and separately returned session-specific choices.
Read the body through its provided authorized URL and combine the choices
from the live response. Do not cache and replay another reader's choice token.
A deployment can return inline content as a fallback; clients must support
mixed inline/reference windows.

The player's Lambda may retrieve private published S3 objects directly using
its scoped role. That is server-side infrastructure, not an author credential
or an extra public authoring API. Its public reading paths follow the same
player contract. Withdrawal and authorization must still be enforced; a cache
must not turn a protected story into a permanent public download.

## Published narration extension

The deployed narration extension uses:

```http
GET /studio-api/public/stories/{story_id}/audio/{edition_id}/{source_id}/{part}
```

| Parameter | Contract |
| --- | --- |
| `story_id` | Story UUID |
| `edition_id` | UUID of the eligible currently published edition |
| `source_id` | Narration source UUID supplied in reading metadata |
| `part` | Decimal integer 1–32, without a leading zero |

```ts
interface PublishedAudioRequest {
  story_id: string;
  edition_id: string;
  source_id: string;
  part: number; // Integer 1–32.
}
type PublishedAudioResponse = ArrayBuffer; // Raw audio/mpeg bytes.
interface PublishedAudioClip {
  audio_url: string;
  bytes: number;
  duration_seconds: number;
  part: number;
  sha256: string;
}
```

```json
{
  "request": {
    "method": "GET",
    "path": "/studio-api/public/stories/00000000-0000-4000-8000-000000000001/audio/00000000-0000-4000-8000-000000000010/00000000-0000-4000-8000-000000000020/1"
  },
  "response": {
    "status": 200,
    "headers": { "Content-Type": "audio/mpeg" },
    "body_file": "narration-part-1.mp3"
  }
}
```

This JSON describes the exchange; the response body itself is audio, not JSON.

A successful response is raw `audio/mpeg` with `Cache-Control: no-store` and
`X-Content-Type-Options: nosniff`. The source caps a clip at 8 MiB. Missing
clips,
invalid parts, or an edition that is no longer current return 404
`resource_missing`. The controller checks publication before and after loading
the clip so a changed live edition cannot knowingly return an old clip.

Reading metadata can include `audio` with `edition_id`, `source_id`, and
`clips`. Each clip has `audio_url`, `bytes`, `duration_seconds`, `part`, and
`sha256`. Request the supplied URL, rather than guessing source IDs from prose.

The narration controller source used for this extension does not forward the
incoming player-credential headers when resolving publication. Its behavior
for targeted stories therefore must be verified/fixed before a client assumes
that authorizing ordinary reading also authorizes narration. Do not bypass
that failure by exposing private S3 paths.

This extension is documented separately from the two baseline source profiles;
its compiled deployment is not evidence that every newer authoring endpoint
is also live.
