import { readdir, readFile, mkdir, writeFile } from 'node:fs/promises';
import { relative, resolve } from 'node:path';
import { createHash } from 'node:crypto';
import { strToU8, zipSync, unzipSync } from 'fflate';

const source = resolve('examples/custom-player');
const target = resolve('docs/public/examples');
async function entries(directory) {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (['node_modules', '.data', 'dist'].includes(entry.name)) continue;
    const path = resolve(directory, entry.name);
    if (entry.isDirectory()) files.push(...await entries(path));
    else files.push(path);
  }
  return files.sort();
}
const files = {};
const archive = {};
for (const path of await entries(source)) {
  const name = relative(source, path).replaceAll('\\', '/');
  const content = await readFile(path, 'utf8');
  files[name] = { content };
  archive[name] = [strToU8(content), { mtime: new Date(2020, 0, 1) }];
}
const zip = zipSync(archive, { level: 9 });
const manifest = JSON.stringify({
  archive_sha256: createHash('sha256').update(zip).digest('hex'),
  files: Object.keys(files),
}, null, 2) + '\n';
const workspace = 'https://stackblitz.com/fork/github/bingomanatee/' +
  'non-linear-wiki/tree/main/examples/custom-player?file=src/main.js';
const launch = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="refresh" content="0;url=${workspace}">
<title>Choose your own player — Vite example</title>
</head><body>
<p><a href="${workspace}">Open the Vite example in StackBlitz</a></p>
<p><a href="/api/choose-your-own-player">Read the tutorial</a></p>
</body></html>
`;
const outputs = {
  'custom-player.zip': zip,
  'custom-player.json': manifest,
  'custom-player.html': launch,
};
if (process.argv.includes('--check')) {
  for (const [name, expected] of Object.entries(outputs)) {
    const actual = await readFile(resolve(target, name));
    if (!actual.equals(Buffer.from(expected)))
      throw Error('Stale player example: run npm run example:build');
  }
  const decoded = unzipSync(await readFile(resolve(target,
    'custom-player.zip')));
  if (Object.keys(decoded).length !== Object.keys(files).length)
    throw Error('The downloadable example is incomplete');
  console.log('Player download and workspace launcher match');
} else {
  await mkdir(target, { recursive: true });
  for (const [name, bytes] of Object.entries(outputs))
    await writeFile(resolve(target, name), bytes);
  console.log('Built player ZIP and workspace launcher');
}
