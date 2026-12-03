import { readFileSync, writeFileSync } from 'node:fs';
import { external, reachable } from './api/helpers.mjs';

const profiles = process.argv.slice(2);
for (const profile of profiles.length ? profiles : ['main', 'compatible']) {
  const source = JSON.parse(readFileSync('.data/api/' + profile + '.json'));
  const all_declarations = source.operations.length;
  source.operations = source.operations.filter(external);
  const traceKeys = new Set(source.operations.flatMap((o) => o.contract));
  source.traces = Object.fromEntries(
    Object.entries(source.traces)
      .filter(([key]) => traceKeys.has(key))
      .map(([key, value]) => [
        key,
        {
          source: value.source,
          line: value.line,
          checks: value.checks,
          validators: value.validators,
          declaration: /@versioned_(read|update)/.test(value.declaration)
            ? '@versioned_update'
            : '',
        },
      ]),
  );
  const validatorKeys = new Set(
    Object.values(source.traces).flatMap((t) => t.validators ?? []),
  );
  source.validators = Object.fromEntries(
    Object.entries(source.validators)
      .filter(([key]) => validatorKeys.has(key) || key.startsWith('export:'))
      .map(([key, value]) => [
        key,
        {
          name: value.name,
          source: value.source,
          schema: value.schema,
          runtime_schema: value.runtime_schema,
        },
      ]),
  );
  const named = Object.entries(source.schemas)
    .filter(([, schema]) => schema.title === 'StoryTypography')
    .map(([key]) => ({ $ref: '#/components/schemas/' + key }));
  source.schemas = reachable(source.schemas, [
    source.operations,
    source.validators,
    source.models,
    ...named,
  ]);
  source.inventory = { all_declarations,
    excluded_system_or_socket: all_declarations - source.operations.length };

  writeFileSync(
    'verification/api-sources/' + profile + '.json',
    JSON.stringify(source, null, 2) + '\n',
  );
  writeFileSync(
    'verification/fixtures/native-' + profile + '.json',
    readFileSync('.data/api/document-' + profile + '.json'),
  );
  writeFileSync(
    'verification/source-example-checks-' + profile + '.json',
    readFileSync('.data/api/runtime-examples-' + profile + '.json'),
  );
}
console.log('Saved external-only source snapshots and synthetic fixtures');
