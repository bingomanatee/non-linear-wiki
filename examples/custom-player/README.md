# Choose your own player

A standard Vite vanilla JavaScript tutorial. Open it in StackBlitz, edit the
source, and see the player update in the preview. The build runs in your
browser; nobody needs to keep a cloud workspace running.

[Open in StackBlitz](https://stackblitz.com/fork/github/bingomanatee/non-linear-wiki/tree/main/examples/custom-player?file=src/main.js)

The example reads the published **The Price of Silver** story through Non
Linear's tutorial gateway. It needs no author account, API key, environment
variables, terminal setup, or database. Forking/saving uses the IDE's account
features; simply opening and running the public example does not.

## Try an edit

1. Open `src/style.css` and change the header background color.
2. Change the heading in `index.html`.
3. Read to a choice and select a path. Reload to resume; use Restart to begin
   again. Story content comes from the live service, not a bundled story copy.

## Files

- `index.html`: the page structure.
- `src/style.css`: colors, typography, and responsive layout.
- `src/main.js`: controls and server-offered actions.
- `src/render.mjs`: safe rich-text, illustrations, dialogue, and audio.
- `src/player.mjs`: reader identity, pagination, commands, and resume.
- `src/config.mjs`: the public story and tutorial gateway addresses.

The gateway returns an anonymous reader token, which the sample retains in
local storage and sends as `X-Reader-Token`. It represents only this reader's
progress. Browser requests omit cookies; no third-party cookie permission is
needed. The hosted gateway constrains requests to this published public story
and its reader/media routes. It has no author credential or edit access.

The player reads every `next_from` window before showing the returned
choices. Commands use the service's action IDs, session revision, unique
request ID, and ETag. Conflicts refresh progress without repeating a command.
Choice text comes from the matching content choice, not the command kind.

This is a small presentation example, with no inventory or shop interface.
Unknown rich-text containers preserve child text. It never uses `innerHTML`
for story content. A different story needs an appropriately scoped gateway;
changing a UUID cannot grant access to private content.

## Run locally

Use Node.js 22.12 or newer:

```sh
npm install
npm run dev
```

`npm run build` produces a static site. `npm test` checks the controller.
Manual acceptance: open a fresh browser demo with no running owner workspace;
check illustration, dialogue, pagination, distinct choices, narration,
reload/resume, Restart, and phone layout.
