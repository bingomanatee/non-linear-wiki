# Review status

The wiki was audited against the owning native v5 API, current MCP tool
contract and normalized resource registry on **December 6, 2026**. The
[API overview](./api/) now distinguishes current `/v5/` authoring from the
retained controller compatibility references.

## Reviewed documentation

- Every Markdown page was inventoried for version, API and MCP drift.
- The exact MCP schema now replaces the independently reconstructed eight-tool
  specification. The 18-tool live authoring surface and the source-implemented
  `test_player` addition are documented separately; two optional proposals
  remain explicitly unregistered.
- Native routes, TypeScript declarations and the complete closed field catalog
  cover choices, state-driven Story Flow branches, facts/actions, inventory,
  dialogue, characters, places, artwork, audio collections and playlists,
  production staging and opaque decorator source.
- Source writing/readback covers TypeScript and GDScript with exact resource
  targeting. Execution remains the consuming engine's responsibility.
- HOW/WHY guides explain shared memberships, ordered/repeated clips, reference
  identity, branching, revision conflicts, retries and player verification.
- Retained compatibility controller pages are explicitly labelled and link to
  native v5. Their source snapshots are preserved rather than misrepresented
  as the new HTTP API.

## Evidence boundaries

Editor screenshots were captured on December 2, 2026. They remain historical
illustrations of the checked editor; this source audit does not claim fresh
visual acceptance of every current dialog. Story State's planning canvas
remains distinct from executable state-driven branches in Story Flow.

An exact source snapshot, schema/example/link checks and a successful static
build establish documentation consistency. The public MCP endpoint and OAuth
discovery were verified on December 6, 2026. Unauthenticated initialization
was rejected. Authenticated
production MCP authoring and each external client connection still require
their own live checks. Release receipts record those checks rather than
inferring them from a page's presence.

The older Wiki.js source and database remain untouched. This wiki is the
file-based static site backed by its GitHub repository.
