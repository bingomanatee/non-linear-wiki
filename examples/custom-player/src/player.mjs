export class Player {
  constructor({ story_id, gateway = '', fetch_impl = fetch,
    storage = localStorage,
    on_change = () => {} }) {
    this.base = gateway + '/studio-api/public/stories/' + story_id;
    this.fetch = (...args) => fetch_impl(...args);
    this.storage = storage; this.on_change = on_change;
    this.key = 'custom-player:' + story_id;
    this.token_key = this.key + ':reader';
    try { this.reader_token = storage.getItem(this.token_key); } catch {}
    this.state = { busy: false, error: '', units: [], page: null, title: '' };
    this.etag = null; this.user_id = null;
  }
  update(values) {
    Object.assign(this.state, values); this.on_change(this.state);
  }
  async json(path, body, protected_write = false) {
    const headers = { Accept: 'application/json' };
    if (this.reader_token) headers['X-Reader-Token'] = this.reader_token;
    if (body) headers['Content-Type'] = 'application/json';
    if (protected_write) {
      if (!this.etag) throw Error('Refresh the story before choosing.');
      headers['If-Match'] = this.etag;
    }
    const response = await this.fetch(this.base + path, {
      method: body ? 'POST' : 'GET', credentials: 'omit', headers,
      signal: AbortSignal.timeout(20000),
      ...(body ? { body: JSON.stringify(body) } : {}),
    });
    const data = await response.json();
    if (!response.ok) throw Object.assign(Error(data.error ?? data.message ??
      'The story could not be loaded.'), { status: response.status });
    return { data, etag: response.headers.get('etag') };
  }
  accept({ data, etag }, append = false) {
    if (!Array.isArray(data.content)) throw Error('Invalid content window');
    this.etag = etag;
    const units = append ? [...this.state.units, ...data.content] :
      data.content;
    this.update({ units, page: data, title: data.story_title ?? 'Story' });
    try { this.storage.setItem(this.key, JSON.stringify({
      from: data.from ?? 0, run_id: data.session?.run_id,
      revision: data.session?.revision,
      user_id: this.user_id })); } catch { /* Storage is optional. */ }
  }
  async run(task) {
    if (this.state.busy) return;
    this.update({ busy: true, error: '' });
    try { await task(); }
    catch (error) {
      if (error.status === 409 || error.status === 412) {
        try {
          this.accept(await this.json('/user/' + this.user_id + '?count=5'));
          this.update({ error: 'Progress changed. Choose again.' });
        } catch {
          this.update({
            error: 'The story changed. Restart to read it again.',
          });
        }
      } else this.update({ error: error.message });
    } finally { this.update({ busy: false }); }
  }
  async start() {
    return this.run(async () => {
      const identity = await this.json('/session');
      if (typeof identity.data.reader_token !== 'string' ||
        !identity.data.reader_token)
        throw Error('The reader session could not be started.');
      this.user_id = identity.data.user.id;
      this.reader_token = identity.data.reader_token;
      try { this.storage.setItem(this.token_key, this.reader_token); }
      catch { /* Storage is optional. */ }
      let saved;
      try { saved = JSON.parse(this.storage.getItem(this.key)); } catch {}
      const from = saved?.user_id === this.user_id &&
        Number.isSafeInteger(saved.from) && saved.from >= 0 ? saved.from : 0;
      let result = await this.json('/user/' + this.user_id +
        '?count=5&from=' + from);
      if (from && (saved.run_id !== result.data.session?.run_id ||
        saved.revision !== result.data.session?.revision))
        result = await this.json('/user/' + this.user_id + '?count=5');
      this.accept(result);
    });
  }
  async more() {
    const next = this.state.page?.next_from;
    if (!Number.isSafeInteger(next) || next < 0) return;
    return this.run(async () => this.accept(await this.json('/user/' +
      this.user_id + '?count=5&from=' + next), true));
  }
  actions() {
    if (this.state.page?.next_from !== null) return [];
    return this.state.page?.session?.available_actions ?? [];
  }
  action_text(action) {
    const choice = this.state.units.at(-1)?.content?.choices
      ?.find(row => row.id === action.id);
    return choice?.text ?? action.label ??
      (action.kind === 'complete' ? 'Finish story' : 'Continue');
  }
  async action(action_id, input) {
    const session = this.state.page?.session;
    if (![...this.actions(), ...session?.run_actions ?? []]
      .some(action => action.id === action_id)) return;
    return this.run(async () => this.accept(await this.json('/user/' +
      this.user_id + '/command', { action_id,
      expected_revision: session.revision, request_id: crypto.randomUUID(),
      ...(input ? { input } : {}) }, true)));
  }
  async choice(choice) {
    const offered = this.state.units.at(-1)?.content?.choices ?? [];
    if (!offered.some(row => row.id === choice)) return;
    return this.run(async () => this.accept(await this.json('/user/' +
      this.user_id, { choice }, true)));
  }
  async restart() {
    const action = this.state.page?.session?.run_actions
      ?.find(row => row.kind === 'restart');
    if (action && !this.state.error) return this.action(action.id);
    // "restart" is the documented recovery command for a changed edition.
    return this.run(async () => this.accept(await this.json('/user/' +
      this.user_id, { choice: 'restart' }, true)));
  }
}
