import { readFileSync, readdirSync, writeFileSync } from 'node:fs';

const files = ['docs/api/endpoints.md',
  ...readdirSync('docs/api/reference').filter(name => name.endsWith('.md'))
    .map(name => 'docs/api/reference/' + name)];
const marker = '<!-- compatibility-profile -->';
const note = marker + '\n\n' +
  '> Compatibility reference: these retained controller contracts are not ' +
  'the dedicated native `/v5/` API. Use ' +
  '[native v5](/api/native-v5), [resource catalog](/api/native-resources) ' +
  'and [MCP](/api/mcp) for current authoring. A document schema version ' +
  'does not change an endpoint family.\n\n' +
  '<!-- /compatibility-profile -->\n\n';
for (const file of files) {
  let text = readFileSync(file, 'utf8').replace(
    /<!-- compatibility-profile -->[\s\S]*?<!-- \/compatibility-profile -->\n*/g,
    '');
  const heading = text.indexOf('\n', text.indexOf('# '));
  text = text.slice(0, heading + 1) + '\n' + note +
    text.slice(heading + 1).trimStart();
  writeFileSync(file, text);
}
console.log('Labelled ' + files.length + ' compatibility references');
