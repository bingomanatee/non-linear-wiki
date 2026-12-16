import { readdir, readFile, access } from 'node:fs/promises';
import { dirname, resolve, join } from 'node:path';

const root = resolve('docs');
async function files(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map(entry => {
    const path = join(directory, entry.name);
    return entry.isDirectory() && !entry.name.startsWith('.') ? files(path) :
      entry.isFile() && entry.name.endsWith('.md') ? [path] : [];
  }));
  return nested.flat();
}
const errors = [];
const pages = await files(root);
for (const page of pages) {
  const source = await readFile(page, 'utf8');
  for (const match of source.replace(/```[\s\S]*?```|`[^`\n]*`/g, '')
    .matchAll(/\]\(([^)]+)\)/g)) {
    const link = match[1].split('#')[0];
    if (!link || /^(https?:|mailto:)/.test(link)) continue;
    const base = link.startsWith('/')
      ? /\.[a-z]+$/i.test(link)
        ? resolve(root, 'public', '.' + link)
        : resolve(root, '.' + link)
      : resolve(dirname(page), link);
    const options = /\.[a-z]+$/i.test(base) ? [base] :
      [base + '.md', join(base, 'index.md')];
    let found = false;
    for (const path of options) {
      try { await access(path); found = true; break; } catch {}
    }
    if (!found) errors.push(`${page}: missing ${link}`);
  }
  if (/localhost:5415|Bearer\s+(?!\{|<)[A-Za-z0-9._-]{20,}/.test(source)) {
    errors.push(`${page}: stale host or credential-like example`);
  }
}
if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Checked local links and screenshot references in ${pages.length} pages`);
}
