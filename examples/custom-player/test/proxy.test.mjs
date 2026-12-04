import assert from 'node:assert/strict';
import { once } from 'node:events';
import test from 'node:test';
import { create_player_server } from '../server.mjs';
import { allowed_route, default_story, local_cookie, public_cookie }
  from '../proxy.mjs';
const reader = '00000000-0000-4000-8000-000000000001';
const base = '/api/studio-api/public/stories/' + default_story;
async function running(fetch_impl, work) {
  const server = create_player_server({ fetch_impl });
  server.listen(0, '127.0.0.1'); await once(server, 'listening');
  try { await work('http://127.0.0.1:' + server.address().port); }
  finally {
    server.closeAllConnections();
    await new Promise(resolve => server.close(resolve));
  }
}
test('only configured public routes and bounded queries are allowed', () => {
  for (const [path, method] of [
    [base + '/session', 'GET'], [base + '/user/' + reader, 'POST'],
    [base + '/user/' + reader + '/command', 'POST'],
    [base + '/user/' + reader + '/history?from=3&count=12', 'GET'],
    [base + '/images/page/' + reader + '?slot=display&v=2', 'GET'],
    [base + '/audio/' + reader + '/' + reader + '/1', 'GET'],
  ]) assert.ok(allowed_route(path, method, default_story), path);
  for (const [path, method] of [
    ['/api/studio-api/stories/' + default_story, 'PUT'],
    [base + '/session?target=https://example.com', 'GET'],
    [base + '/session', 'POST'],
    [base + '/user/' + reader + '/command', 'GET'],
    [base + '/user/' + reader + '?from=10001', 'GET'],
    [base + '/user/' + reader + '?count=5&count=6', 'GET'],
    [base + '/images/page/' + reader + '?path=../../secret', 'GET'],
    [base + '/%2e%2e/session', 'GET'],
    [base.replace(default_story, reader) + '/session', 'GET'],
  ]) assert.equal(allowed_route(path, method, default_story), null, path);
});
test('reader cookies exclude author identity and remain HttpOnly', () => {
  assert.equal(public_cookie('session=private; non_linear_reader=abc.def; ' +
    'other=secret'), 'non_linear_reader=abc.def');
  assert.equal(public_cookie('non_linear_reader=bad%0dvalue'), '');
  assert.equal(local_cookie('author=secret; Path=/'), null);
  assert.equal(local_cookie('non_linear_reader=abc.def; Domain=.example.com;' +
    ' Path=/studio-api; Max-Age=30; Secure; SameSite=None'),
  'non_linear_reader=abc.def; Path=/api; HttpOnly; SameSite=Lax; Max-Age=30');
});
test('running proxy strips credentials, pins origin and rewrites cookies',
  async () => {
    let observed;
    await running(async (url, options) => {
      observed = { url, options };
      return new Response(JSON.stringify({ user: { id: reader } }), {
        headers: { 'Content-Type': 'application/json', ETag: '"1:2"',
          'Set-Cookie': 'non_linear_reader=token.sig; Path=/; Secure' },
      });
    }, async origin => {
      const result = await fetch(origin + base + '/session', { headers: {
        Cookie: 'author=secret; non_linear_reader=reader.sig',
        Authorization: 'Bearer author-secret', Origin: 'https://evil.invalid',
      } });
      assert.equal(result.status, 200);
      assert.equal(observed.url,
        'https://nonlinearstory.com' + base.slice(4) + '/session');
      assert.equal(observed.options.headers.Origin,
        'https://nonlinearstory.com');
      assert.equal(observed.options.headers.Cookie,
        'non_linear_reader=reader.sig');
      assert.equal(observed.options.headers.Authorization, undefined);
      assert.equal(result.headers.get('etag'), '"1:2"');
      assert.match(result.headers.getSetCookie()[0], /Path=\/api; HttpOnly/);
      assert.equal((await fetch(origin + '/api/author')).status, 404);
    });
  });
test('oversized JSON and upstream redirects are rejected', async () => {
  await running(async () => new Response(null,
    { status: 302, headers: { Location: 'https://example.com/private' } }),
  async origin => {
    assert.equal((await fetch(origin + base + '/session')).status, 502);
    assert.equal((await fetch(origin + base + '/user/' + reader, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ choice: 'x'.repeat(9000) }),
    })).status, 413);
    assert.equal((await fetch(origin + '/../../server.mjs')).status, 404);
  });
});
