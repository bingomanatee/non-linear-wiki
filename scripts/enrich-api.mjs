import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const root = resolve(process.argv[2]);
const file = resolve(process.argv[3]);
const data = JSON.parse(readFileSync(file, 'utf8'));
const require = createRequire(root + '/projects/core/package.json');
const z = require('zod');
let converted = 0;
for (const validator of Object.values(data.validators)) {
  const modulePath = resolve(root, validator.source.replace(/\.d\.ts$/, '.js'));
  const sourcePath = resolve(
    root,
    validator.source.replace('/dist/', '/src/').replace(/\.d\.ts$/, '.ts'),
  );
  if (validator.source.endsWith('.d.ts') && existsSync(sourcePath)) {
    const source = readFileSync(sourcePath, 'utf8');
    validator.source_definition = source;
  }
  if (!validator.source.endsWith('.d.ts') || !existsSync(modulePath)) continue;
  const module = await import(pathToFileURL(modulePath).href);
  for (const name of ['story_invites_schema', 'story_invite_schema']) {
    if (
      module[name]?._zod &&
      !Object.values(data.validators).some((v) => v.name === name)
    ) {
      const schema = z.toJSONSchema(module[name], {
        io: 'input',
        unrepresentable: 'any',
      });
      delete schema.$schema;
      data.validators['export:' + name] = {
        name,
        source: validator.source,
        runtime_schema: schema,
        schema,
      };
    }
  }
  const runtime = module[validator.name];
  if (!runtime?._zod) continue;
  try {
    validator.runtime_schema = z.toJSONSchema(runtime, {
      io: 'input',
      unrepresentable: 'any',
    });
    const prefix = 'validator_' + converted + '_';
    const definitions = validator.runtime_schema.$defs ?? {};
    delete validator.runtime_schema.$defs;
    function rewrite(value) {
      if (!value || typeof value !== 'object') return;
      if (value.$ref?.startsWith('#/$defs/'))
        value.$ref = '#/components/schemas/' + prefix + value.$ref.slice(8);
      if (value.$ref === '#')
        value.$ref = '#/components/schemas/' + prefix + 'root';
      Object.values(value).forEach(rewrite);
    }
    rewrite(validator.runtime_schema);
    for (const [name, definition] of Object.entries(definitions)) {
      rewrite(definition);
      data.schemas[prefix + name] = definition;
    }
    data.schemas[prefix + 'root'] = validator.runtime_schema;
    converted++;
  } catch (error) {
    throw new Error(validator.name + ': ' + error.message);
  }
}
const resourceFieldsPath = resolve(
  root,
  'projects/story-protocol/dist/resource-fields.js',
);
if (existsSync(resourceFieldsPath)) {
  const { resource_fields } = await import(pathToFileURL(resourceFieldsPath));
  data.resource_fields = resource_fields;
}
writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
console.log('Exported ' + converted + ' runtime validation schemas');
