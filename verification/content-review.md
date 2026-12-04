# Content review — December 2, 2026

This is a fresh documentation edition. No legacy wiki content was bulk imported.
No story records, schemas, application code, or editions were changed.

## Evidence

- Nine screenshots were captured from the live Studio for Story Flow,
  Conversations, Story State, People, Places, Facts, Inventory, Actions, Access.
  The Access screenshot displays no credential. Empty states were retained
  rather than populating a real story for documentation.
- Editor guides were checked against those pages and the compatible Studio's
  colocated help. Context exposure, jump labels, typography, and conversation
  previews were reviewed against the latest deployed editor changes.
- Story State's help explicitly states that it is a planning tool, whose rules
  the preview player does not execute. This is stated in both its guide and the
  review-status page, with user confirmation of the intended limitation.
- The authoring API was reviewed against StoriesController, StoriesService,
  StoryAuth and the shared auth/session implementation in the compatible
  story-server source. Preview routes were reviewed against PlayerController
  and ReaderController. New development-only resource APIs were not advertised.
- Author tokens and the eight MCP core tools, including OAuth connection, are
  implemented in schema 5 source. The wiki distinguishes that implementation
  from unverified deployment and a particular external client connection.
  The docs do not invent token endpoints or instruct authors to use database
  writers, administrator cookies, or server signing secrets.
- Principles articles are newly written practical advice. External references
  link to inkle's first-party tutorial and tool documentation; no old wiki
  passages, screenshots, or speculative research claims were copied.

## Verification scope

Local link and image checks and a complete static build are required. Desktop
and narrow viewport checks cover branding, sidebar/menu, local search, guide
screenshots, and API code blocks. Recorded release checks belong in release.json.

During read-only navigation, the separate legacy story definition and direct
private draft-preview entry did not load successfully. No content changes or
repair were attempted as part of the wiki conversion. The guide does not use
an error screen as a successful preview illustration.

## Dependencies

VitePress is pinned to its stable 1.6.4 release and Vue to 3.5.46. Remaining
npm advisories are in the build/development tool chain; no Node server or
node_modules is deployed. The development server binds to loopback only.

## Direct API hostname

Verified HTTPS GET `/studio-api/session` on both `api.nonlinearstory.com`
and `nonlinearstory.com`: both reject unauthenticated requests with HTTP 401.
The API overview now distinguishes the direct host from Studio's same-origin
proxy and relative browser examples. No credentials were used for this check.

## Expanded external API pass

External-only HTTP source inventory is now covered by OpenAPI, TypeScript,
and JSON examples. Current source and compatible source remain separate.
The eight-tool MCP v5 includes native-only writes and read-only previews;
creation and movement remain separately marked recommendations. Internal
system and Socket.IO APIs are excluded. See `api-contract-review.md`.

## Version 5 alignment

The new source snapshot, native document examples, TypeScript declarations and
MCP profile use schema 5. Canonical schema 3 import changes version markers
without replacing records or identities. Production v4 remains on its separate
protocol 2 deployment and database; the compatible source and example models
remain historical schema 2. No production or author content is edited by this
documentation pass. The isolated new database is `nonlinear_v5_story`.

Regenerated checks cover 132 current and 124 compatible HTTP operations, ten
MCP input/output examples, and 22 declaration modules. Native Zod request
checks pass for the 29 selected current-source operations. Tool failures use
JSON text content with `isError: true`; only successful results use the tool's
`structuredContent` schema.

## Custom player example

The public Silver story was read through the deployed public-reader API.
The standalone Node.js example passed twelve tests and a live isolated-reader
check covering pagination, an offered choice, offered Restart, illustration
and narration delivery. It uses no author credential or database connection.
The wiki guide passed desktop and 390px layout review. A GitHub Codespaces
workspace ran the actual sample on port 3000 with public forwarding. Browser
review verified illustrations, dialogue, pagination, distinct rich-text choice
labels, an offered choice into the next segment, reload/resume, narration
playback, and Restart. At 390px, content had no horizontal overflow. The
preview remains available only while that workspace is active.

Browser review caught and fixed the native-fetch receiver binding and missing
choice labels. Regression tests cover both. Private Codespaces forwarding
returned a forbidden reader response; the guide requires public forwarding
for this public-story sample.
