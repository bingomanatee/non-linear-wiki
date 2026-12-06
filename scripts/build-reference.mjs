import { execFileSync } from 'node:child_process';

for (const script of [
  'render-api',
  'build-mcp',
  'build-native-catalog',
  'build-examples',
  'build-extensions',
  'label-compatibility',
]) {
  execFileSync(process.execPath, ['scripts/' + script + '.mjs'], {
    stdio: 'inherit',
  });
}
