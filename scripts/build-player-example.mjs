import { readdir, readFile, mkdir, writeFile } from 'node:fs/promises';
import { relative, resolve } from 'node:path';
import { createHash } from 'node:crypto';
import { strToU8, zipSync, unzipSync } from 'fflate';

const source = resolve('examples/custom-player');
const target = resolve('docs/public/examples');
async function entries(directory) {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (['node_modules', '.data'].includes(entry.name)) continue;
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
const workspace = 'https://codespaces.new/bingomanatee/non-linear-wiki?' +
  'devcontainer_path=.devcontainer%2Fcustom-player%2Fdevcontainer.json';
const launch = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Choose your own player — browser workspace</title>
<style>
body{font:18px/1.6 system-ui,sans-serif;max-width:42rem;margin:8vh auto;
padding:1.5rem;color:#18252a;background:#fafafa}
.launch{display:inline-block;padding:.65rem 1rem;background:#18252a;
color:white;border-radius:.3rem;text-decoration:none}
a{color:#075a71}
</style></head><body>
<h1>Choose your own player</h1>
<p>Open the editable Node.js example in GitHub Codespaces. No author login
or Non Linear API key is needed. Sign in with your GitHub account.</p>
<p><a class="launch" href="${workspace}">Open in GitHub Codespaces</a></p>
<p>Choose the <strong>Choose your own player</strong> configuration
and the smallest machine.
In its terminal, run <code>cd examples/custom-player</code> and then
<code>npm start</code>. Open the port 3000 preview in a new tab.</p>
<p>The preview runs while the workspace is active. Stop the workspace when
finished; your host's included usage and limits apply.</p>
<p><a href="custom-player.zip">Download the same example</a> ·
<a href="/api/choose-your-own-player">Read the guide</a></p>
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
