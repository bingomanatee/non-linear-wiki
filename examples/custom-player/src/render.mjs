import { gateway } from './config.mjs';

export function element(tag, text, class_name) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = String(text);
  if (class_name) node.className = class_name;
  return node;
}
export function media_url(value, story_id) {
  if (typeof value !== 'string') return null;
  let url;
  try { url = new URL(value, 'https://nonlinearstory.com'); }
  catch { return null; }
  const prefix = '/studio-api/public/stories/' + story_id + '/';
  if (url.origin !== 'https://nonlinearstory.com' ||
    !url.pathname.startsWith(prefix) ||
    !/^images\/|^audio\//.test(url.pathname.slice(prefix.length))) return null;
  return gateway + url.pathname + url.search;
}
function image(source, alt, story_id) {
  const url = media_url(source, story_id);
  if (!url) return null;
  const node = element('img'); node.src = url; node.alt = alt ?? '';
  node.loading = 'lazy'; return node;
}
export function lexical(value, story_id, depth = 0) {
  const fragment = document.createDocumentFragment();
  if (depth > 50 || value == null) return fragment;
  if (typeof value === 'string') {
    fragment.append(document.createTextNode(value)); return fragment;
  }
  if (value.root) return lexical(value.root, story_id, depth + 1);
  if (typeof value.text === 'string') {
    let leaf = document.createTextNode(value.text);
    const formats = [[1, 'strong'], [2, 'em'], [8, 'u'], [16, 'code']];
    for (const [mask, tag] of formats)
      if ((Number(value.format) & mask) !== 0) {
        const wrapper = element(tag); wrapper.append(leaf); leaf = wrapper;
      }
    fragment.append(leaf); return fragment;
  }
  if (['image', 'story-image'].includes(value.type)) {
    const node = image(value.src, value.altText ?? value.alt, story_id);
    if (node) fragment.append(node); return fragment;
  }
  if (value.type === 'linebreak') {
    fragment.append(element('br')); return fragment;
  }
  const tags = { paragraph: 'p', quote: 'blockquote', list: 'ul',
    listitem: 'li', heading: 'h3', code: 'pre' };
  const container = tags[value.type] ? element(tags[value.type]) : fragment;
  for (const child of value.children ?? [])
    container.append(lexical(child, story_id, depth + 1));
  if (container !== fragment) fragment.append(container);
  return fragment;
}
export function render_unit(unit, story_id) {
  const content = unit.content ?? {};
  const section = element('section', undefined, 'story-unit');
  section.dataset.step = unit.step;
  if (unit.type === 'error') {
    section.append(element('p', content.message ?? content.error ??
      'The story cannot continue here.')); return section;
  }
  if (content.title) section.append(element('h2', content.title));
  const art = image(content.image, content.title, story_id);
  if (art) section.append(art);
  const speech = content.speech;
  if (speech) {
    const speaker = element('div', undefined, 'speaker');
    const portrait = image(speech.image, speech.speaker, story_id);
    if (portrait) speaker.append(portrait);
    speaker.append(element('strong', speech.speaker ?? ''));
    section.append(speaker, lexical(speech.text, story_id));
  } else section.append(lexical(content.text, story_id));
  for (const clip of content.audio?.clips ?? []) {
    const url = media_url(clip.audio_url, story_id);
    if (!url) continue;
    const audio = element('audio'); audio.controls = true;
    audio.preload = 'none'; audio.src = url;
    audio.setAttribute('aria-label', 'Read this passage aloud');
    section.append(audio);
  }
  if (unit.type === 'end' && !content.text)
    section.append(element('p', 'The end.'));
  return section;
}
