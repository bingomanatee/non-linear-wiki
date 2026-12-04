import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { default_story, proxy, valid_story } from './proxy.mjs';

const assets = { '/': ['index.html', 'text/html'],
  '/style.css': ['style.css', 'text/css'],
  '/app.js': ['app.js', 'text/javascript'],
  '/player.mjs': ['player.mjs', 'text/javascript'],
  '/render.mjs': ['render.mjs', 'text/javascript'] };

export function create_player_server({ story_id = default_story,
  fetch_impl = fetch } = {}) {
  if (!valid_story(story_id))
    throw Error('STORY_ID must be a public story UUID');
  return createServer(async (request, response) => {
    if (request.url.startsWith('/api/'))
      return proxy(request, response, { fetch_impl, story_id });
    if (request.method !== 'GET') return response.writeHead(405).end();
    if (request.url === '/config.json') return response.writeHead(200, {
      'Content-Type': 'application/json', 'Cache-Control': 'no-store',
    }).end(JSON.stringify({ story_id }));
    const asset = assets[request.url];
    if (!asset) return response.writeHead(404).end();
    try {
      const file = new URL('./public/' + asset[0], import.meta.url);
      const body = await readFile(file);
      response.writeHead(200, { 'Content-Type': asset[1] + '; charset=utf-8',
        'X-Content-Type-Options': 'nosniff',
        'Content-Security-Policy': "default-src 'self'; img-src 'self'; " +
          "media-src 'self'; style-src 'self'; script-src 'self'; " +
          "connect-src 'self'; base-uri 'none'; form-action 'none'",
      }).end(body);
    } catch { response.writeHead(500).end(); }
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const server = create_player_server({ story_id: process.env.STORY_ID });
  server.listen(Number(process.env.PORT ?? 3000), '0.0.0.0', () =>
    console.log('Custom player listening on port ' + server.address().port));
}
