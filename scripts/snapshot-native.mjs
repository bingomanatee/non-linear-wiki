import { copyFileSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';

const root = resolve(process.argv[2]);
const files = {
  'projects/story-mcp/specification.json':
    'verification/api-sources/mcp.json',
  'apps/story-api-v5/src/model/resources.json':
    'verification/api-sources/native-v5-resources.json',
  'apps/story-api-v5/api-types.d.ts':
    'docs/public/specifications/native-v5.d.ts',
};
for (const [source, target] of Object.entries(files))
  copyFileSync(resolve(root, source), target);
const commit = execFileSync('git', ['rev-parse', 'HEAD'], {
  cwd: root, encoding: 'utf8',
}).trim();
const dirty = Boolean(execFileSync('git', ['status', '--porcelain', '--',
  ...Object.keys(files)], { cwd: root, encoding: 'utf8' }).trim());
writeFileSync('verification/native-v5-source.json',
  JSON.stringify({ commit, working_tree: dirty, files,
    sha256: Object.fromEntries(Object.entries(files).map(([source, target]) =>
      [source, createHash('sha256').update(readFileSync(target))
        .digest('hex')])) }, null, 2) + '\n');
console.log('Snapshotted reviewed v5 contracts from ' + commit);
