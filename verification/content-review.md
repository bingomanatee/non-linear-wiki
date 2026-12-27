# Content review — December 2, 2026

This is a fresh documentation edition. No legacy wiki content was bulk imported.
No story records, schemas, application code, or editions were changed.

## December 27 structured facts

The Facts and Actions guides now cover structures. Checked against the
released application commit `0125dfaa`: its contract, in-app help and source.
The action lines, the branch equation and the count and has tests shown were
run through the application's own action and equation code. Studio's controls
were read from source, and no new screenshot was captured. The native v5
reference snapshot was not regenerated, so it does not list `fact_structure`
yet.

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

The workspace-based attempt was replaced by a standard Vite vanilla project
that runs in each visitor's browser through StackBlitz. Nine controller tests,
the sample's production build, the wiki contract/link checks, and the wiki
build passed. The source ZIP matches the download served by the live wiki.

The published tutorial's actual launch link created a fresh editable browser
project and started Vite without terminal or environment setup. Browser checks
against the permanently hosted tutorial gateway verified illustration,
dialogue, pagination, distinct rich-text choice labels, an offered choice into
the next segment, reload/resume, narration time advancing, and Restart.
A temporary CSS edit changed the preview header immediately through Vite hot
reload; the original theme was restored. No author credential was supplied.
The wiki and player passed desktop and 390px visual review without horizontal
overflow. The old Codespace was stopped, then the StackBlitz preview was
reloaded and successfully read the live story again. Wiki search returned
the new tutorial and its sections. These checks are separate from the former
Codespaces checks.

The gateway remains on Non Linear's existing web host. Only the public tutorial
story's reader and media routes are exposed. Anonymous progress uses an
explicit reader token; cookies and author credentials are not forwarded from
the browser. This removes the third-party-cookie requirement of an IDE embed.

Published wiki source: `986b8f34726c6d0bff9e31bd6cab405d2ddc0185`.
Deployment archive SHA-256:
`117fb34d00bbb991b747894d9cbd65297c447f760a9af9845783f2ef6cdd561e`.


## December 6 native v5 and MCP audit

All 73 Markdown pages were inventoried against current owning sources.
`v5-wiki-audit.json` records each path and content hash. Native `/v5/`
authoring now has its own complete HTTP contract, exact resource registry,
TypeScript download and HOW/WHY guides for choices/state, collections and
source decorators. Retained controller references are explicitly compatibility
material; schema5 document markers do not make them native `/v5/` routes.

The MCP generator copies the actual reviewed application contract. It no
longer reconstructs eight tools from old HTTP types. All 18 registered tools
and two explicitly optional proposals have schema-checked examples and
TypeScript declarations. Fresh chats discover their connected story before
reading wiki guidance. Native `code` targeting includes scalar and exact
composite identities; TypeScript/GDScript remain opaque source, not execution.

Executed local checks cover links in 73 pages, 256 retained HTTP operation
contracts, 20 MCP examples and 43 declaration modules. VitePress built
successfully. Chrome visual review inspected the rendered MCP guide at its
default desktop viewport and collections at 390x844; local GDScript search
returned and opened the decorator guide. Existing fonts, branding, responsive
menu and readable text were retained. No new Studio screenshot acceptance
is claimed. Live publication and endpoint/client checks remain release evidence.


## December 27 Story State purpose

The Story State guide now says what the board is for, how it fits with Facts
and Story Flow, and that nothing on it runs. Checked against application
commit `1fafb3e1`: no player source reads Story State flows, stages or
branches. The new wording, tab label and in-app help were viewed in a local
Studio. The December 2 screenshot predates the "(planning)" tab label.
