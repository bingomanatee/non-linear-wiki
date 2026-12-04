import assert from 'node:assert/strict';
import { once } from 'node:events';
import { create_player_server } from './server.mjs';
import { default_story } from './proxy.mjs';

const story_id = process.env.STORY_ID ?? default_story;
const server = create_player_server({ story_id });
server.listen(0, '127.0.0.1'); await once(server, 'listening');
const origin = 'http://127.0.0.1:' + server.address().port;
const base = origin + '/api/studio-api/public/stories/' + story_id;
try {
  const session = await fetch(base + '/session');
  assert.equal(session.status, 200);
  const cookie = session.headers.getSetCookie()[0]?.split(';')[0];
  assert.ok(cookie?.startsWith('non_linear_reader='));
  assert.match(session.headers.getSetCookie()[0], /HttpOnly/);
  const { user } = await session.json();
  const headers = { Cookie: cookie };
  const user_path = base + '/user/' + user.id;
  const first = await fetch(user_path + '?count=2', { headers });
  assert.equal(first.status, 200); assert.ok(first.headers.get('etag'));
  let page = await first.json(); assert.ok(Array.isArray(page.content));
  let etag = first.headers.get('etag');
  const initial = page;
  let windows = 1;
  while (page.next_from !== null && windows < 20) {
    const next = await fetch(user_path + '?count=5&from=' + page.next_from,
      { headers });
    assert.equal(next.status, 200);
    const body = await next.json(); assert.equal(body.from, page.next_from);
    page = body; etag = next.headers.get('etag');
    windows++;
  }
  assert.equal(page.next_from, null, 'Reached the 20-window smoke limit');
  const action = page.session?.available_actions?.[0];
  assert.ok(action, 'No server action offered at the segment boundary');
  const command = async (offered, input) => {
    const response = await fetch(user_path + '/command', {
      method: 'POST', headers: { ...headers, 'Content-Type': 'application/json',
        'If-Match': etag },
      body: JSON.stringify({ action_id: offered.id,
        expected_revision: page.session.revision,
        request_id: crypto.randomUUID(), ...(input ? { input } : {}) }),
    });
    assert.equal(response.status, 200, 'Offered action must succeed');
    etag = response.headers.get('etag'); page = await response.json();
  };
  await command(action, action.options?.length ?
    { avatar_id: action.options[0].id } : undefined);
  const run = page.session.run_id;
  const restart = page.session.run_actions.find(row => row.kind === 'restart');
  assert.ok(restart, 'Restart must be offered by the server');
  await command(restart);
  assert.notEqual(page.session.run_id, run);
  const image = initial.content.find(unit =>
    unit.content?.image)?.content.image;
  if (image) {
    const response = await fetch(origin + '/api' + image, { headers });
    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-type'), /^image\//);
    await response.arrayBuffer();
  }
  const audio = initial.content.flatMap(unit =>
    unit.content?.audio?.clips ?? [])[0]?.audio_url;
  if (audio) {
    const response = await fetch(origin + '/api' + audio, { headers });
    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-type'), /^audio\//);
    await response.arrayBuffer();
  }
  console.log(JSON.stringify({ audio: Boolean(audio), image: Boolean(image),
    action: action.kind, restart: true, story: page.story_title,
    windows, result: 'passed' }));
} finally {
  server.closeAllConnections();
  await new Promise(resolve => server.close(resolve));
}
