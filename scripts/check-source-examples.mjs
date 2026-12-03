import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { contracts } from './api/contracts.mjs';

const root = resolve(process.argv[2]);
const profile = process.argv[3];
const read = (file) => JSON.parse(readFileSync(file, 'utf8'));
const source = read('.data/api/' + profile + '.json');
const examples = read(
  'docs/public/specifications/http-' + profile + '.examples.json',
);
const { runtimeNames } = contracts(source);
const results = [];
for (const [id, name] of Object.entries(runtimeNames)) {
  const example = examples.find((e) => e.operation_id === id);
  if (!example?.request.body || /\.or\(/.test(name)) continue;
  const validator = Object.values(source.validators).find(
    (v) => v.name === name,
  );
  if (!validator?.source.endsWith('.d.ts')) continue;
  const module = await import(
    resolve(root, validator.source.replace(/\.d\.ts$/, '.js'))
  );
  const schema = module[name];
  if (!schema?._zod) continue;
  const operation = source.operations.find((o) => o.id === id);
  const binding = operation.parameters
    .flatMap((p) => p.bindings)
    .find((b) => b.kind === 'Body');
  const body = binding?.key
    ? example.request.body[binding.key]
    : example.request.body;
  const result = schema.safeParse(body);
  results.push({
    id,
    valid: result.success,
    ...(result.success
      ? {}
      : {
          issues: result.error.issues.map((i) => ({
            path: i.path,
            message: i.message,
          })),
        }),
  });
}
writeFileSync(
  '.data/api/runtime-examples-' + profile + '.json',
  JSON.stringify(results, null, 2) + '\n',
);
console.log(
  JSON.stringify(
    { checked: results.length, failed: results.filter((r) => !r.valid) },
    null,
    2,
  ),
);
if (results.some((r) => !r.valid)) process.exitCode = 1;
