import { readFileSync, readdirSync } from 'node:fs';
import assert from 'node:assert/strict';
import SwaggerParser from '@apidevtools/swagger-parser';
import Ajv from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
import ts from 'typescript';

const read = (file) => JSON.parse(readFileSync(file, 'utf8'));
const coverage = read('verification/api-coverage.json');
const docs = readdirSync('docs/api/reference')
  .map((f) => readFileSync('docs/api/reference/' + f, 'utf8'))
  .join('\n');
let count = 0;
for (const profile of ['main', 'compatible']) {
  const file = 'docs/public/specifications/http-' + profile + '.openapi.json';
  const spec = read(file);
  await SwaggerParser.validate(structuredClone(spec));
  const document = Object.values(spec.components.schemas).find(schema =>
    schema.properties?.schema_version);
  const fixture = read('verification/fixtures/native-' + profile + '.json');
  const expected_version = profile === 'main' ? 5 : 2;
  assert.equal(document.properties.schema_version.const, expected_version);
  assert.equal(fixture.schema_version, expected_version);
  if (profile === 'main') {
    assert.equal(spec.info.version, '5.0.0');
    assert.equal(document.properties.containment_version.const, 5);
    assert.equal(fixture.containment_version, 5);
  }
  const inventory = read('verification/http-' + profile + '-coverage.json');
  const examples = read(
    'docs/public/specifications/http-' + profile + '.examples.json',
  );
  const operations = Object.entries(spec.paths).flatMap(([path, methods]) =>
    Object.entries(methods).map(([method, operation]) => ({
      path,
      method,
      ...operation,
    })),
  );
  assert.equal(operations.length, coverage[profile].http_operations);
  assert.equal(operations.length, inventory.operations.length);
  assert.equal(operations.length, examples.length);
  assert.equal(
    new Set(operations.map((o) => o.operationId)).size,
    operations.length,
  );
  for (const operation of operations) {
    assert(
      !/^\/(admin|account|credits|auth|metadata|content)(\/|$)/.test(
        operation.path,
      ),
      'Internal API leaked into external reference',
    );
    assert(docs.includes('Operation ID: `' + operation.operationId + '`'));
    assert(
      docs.includes(
        'interface ' +
          operation.operationId.replace(
            /(^|[^a-z0-9])([a-z])/gi,
            (_, _separator, letter) => letter.toUpperCase(),
          ) +
          'Request',
      ) ||
        docs.includes(
          'type ' +
            operation.operationId.replace(
              /(^|[^a-z0-9])([a-z])/gi,
              (_, _separator, letter) => letter.toUpperCase(),
            ) +
            'Request',
        ),
    );
    assert(examples.some((e) => e.operation_id === operation.operationId));
    if (operation.requestBody) {
      const body = operation.requestBody.content['application/json'].schema;
      assert(
        body.type || body.$ref || body.anyOf || body.oneOf || body.allOf,
        'Untyped body: ' + operation.operationId,
      );
    }
    count++;
  }
}
await SwaggerParser.validate(
  'docs/public/specifications/' + 'http-extensions.openapi.json',
);
for (const profile of ['main', 'compatible']) {
  const declarations = readFileSync(
    'docs/public/specifications/http-' + profile + '.d.ts',
    'utf8',
  );
  assert(
    !/\bRecord[0-9]+\b/.test(declarations),
    'Opaque numbered Record alias returned',
  );
  const match = declarations.match(
    /interface ServerEditionOutlineControllerPreviewResponse \{([\s\S]*?)\n\}/,
  );
  assert(
    match && match[1].includes('documents: Record<string, never>'),
    'Empty preview documents were broadened',
  );
}
const mcp = read('docs/public/specifications/mcp-tools.json');
const cases = read('docs/public/specifications/mcp.examples.json');
assert.deepEqual(mcp, read('verification/api-sources/mcp.json'),
  'Published MCP contract drifted from reviewed owning source');
assert.equal(mcp.contract_version, '5.0.0');
for (const name of ['get_authoring_context', 'mutate_resources',
  'get_resources', 'describe_resources', 'read_wiki',
  'list_wiki', 'read_wiki_file', 'write_wiki_file', 'delete_wiki_file'])
  assert(mcp.tools.some(tool => tool.name === name &&
    tool['x-status'] === 'implemented-core'), name + ' is missing');
const ajv = new Ajv({ strict: false, allErrors: true });
addFormats(ajv);
for (const tool of mcp.tools) {
  const input = ajv.compile(tool.inputSchema);
  const output = ajv.compile(tool.outputSchema);
  const schema_profile = tool.outputSchema.properties?.schema_profile;
  if (schema_profile) assert.equal(schema_profile.const,
    'studio-containment-v5');
  assert(input(cases[tool.name].input), tool.name + ' invalid input example');
  assert(
    output(cases[tool.name].output),
    tool.name + ' invalid output example',
  );
  if (tool.name === 'update_blocks' || tool.name === 'delete_blocks') {
    assert(!input({ ...cases[tool.name].input, version: 'live' }));
    assert(!input({ ...cases[tool.name].input, markdown: '# Replacement' }));
  }
  if (tool.name === 'update_blocks') {
    const value = structuredClone(cases[tool.name].input);
    value.updates[0].set = { html: '<p>Replacement</p>' };
    assert(!input(value), 'MCP accepted a preview as a native field patch');
  }
}
const declarations = readdirSync('docs/public/specifications')
  .filter((f) => f.endsWith('.d.ts'))
  .map((f) => 'docs/public/specifications/' + f);
// Each generated module is independently usable; shared names are exports.
const program = ts.createProgram(declarations, {
  noEmit: true,
  strict: true,
  skipLibCheck: false,
  target: ts.ScriptTarget.ES2023,
  module: ts.ModuleKind.ESNext,
  types: [],
});
const diagnostics = ts.getPreEmitDiagnostics(program);
if (diagnostics.length)
  throw Error(
    ts.formatDiagnosticsWithColorAndContext(diagnostics, {
      getCurrentDirectory: () => process.cwd(),
      getCanonicalFileName: (f) => f,
      getNewLine: () => '\n',
    }),
  );
console.log(
  'Validated ' +
    count +
    ' external HTTP operation contracts, ' +
    mcp.tools.length +
    ' MCP examples, and ' +
    declarations.length +
    ' TypeScript declaration modules',
);
