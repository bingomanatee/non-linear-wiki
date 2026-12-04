export const upstream_origin = 'https://nonlinearstory.com';
export const default_story = '97d78199-c3b2-4e96-8124-773406edb04f';
const uuid = '[a-f\\d]{8}(?:-[a-f\\d]{4}){3}-[a-f\\d]{12}';
const reader_cookie = 'non_linear_reader';
const limits = { body: 8192, media: 16 * 1024 * 1024,
  json: 2 * 1024 * 1024, timeout: 20000 };
export const valid_story = id => new RegExp('^' + uuid + '$', 'i').test(id);

export function allowed_route(raw, method, story_id) {
  if (raw.includes('\\') || /%2f|%5c|%2e/i.test(raw)) return null;
  const url = new URL(raw, 'http://local.invalid');
  const base = '/api/studio-api/public/stories/' + story_id;
  if (!url.pathname.startsWith(base + '/')) return null;
  const suffix = url.pathname.slice(base.length);
  let kind, keys;
  if (suffix === '/session' && method === 'GET') {
    kind = 'json'; keys = [];
  } else if (new RegExp('^/user/' + uuid + '$', 'i').test(suffix) &&
    ['GET', 'POST'].includes(method) ||
    new RegExp('^/user/' + uuid + '/command$', 'i').test(suffix) &&
      method === 'POST' ||
    new RegExp('^/user/' + uuid + '/history$', 'i').test(suffix) &&
      method === 'GET') {
    kind = 'json'; keys = ['from', 'count'];
  } else if (new RegExp('^/images/(blob|page|option|inline)/' + uuid + '$',
    'i').test(suffix) && method === 'GET') {
    kind = 'media'; keys = ['slot', 'path', 'v'];
  } else if (new RegExp('^/audio/' + uuid + '/' + uuid + '/[1-9]\\d*$',
    'i').test(suffix) && method === 'GET') {
    kind = 'media'; keys = [];
  } else return null;
  for (const [key, value] of url.searchParams) {
    if (!keys.includes(key) || url.searchParams.getAll(key).length !== 1)
      return null;
    if (key === 'from' && (!/^\d+$/.test(value) || Number(value) > 10000))
      return null;
    if (key === 'count' && (!/^[1-9]\d*$/.test(value) || Number(value) > 12))
      return null;
    if (key === 'slot' && !['source', 'display'].includes(value)) return null;
    if (key === 'v' && !/^\d+$/.test(value)) return null;
    if (key === 'path' && !/^\d+(?:\.\d+){0,63}$/.test(value)) return null;
  }
  return { kind, url: upstream_origin + url.pathname.slice(4) + url.search };
}

export function public_cookie(header = '') {
  return header.split(';').map(part => part.trim())
    .find(part => part.startsWith(reader_cookie + '=') &&
      /^[a-z0-9_.=-]+$/i.test(part.slice(reader_cookie.length + 1))) ?? '';
}

export function local_cookie(value, secure = false) {
  if (!value.startsWith(reader_cookie + '=')) return null;
  const token = public_cookie(value.split(';')[0]);
  if (!token) return null;
  const max_age = /(?:^|;)\s*Max-Age=(\d+)/i.exec(value)?.[1];
  return token + '; Path=/api; HttpOnly; SameSite=Lax' +
    (max_age ? '; Max-Age=' + max_age : '') + (secure ? '; Secure' : '');
}

async function bounded(stream, maximum) {
  if (!stream) return Buffer.alloc(0);
  const parts = []; let size = 0;
  for await (const chunk of stream) {
    size += chunk.length;
    if (size > maximum) throw Object.assign(Error('Response too large'),
      { status: 413 });
    parts.push(Buffer.from(chunk));
  }
  return Buffer.concat(parts);
}

export async function proxy(request, response, { story_id,
  fetch_impl = fetch }) {
  const route = allowed_route(request.url, request.method, story_id);
  if (!route) return response.writeHead(404).end();
  const headers = { Accept: route.kind === 'json' ? 'application/json' : '*/*',
    Origin: upstream_origin };
  const cookie = public_cookie(request.headers.cookie);
  if (cookie) headers.Cookie = cookie;
  for (const name of ['if-match', 'if-none-match', 'range']) {
    const value = request.headers[name];
    if (typeof value !== 'string' || value.length > 256) continue;
    if (name === 'range' && !/^bytes=\d+-\d*$/.test(value)) continue;
    headers[name] = value;
  }
  let body;
  try {
    if (request.method === 'POST') {
      if (!request.headers['content-type']?.startsWith('application/json'))
        return response.writeHead(415).end();
      body = await bounded(request, limits.body);
      JSON.parse(body.toString('utf8'));
      headers['Content-Type'] = 'application/json';
    }
    const result = await fetch_impl(route.url, { body, headers,
      method: request.method, redirect: 'manual',
      signal: AbortSignal.timeout(limits.timeout) });
    if (result.status >= 300 && result.status < 400 && result.status !== 304)
      throw Error('Unexpected upstream redirect');
    const bytes = await bounded(result.body, limits[route.kind]);
    const outgoing = { 'Cache-Control': 'private, no-store',
      'Content-Security-Policy': "default-src 'none'; sandbox",
      'X-Content-Type-Options': 'nosniff' };
    for (const name of ['content-type', 'etag', 'accept-ranges',
      'content-range']) {
      const value = result.headers.get(name);
      if (value) outgoing[name] = value;
    }
    const secure = request.socket.encrypted ||
      request.headers['x-forwarded-proto'] === 'https';
    const cookies = result.headers.getSetCookie().map(value =>
      local_cookie(value, secure)).filter(Boolean);
    if (cookies.length) outgoing['Set-Cookie'] = cookies;
    response.writeHead(result.status, outgoing).end(bytes);
  } catch (error) {
    if (response.headersSent) return response.destroy();
    const status = error instanceof SyntaxError ? 400 : error.status ?? 502;
    response.writeHead(status, { 'Content-Type': 'application/json',
      'Cache-Control': 'no-store' }).end(JSON.stringify({ error:
      status === 400 ? 'invalid_json' : status === 413 ? 'body_too_large' :
        'reader_unavailable' }));
  }
}
