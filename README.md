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

`examples/custom-player` is a dependency-free Node.js sample for an openly
published story. It runs in a Node server workspace such as a CodeSandbox VM.
The wiki itself remains static; the sample server runs in the reader's IDE.
The included Codespaces configuration forwards the player on port 3000.
Start it with `cd examples/custom-player` and `npm start`.

After changing the example, run `npm run example:build` to regenerate its
download and workspace launcher. `npm run check` detects stale copies.
`npm run build` also regenerates these assets before building the wiki.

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
