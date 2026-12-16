import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { compile } from 'json-schema-to-typescript';
import ts from 'typescript';
import Ajv from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
import {
  sample,
  typeName,
  sampleId,
  conversation,
  simpleState,
  metaState,
  id,
} from './api/samples.mjs';
import { typeSchemas } from './api/type-schemas.mjs';
import { cases } from './api/mcp-samples.mjs';

const read = (file) => JSON.parse(readFileSync(file, 'utf8'));
const files = readdirSync('docs/api/reference').map(
  (f) => 'docs/api/reference/' + f,
);
const pages = new Map(files.map((f) => [f, readFileSync(f, 'utf8')]));
const write = (file, value) =>
  writeFileSync(
    file,
    typeof value === 'string' ? value : JSON.stringify(value, null, 2) + '\n',
  );
const json = (value) => '```json\n' + JSON.stringify(value, null, 2) + '\n```';
const ajv = new Ajv({ strict: false, allErrors: true, validateFormats: true });
addFormats(ajv);
// Zod's starts_with extension also emits its enforcing pattern.
ajv.addFormat('starts_with', true);
function rewrite(value, prefix) {
  if (!value || typeof value !== 'object') return;
  if (value.$ref?.startsWith('#/components/schemas/'))
    value.$ref = prefix + value.$ref.split('/').at(-1);
  Object.values(value).forEach((v) => rewrite(v, prefix));
}
function declarations(code) {
  const source = ts.createSourceFile(
    'contracts.ts',
    code,
    ts.ScriptTarget.Latest,
    true,
  );
  return new Map(
    source.statements
      .filter((s) => s.name)
      .map((s) => [s.name.text, s.getText(source)]),
  );
}
const mcp_only = process.argv.includes('--mcp-only');
const previous = read('verification/api-example-checks.json');
const results = mcp_only ? previous.http : [];
for (const profile of (mcp_only ? [] : ['main', 'compatible'])) {
  const spec = read(
    'docs/public/specifications/http-' + profile + '.openapi.json',
  );
  const fixture = read('verification/fixtures/native-' + profile + '.json');
  const definitions = structuredClone(spec.components.schemas);
  const entries = [];
  for (const [path, methods] of Object.entries(spec.paths)) {
    for (const [method, op] of Object.entries(methods)) {
      const prefix = typeName(op.operationId);
      const properties = {};
      const request = {
        type: 'object',
        properties,
        required: [],
        additionalProperties: false,
      };
      const exchange = {
        request: {
          method: method.toUpperCase(),
          path: path.replace(/\{[^}]+\}/g, sampleId),
        },
        response: {},
      };
      for (const location of ['path', 'query', 'header']) {
        const parameters = op.parameters.filter((p) => p.in === location);
        if (!parameters.length) continue;
        const name = location === 'header' ? 'headers' : location;
        properties[name] = {
          type: 'object',
          properties: Object.fromEntries(
            parameters.map((p) => [p.name, p.schema]),
          ),
          required: parameters.filter((p) => p.required).map((p) => p.name),
          additionalProperties: false,
        };
        if (properties[name].required.length) request.required.push(name);
        if (location !== 'path' && properties[name].required.length)
          exchange.request[name] = sample(properties[name], definitions);
      }
      const body = op.requestBody?.content?.['application/json']?.schema;
      if (body) {
        properties.body = body;
        request.required.push('body');
        exchange.request.body = sample(body, definitions);
        if (
          /server_ConversationsController_(create|save)$/.test(op.operationId)
        )
          exchange.request.body = conversation;
        if (op.operationId === 'server_StateTypesController_save') {
          const { description, ...state } = simpleState;
          exchange.request.body = state;
        }
        if (op.operationId === 'server_ConversationAiController_generate') {
          exchange.request.body.conversation = conversation;
          exchange.request.body.source_id = id(102);
          exchange.request.body.prompt = 'Add a brief welcoming response.';
        }
        if (op.operationId === 'server_StoryStatesController_analyze')
          exchange.request.body = metaState;
        if (op.operationId === 'server_StoryStatesController_save')
          exchange.request.body = simpleState;
        if (op.operationId === 'story-server_StoriesController_edit')
          exchange.request.body = {
            base_revision: 1,
            idempotency_key: 'rename-arrival-001',
            changes: [
              {
                resource_type: 'story',
                resource_id: sampleId,
                operation: 'put',
                expected_revision: 1,
                set: { story_title: 'Arrival at the valley' },
              },
            ],
          };
        if (op.operationId.includes('story-server_StoriesController_save'))
          exchange.request.body = { base_revision: 1, document: fixture };
      }
      const status = Object.keys(op.responses).find((k) => k !== 'default');
      const reply = op.responses[status];
      const content = reply.content ?? {};
      const stream = Boolean(content['text/event-stream']);
      const binary = !content['application/json'] && !stream;
      const response = binary
        ? { type: 'string', format: 'binary' }
        : (content['application/json'] ?? content['text/event-stream']).schema;
      exchange.response.status = Number(status);
      if (stream) {
        exchange.response.events = [sample(response, definitions)];
      } else if (binary) {
        exchange.response.headers = { 'Content-Type': Object.keys(content)[0] };
        exchange.response.body_file = 'downloaded-media.bin';
      } else {
        exchange.response.body = sample(response, definitions);
        if (op.operationId.includes('story-server_StoriesController_read'))
          exchange.response.body = { actor_id: sampleId, document: fixture };
        if (op.operationId.includes('story-server_StoriesController_create'))
          exchange.response.body = { story_id: sampleId, document: fixture };
        if (op.operationId === 'server_StateTypesController_save') {
          const { description, ...state } = simpleState;
          exchange.request.body = state;
        }
        if (op.operationId === 'server_ConversationAiController_generate') {
          exchange.request.body.conversation = conversation;
          exchange.request.body.source_id = id(102);
          exchange.request.body.prompt = 'Add a brief welcoming response.';
        }
        if (op.operationId === 'server_StoryStatesController_analyze')
          exchange.request.body = metaState;
        if (op.operationId === 'server_StoryStatesController_save')
          exchange.request.body = simpleState;
        if (op.operationId === 'story-server_StoriesController_edit')
          exchange.request.body = {
            base_revision: 1,
            idempotency_key: 'rename-arrival-001',
            changes: [
              {
                resource_type: 'story',
                resource_id: sampleId,
                operation: 'put',
                expected_revision: 1,
                set: { story_title: 'Arrival at the valley' },
              },
            ],
          };
        if (op.operationId.includes('story-server_StoriesController_save'))
          exchange.response.body = {
            revision: 2,
            document: { ...fixture, revision: 2 },
          };
        if (
          op.operationId.includes('story-server_StoriesController_initialize')
        )
          exchange.response.body = { document: fixture };
      }
      definitions[prefix + 'Request'] = {
        ...request,
        title: prefix + 'Request',
      };
      definitions[prefix + 'Response'] = {
        ...response,
        title: prefix + 'Response',
        ...(binary ? { tsType: 'ArrayBuffer' } : {}),
      };
      entries.push({ op, exchange, prefix, request, response, binary, stream });
    }
  }
  rewrite(definitions, '#/$defs/');
  const root = {
    title: typeName(profile) + 'HttpContracts',
    anyOf: entries.flatMap((e) =>
      ['Request', 'Response'].map((suffix) => ({
        $ref: '#/$defs/' + e.prefix + suffix,
      })),
    ),
    $defs: typeSchemas(definitions),
  };
  const code = await compile(root, root.title, {
    bannerComment: '',
    unknownAny: true,
    ignoreMinAndMaxItems: true,
    style: { printWidth: 80 },
  });
  write('docs/public/specifications/http-' + profile + '.d.ts', code);
  const types = declarations(code);
  const identifier = 'urn:nonlinear:' + profile;
  const registered = structuredClone(root);
  registered.$id = identifier;
  rewrite(registered, '#/$defs/');
  ajv.addSchema(registered);
  for (const entry of entries) {
    const { op, exchange, prefix, binary } = entry;
    for (const direction of ['Request', 'Response']) {
      const value =
        direction === 'Request'
          ? {
              ...(entry.request.properties.path
                ? {
                    path: Object.fromEntries(
                      op.parameters
                        .filter((p) => p.in === 'path')
                        .map((p) => [
                          p.name,
                          sample(p.schema, spec.components.schemas, p.name),
                        ]),
                    ),
                  }
                : {}),
              ...(exchange.request.body ? { body: exchange.request.body } : {}),
              ...(exchange.request.query
                ? { query: exchange.request.query }
                : {}),
              ...(exchange.request.headers
                ? { headers: exchange.request.headers }
                : {}),
            }
          : entry.stream
            ? exchange.response.events[0]
            : exchange.response.body;
      if (direction === 'Response' && binary) continue;
      const validate = ajv.getSchema(
        identifier + '#/$defs/' + prefix + direction,
      );
      if (!validate(value))
        throw Error(
          profile +
            ' ' +
            op.operationId +
            ' ' +
            direction +
            ': ' +
            JSON.stringify(validate.errors).slice(0, 1800),
        );
    }
    const snippet = ['Request', 'Response']
      .map((suffix) => {
        const declaration = types.get(prefix + suffix);
        if (!declaration)
          throw Error('Missing generated type ' + prefix + suffix);
        return declaration;
      })
      .join('\n\n');
    const block =
      '**TypeScript request and response**\n\n```ts\n' +
      snippet +
      '\n```\n\nShared native models are defined in the ' +
      '[downloadable TypeScript declarations](/specifications/http-' +
      profile +
      '.d.ts).\n\n**JSON use case**\n\n' +
      json(exchange) +
      '\n\nExample IDs are synthetic. Substitute authorized ' +
      'existing IDs and\n' +
      'the native records you actually read; do not submit ' +
      'fixtures over real\n' +
      'content. Examples are schema-checked; server ' +
      'reference/permission and\n' +
      'cross-field rules still apply.\n\n';
    const marker =
      '<!-- api-example:' + profile + ':' + op.operationId + ' -->';
    let found = false;
    for (const [file, text] of pages)
      if (text.includes(marker)) {
        pages.set(file, text.replace(marker, block));
        found = true;
        break;
      }
    if (!found) throw Error('Missing example anchor ' + marker);
    results.push({
      profile,
      operation_id: op.operationId,
      request: true,
      response: !binary,
      binary,
    });
  }
  write(
    'docs/public/specifications/http-' + profile + '.examples.json',
    entries.map((e) => ({ operation_id: e.op.operationId, ...e.exchange })),
  );
  console.log(profile + ': typed and checked ' + entries.length + ' examples');
}
if (!mcp_only)
  for (const [file, text] of pages) write(file, text);
const mcp = read('docs/public/specifications/mcp-tools.json');
let guide = readFileSync('docs/api/mcp.md', 'utf8').split('\n## `')[0];
const wrap = value => value.match(/.{1,78}(?:\s|$)|\S+?(?:\s|$)/g)
  .map(line => line.trim()).join('\n');
for (const tool of mcp.tools) {
  const prefix = typeName(tool.name);
  const snippets = [];
  for (const [field, suffix] of [
    ['inputSchema', 'Input'],
    ['outputSchema', 'Output'],
  ]) {
    const schema = {
      ...tool[field],
      title: prefix + suffix,
      $defs: typeSchemas(tool[field].$defs ?? {}),
    };
    schema.properties = typeSchemas({
      Wrapper: { ...schema, title: prefix + suffix },
    }).Wrapper.properties;
    const code = await compile(schema, prefix + suffix, {
      bannerComment: '',
      unknownAny: true,
      ignoreMinAndMaxItems: true,
      style: { printWidth: 80 },
    });
    const type = declarations(code).get(prefix + suffix);
    if (!type) throw Error('Missing MCP type ' + prefix + suffix);
    snippets.push(type);
    // Separate files avoid duplicated native declaration names between tools.
    write(
      'docs/public/specifications/mcp-' +
        tool.name +
        '-' +
        suffix.toLowerCase() +
        '.d.ts',
      code,
    );
    const validate = ajv.compile(schema);
    const value = cases[tool.name][suffix === 'Input' ? 'input' : 'output'];
    if (!validate(value))
      throw Error(
        tool.name +
          ' ' +
          suffix +
          ': ' +
          JSON.stringify(validate.errors).slice(0, 1800),
      );
  }
  const block =
    '\n\n<!-- generated-mcp:' +
    tool.name +
    ' -->\n' +

    '**JSON use case:** ' +
    cases[tool.name].use_case +
    '\n\n' +
    json({ input: cases[tool.name].input, output: cases[tool.name].output }) +
    '\n\nFull [input types](/specifications/mcp-' +
    tool.name +
    '-input.d.ts) · [output types](/specifications/mcp-' +
    tool.name +
    '-output.d.ts).\n<!-- /generated-mcp:' +
    tool.name +
    ' -->\n';
  const status = tool.name === 'test_player'
    ? 'Implemented in source; production rollout pending.'
    : tool['x-status'] === 'implemented-core'
      ? 'Implemented tool.' : 'Optional proposal; not a registered tool.';
  guide += '\n## `' + tool.name + '`\n\n' + status + '\n\n' +
    wrap(tool.description) + '\n' + block;
}
write('docs/api/mcp.md', guide.trimEnd() + '\n');
write('docs/public/specifications/mcp.examples.json',
  Object.fromEntries(mcp.tools.map(tool => [tool.name, cases[tool.name]])));
write('verification/api-example-checks.json', {
  http: results,
  mcp: mcp.tools.map((t) => t.name),
});
console.log('MCP: typed and checked ' + mcp.tools.length +
  ' input/output pairs');
