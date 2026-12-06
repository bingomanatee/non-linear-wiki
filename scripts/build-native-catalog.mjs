import { readFileSync, writeFileSync } from 'node:fs';

const source = 'verification/api-sources/native-v5-resources.json';
const resources = JSON.parse(readFileSync(source, 'utf8'));
writeFileSync('docs/public/specifications/native-v5-resources.json',
  JSON.stringify(resources, null, 2) + '\n');
let text = '# Native v5 resource catalog\n\n' +
  'This closed catalog comes from the owning API registry. Use native table ' +
  'names and complete identities; do not substitute whole-document collection ' +
  'names. The authenticated schema endpoint and MCP `describe_resources` ' +
  'provide the deployment\'s current catalog.\n\n' +
  '[JSON catalog](/specifications/native-v5-resources.json) · ' +
  '[HTTP contract](./native-v5) · [Authoring recipes](./authoring-v5)\n\n' +
  'Every row belongs to the authorized story. Keys, generated fields and ' +
  '`revision` are protected. Creates use revision zero; updates/deletes use ' +
  'the current row revision. Required creation fields are nonnullable, have ' +
  'no default, and are not generated or identity/scope fields.\n\n';
for (const resource of resources) {
  const keys = resource.keys.filter(key => key !== 'story_id');
  text += '## `' + resource.table_name + '`\n\n' +
    'Identity: ' + keys.map(key => '`' + key + '`').join(', ') + '.\n\n' +
    '| Field | Native type | Nullable | Default | Writable |\n' +
    '| --- | --- | --- | --- | --- |\n';
  for (const field of resource.columns) {
    const writable = !field.generated &&
      !['story_id', 'revision', ...keys].includes(field.name);
    text += '| `' + field.name + '` | `' + field.udt_name + '` | ' +
      (field.nullable ? 'yes' : 'no') + ' | ' +
      (field.has_default || field.generated_on_insert ? 'yes' : 'no') +
      ' | ' + (writable ? 'yes' : 'no') + ' |\n';
  }
  text += '\n';
}
writeFileSync('docs/api/native-resources.md', text);
console.log('Built catalog for ' + resources.length + ' native resources');
