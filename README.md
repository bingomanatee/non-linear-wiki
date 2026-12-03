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

## Releases

See `deployment.md` for hosting and release steps. Publishing the website does
not change story records, application code, databases, or published editions.
