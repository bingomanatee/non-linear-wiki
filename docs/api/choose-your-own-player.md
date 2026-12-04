# Choose your own player

Use Non Linear for story playback and build your own reading interface. This
small example runs in a Node.js workspace and lets you edit ordinary HTML,
CSS, and JavaScript. It starts with the published, public Silver story.

[Open the editable player](/examples/custom-player.html),
[download the example](/examples/custom-player.zip), or
[browse its source](https://github.com/bingomanatee/non-linear-wiki/tree/main/examples/custom-player).

## Run it

Open the example in **GitHub Codespaces**, choose the **Choose your own
player** configuration and the smallest machine, then create the workspace.
GitHub sign-in and available Codespaces usage are required. In the workspace
terminal, start the sample:

```sh
cd examples/custom-player
npm start
```

In the **Ports** panel, right-click port `3000`, select **Port Visibility →
Public**, then open its preview in a new tab. The sample exposes only this
public story's reader routes. Public forwarding also preserves its anonymous
reader cookie through the Codespaces gateway.

The player creates an anonymous reader session, loads the public story,
and presents the actions returned by Non Linear. No author login or
Non Linear API key is needed. Edit the files, then refresh the preview.

The preview runs while your workspace is active. Stop the workspace when
finished. The host's included usage and spending limits apply; this is a
development example, not permanent production hosting.

## Other hosts and local use

The same files run in a **CodeSandbox VM** with available credits, or a
**Replit** Node.js workspace. A browser-only static sandbox cannot run the
small server that handles reader cookies.

After importing the extracted example as the project root, run:

```sh
npm start
```

Open the port `3000` preview. Keep any `PORT` supplied by the host; the server
uses `3000` when none is set. Locally, use Node.js 22 or newer and open
`http://localhost:3000`.

## Make it yours

In Codespaces, the sample files are under `examples/custom-player/`.

- `public/index.html`: change the page structure.
- `public/style.css`: change colors, type, spacing, and layout.
- `public/app.js`: connect interface controls to playback.
- `public/render.mjs`: change how story content appears.
- `public/player.mjs`: reuse the playback controller in another interface.

To read another published public story, set `STORY_ID` in your workspace's
environment settings, then restart the server. The default is
`97d78199-c3b2-4e96-8124-773406edb04f`.

## How it connects

The browser calls the example's `/api` path. `server.mjs` forwards only the
supported public-reader routes to `https://nonlinearstory.com`, retaining the
anonymous reader cookie. It is a fixed reading proxy, not an authoring API.
Use the actions returned by the service rather than inventing destinations.

See [published reading](./preview#published-reading) for the session and
playback routes, and [media delivery](./media) for image and audio behavior.
Protected stories need a separately configured
[player backend](./player-access); this example is for public stories.
