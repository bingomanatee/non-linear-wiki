import { execFileSync } from 'node:child_process';

for (const script of [
  'render-api',
  'build-mcp',
  'build-examples',
  'build-extensions',
]) {
  execFileSync(process.execPath, ['scripts/' + script + '.mjs'], {
    stdio: 'inherit',
  });
}
