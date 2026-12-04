# Choose your own player

Build a custom reader with the standard **Vite vanilla JavaScript** demo.
Open the project, edit the code, and see the result in its browser preview.
It reads the published public **The Price of Silver** story from Non Linear.

[Open in StackBlitz](https://stackblitz.com/fork/github/bingomanatee/non-linear-wiki/tree/main/examples/custom-player?file=src/main.js)

[Download the example](/examples/custom-player.zip) or
[browse the source](https://github.com/bingomanatee/non-linear-wiki/tree/main/examples/custom-player).

## Try it

1. Open the example. StackBlitz starts Vite in your browser and opens the
   player preview. No author login, API key, or environment setup is needed.
2. Read a few passages with **Continue reading**, then choose a story path.
3. Change the header color in `src/style.css`. The preview updates as you edit.
4. Reload the player preview to resume. **Restart** begins a new reading run.

Every visitor runs their own browser demo. It does not depend on an author
keeping a Codespaces workspace or CodeSandbox Devbox awake. The IDE's account
features apply when saving a personal fork.

[Vite uses StackBlitz for its online examples](https://vite.dev/guide/#trying-vite-online),
and this project follows its ordinary `dev`, `build`, and `preview` scripts.

## Make it yours

- `index.html`: change the page structure.
- `src/style.css`: change colors, typography, spacing, and layout.
- `src/main.js`: connect controls to playback.
- `src/render.mjs`: change how text, dialogue, pictures, and audio appear.
- `src/player.mjs`: reuse the playback controller in another interface.

For example, the **Continue reading** button calls `player.more()`. That
follows the returned `next_from` window. Once the segment is complete,
`player.actions()` supplies the available actions. The button label comes
from the content choice with the same ID; clicking sends that offered ID.

The controller includes the current revision, a unique request ID, and ETag
with commands. A stale command refreshes progress and asks the reader to
choose again rather than replaying the write automatically.

## How it connects

`src/config.mjs` identifies the public story and the hosted tutorial gateway.
The sample calls `/session` to obtain an anonymous reader ID and token, then
sends that token as `X-Reader-Token` on progress requests. It retains the token
and current reading window in local storage. Requests omit browser cookies,
so the demo also works when third-party cookies are blocked.

The gateway forwards only this public story's supported reader and media
routes. It has no author credential or story-editing access. This demo uses
live story responses, not a mock API or exported story copy.

The gateway is scoped to the tutorial story. For another story, configure a
suitable reader backend; changing a UUID does not bypass story access.
See [published reading](./preview#published-reading),
[media delivery](./media), and [player access](./player-access).

## Run locally or publish your interface

With Node.js 22.12 or newer, extract the download and run:

```sh
npm install
npm run dev
```

`npm run build` creates ordinary static files in `dist/`. Those files can be
served by a static host; the hosted tutorial gateway handles live reading.
