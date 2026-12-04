# Choose your own player

A small, editable player for an already published public Non Linear story.
The default is **The Price of Silver**. It uses the anonymous public reader
API, with no author account, API key, bearer token, or database.

## Run

Use Node.js 22 or newer:

```sh
cd examples/custom-player
npm start
```

Open `http://localhost:3000`. No dependency installation is required.
In Codespaces, set port 3000 visibility to Public in the Ports panel and
open it in a new tab so the gateway preserves anonymous reader cookies.
Your browser retains its anonymous reader cookie and last reading window;
reload resumes that browser's run. Restart begins a new run.

To use another eligible published public story:

```sh
STORY_ID=your-public-story-uuid npm start
```

The service still enforces publication and reader access. A private draft
or a story restricted to approved player backends will not become public.

## CodeSandbox or Replit

Import this folder as the project root of a **Node server / VM** sandbox,
then run `npm start` and open its port 3000 preview. The included
`.codesandbox/tasks.json` starts the preview automatically. This needs a
server runtime; a browser-only static sandbox cannot run the cookie proxy.

Replit can run the same folder with the included `.replit` configuration.
For reliable reader cookies, open the preview in its own browser tab.
Sandbox and hosting services may require their own account or running plan.

## Make it yours

- `public/index.html`: the page structure.
- `public/style.css`: colors, typography, spacing, and responsive layout.
- `public/render.mjs`: content presentation, Lexical text, images, and audio.
- `public/app.js`: controls and server-offered actions.
- `public/player.mjs`: session, pagination, choices, commands, and resume.
- `server.mjs` and `proxy.mjs`: the local server and public reader proxy.

The player shows each automatic segment in windows of up to five units.
**Continue reading** follows the returned `next_from`; story choices appear
when the segment's final window is reached. Choice and command IDs always
come from the current server response. Commands include a unique request ID
and session revision; protected writes include the response ETag as
`If-Match`. A stale response refreshes progress without replaying the action.

The sample renders page and conversation text, illustrations, narration
controls, choices, avatar selection, completion, and restart. It is a small
starting point, not a full implementation of inventory/shop interfaces or
every possible rich-text node. Unknown rich-text containers preserve their
child text. Story text is inserted through DOM text nodes, never `innerHTML`.

## Proxy boundaries

The server only contacts `https://nonlinearstory.com` and only exposes
allowlisted public reader/session/image/audio routes for the configured
story. It forwards only the anonymous `non_linear_reader` cookie; author
cookies and authorization headers never leave this server. Reader cookies
remain HttpOnly and are scoped to `/api` locally. Requests use the fixed
Non Linear origin; responses are bounded and are not shared-cacheable.

Do not add an author token, arbitrary target URL, or private authoring route
to this sample. Published content remains subject to its owner's rights.

## Verify

```sh
npm test
npm run smoke
```

Tests run against mocked public responses. `smoke` starts the sample server,
creates an anonymous reader, reads a live published content window and its
following windows (at most 20), submits the exact first offered action, and
uses that isolated reader's offered Restart command. It also checks an
illustration and audio route when offered. It never edits a story or changes
another browser's reader session.

Manual review: check a wide and narrow viewport, illustrations, dialogue,
audio playback, Continue reading, choices, reload/resume, and Restart.
Browser review is separate from the automated tests and live API smoke check.
