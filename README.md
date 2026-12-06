# Non Linear Wiki

Public documentation for Non Linear. Markdown, images, and VitePress live in
this repository. The website needs no application server or database.

Production: https://wiki.nonlinearstory.com

## Local use

Node.js 22 or newer:

```sh
npm ci
npm run check
npm run dev
```

`npm run build` produces `docs/.vitepress/dist`. `npm run preview` serves that
build locally. Search is built from the documentation and runs in the browser.

## Editing

Edit the Markdown under `docs/`. Keep examples aligned with the deployed
application, add source evidence to `verification/content-review.md`, and
update fresh screenshots when the interface changes. See `docs/contributing.md`.

The existing Wiki.js instance and database have not been deleted. This is a
curated replacement, not a wholesale export.

## Custom player example

`examples/custom-player` is a standard Vite vanilla JavaScript tutorial.
Its StackBlitz example runs in each visitor's browser, using the hosted
public-story tutorial gateway. No owner workspace needs to stay active.

`npm run example:build` regenerates the downloadable source and IDE launcher.
`npm run check` detects stale copies. Run the sample's `npm test` and
`npm run build` when changing its controller or source.

## Releases

See `deployment.md` for hosting and release steps. Publishing the website does
not change story records, application code, databases, or published editions.

## API contracts

`npm run reference:build` regenerates external endpoint pages, OpenAPI,
TypeScript declarations, and schema-checked JSON examples from the pinned,
external-only snapshots under `verification/api-sources`. MCP prose remains
editable; its marked type/example sections regenerate from the tool schemas.
`npm run check` checks links, route/example coverage, OpenAPI validity, MCP
schemas, and TypeScript declaration modules. It fails on opaque numbered
Record aliases and on broadening an empty preview document dictionary.

For a new application release, run `scripts/extract-api.mjs` against the owning
source checkout, `scripts/enrich-api.mjs` against its built native validators,
and native source-example checks before updating snapshots with
`scripts/snapshot-api.mjs`. These are local source inspections, not production
HTTP tests or story mutations. Inspect changed native contracts and availability
before regenerating; do not claim a source checkout is the hosted deployment.


## Native v5 and MCP documentation

The native v5 resource registry, public TypeScript declarations and exact MCP
contract are reviewed snapshots of the owning application, not reconstructed
from the retained compatibility HTTP adapters. To update them after reviewing
the owning changes:

```sh
node scripts/snapshot-native.mjs /absolute/path/to/non-linear
npm run reference:build
npm run check
npm run build
```

`verification/native-v5-source.json` identifies the owning source and whether
it contained uncommitted changes when sampled. `build-native-catalog.mjs`
renders every declared native field. MCP examples/types are checked against
the exact snapshot; build-mcp never independently invents a tool contract.
The retained controller references are labelled compatibility material.

The MCP's documentation bundle consumes these canonical Markdown pages with
a source revision. Authoring recipes, collections and decorators explain
purpose as well as fields. Keep those guides aligned when changing contracts.
