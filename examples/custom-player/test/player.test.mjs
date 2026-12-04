import assert from 'node:assert/strict';
import test from 'node:test';
import { Player } from '../src/player.mjs';
import { media_url } from '../src/render.mjs';
import { story_id as default_story, gateway } from '../src/config.mjs';
const storage = () => {
  const values = new Map();
  return { getItem: key => values.get(key),
    setItem: (key, value) => values.set(key, value) };
};
function window(from, next_from, revision = 1) {
  return { content: [{ type: 'page', step: from + 1,
    content: { text: 'Passage' } }], from, next_from, story_title: 'Test',
  session: { run_id: 'run', revision, mode: 'playing',
    available_actions: [{ id: 'offered-choice', label: 'Go', kind: 'choose' }],
    run_actions: [{ id: 'restart-id', kind: 'restart' }] } };
}
function transport(handler) {
  const calls = [];
  return { calls, fetch_impl: async (url, options) => {
    calls.push({ url, options });
    const data = await handler(url, options);
    return data instanceof Response ? data : new Response(JSON.stringify(data),
      { headers: { ETag: '"1:' + (data.session?.revision ?? 1) + '"' } });
  } };
}
test('cross-site previews omit cookies and resume using the reader token',
  async () => {
    const local = storage();
    const mock = transport(url => url.endsWith('/session') ?
      { user: { id: 'reader' }, reader_token: 'anonymous-reader' } :
      window(0, null));
    const create = () => new Player({ story_id: default_story, gateway,
      storage: local, fetch_impl: mock.fetch_impl });
    await create().start();
    assert.match(mock.calls[0].url, /^https:\/\/nonlinearstory.com/);
    assert.equal(mock.calls[0].options.credentials, 'omit');
    assert.equal(mock.calls[1].options.headers['X-Reader-Token'],
      'anonymous-reader');
    await create().start();
    assert.equal(mock.calls[2].options.headers['X-Reader-Token'],
      'anonymous-reader');
    assert.equal(mock.calls[2].options.credentials, 'omit');
  });
test('offered commands use the matching rich-text choice label', () => {
  const player = new Player({ story_id: default_story, storage: storage() });
  const text = { root: { children: [{ text: 'Follow the silver' }] } };
  player.state.units = [{ type: 'choice', content: {
    choices: [{ id: 'offered-choice', text }] } }];
  assert.equal(player.action_text({ id: 'offered-choice', kind: 'choose' }),
    text);
  assert.equal(player.action_text({ id: 'end', kind: 'complete' }),
    'Finish story');
});
test('the transport is invoked without an accidental player receiver',
  async () => {
    const player = new Player({ story_id: default_story, storage: storage(),
      fetch_impl: async function (url) {
        assert.equal(this, undefined);
        const data = url.endsWith('/session') ?
          { user: { id: 'reader' }, reader_token: 'anonymous-reader' } : window(0, null);
        return new Response(JSON.stringify(data));
      } });
    await player.start();
    assert.equal(player.state.error, '');
    assert.equal(player.state.title, 'Test');
  });
test('next_from is read before actions; commands use offered IDs and ETag',
  async () => {
    const mock = transport((url, options) => {
      if (url.endsWith('/session')) return { user: { id: 'reader' }, reader_token: 'anonymous-reader' };
      if (options.method === 'POST') return window(0, null, 2);
      return url.includes('from=5') ? window(5, null) : window(0, 5);
    });
    const player = new Player({ story_id: default_story, storage: storage(),
      fetch_impl: mock.fetch_impl });
    await player.start(); assert.deepEqual(player.actions(), []);
    await player.action('offered-choice');
    assert.equal(mock.calls.length, 2);
    await player.more(); assert.equal(player.state.units.length, 2);
    await player.action('invented-choice');
    assert.equal(mock.calls.length, 3);
    await player.action('offered-choice');
    const post = mock.calls.at(-1);
    assert.match(post.url, /\/command$/);
    assert.equal(post.options.headers['If-Match'], '"1:1"');
    const command = JSON.parse(post.options.body);
    assert.equal(command.action_id, 'offered-choice');
    assert.equal(command.expected_revision, 1);
    assert.ok(command.request_id); assert.equal(player.state.units.length, 1);
  });
test('a stale action refreshes progress without replaying the POST',
  async () => {
    const mock = transport((url, options) => {
      if (url.endsWith('/session')) return { user: { id: 'reader' }, reader_token: 'anonymous-reader' };
      if (options.method === 'POST') return new Response(
        JSON.stringify({ error: 'revision_conflict' }), { status: 409 });
      return window(0, null);
    });
    const player = new Player({ story_id: default_story, storage: storage(),
      fetch_impl: mock.fetch_impl });
    await player.start(); await player.action('offered-choice');
    assert.equal(mock.calls.filter(call => call.options.method === 'POST')
      .length, 1);
    assert.equal(mock.calls.at(-1).options.method, 'GET');
    assert.equal(player.state.error, 'Progress changed. Choose again.');
    assert.equal(player.state.busy, false);
  });
test('browser resume retains its window; restart uses the offered command',
  async () => {
    const local = storage();
    const mock = transport(url => url.endsWith('/session') ?
      { user: { id: 'reader' }, reader_token: 'anonymous-reader' } :
        window(url.includes('from=5') ? 5 : 0, null));
    const first = new Player({ story_id: default_story, storage: local,
      fetch_impl: mock.fetch_impl });
    await first.start();
    first.accept({ data: window(5, null), etag: '"1:1"' });
    const second = new Player({ story_id: default_story, storage: local,
      fetch_impl: mock.fetch_impl });
    await second.start(); assert.match(mock.calls.at(-1).url, /from=5/);
    await second.restart();
    assert.equal(JSON.parse(mock.calls.at(-1).options.body).action_id,
      'restart-id');
  });
test('media addresses remain on this story public proxy', () => {
  const root = '/studio-api/public/stories/' + default_story;
  assert.equal(media_url(root + '/images/page/id?v=2', default_story),
    gateway + root + '/images/page/id?v=2');
  for (const url of ['javascript:alert(1)', 'https://evil.invalid/image.png',
    '/studio-api/stories/private/images/blob/id'])
    assert.equal(media_url(url, default_story), null);
});

test('a newer revision resets a stale saved window within the same run',
  async () => {
    const local = storage();
    local.setItem('custom-player:' + default_story, JSON.stringify({
      from: 5, run_id: 'run', revision: 1, user_id: 'reader',
    }));
    const mock = transport(url => url.endsWith('/session') ?
      { user: { id: 'reader' }, reader_token: 'anonymous-reader' } : window(0, null, 2));
    const player = new Player({ story_id: default_story, storage: local,
      fetch_impl: mock.fetch_impl });
    await player.start();
    assert.match(mock.calls[1].url, /from=5/);
    assert.ok(!mock.calls.at(-1).url.includes('from=5'));
    assert.equal(player.state.page.session.revision, 2);
  });

test('missing concurrency metadata prevents an unprotected command',
  async () => {
    const mock = transport(url => url.endsWith('/session') ?
      { user: { id: 'reader' }, reader_token: 'anonymous-reader' } : window(0, null));
    const player = new Player({ story_id: default_story, storage: storage(),
      fetch_impl: mock.fetch_impl });
    await player.start(); player.etag = null;
    await player.action('offered-choice');
    assert.equal(mock.calls.filter(call => call.options.method === 'POST')
      .length, 0);
    assert.equal(player.state.error, 'Refresh the story before choosing.');
    assert.equal(media_url('https://[', default_story), null);
  });
