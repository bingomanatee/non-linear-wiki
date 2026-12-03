import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { transport } from './api/transport.mjs';
import {
  contracts,
  object,
  string,
  integer,
  uuid,
  boolean,
} from './api/contracts.mjs';
import {
  external,
  key,
  slug,
  json,
  path,
  expand,
  example,
  checks,
  bodyFor,
  reachable,
} from './api/helpers.mjs';

const write = (file, text) => {
  mkdirSync(file.slice(0, file.lastIndexOf('/')), { recursive: true });
  writeFileSync(file, text);
};
const read = (profile) =>
  JSON.parse(
    readFileSync('verification/api-sources/' + profile + '.json', 'utf8'),
  );
const datasets = { main: read('main'), compatible: read('compatible') };
const profiles = Object.fromEntries(
  Object.entries(datasets).map(([name, d]) => [
    name,
    new Map(d.operations.filter(external).map((o) => [key(o), o])),
  ]),
);
const errors = object({ code: string() });
const nativeError = object(
  {
    statusCode: integer(400),
    message: {
      anyOf: [string(), { type: 'array', items: string() }],
    },
    error: string(),
  },
  ['statusCode', 'message'],
);
const groups = new Map();
const coverage = {};
for (const [profile, data] of Object.entries(datasets)) {
  const { fixed } = contracts(data);
  // This endpoint checks a reviewed serialized editor document, not a token.
  fixed.server_BlogReviewController_approve = object({
    editor_state: string({ maxLength: 1000000 }),
  });
  const selected = data.operations.filter(external);
  const paths = {};
  const manifest = [];
  for (const original of selected) {
    const operations =
      original.method !== 'ALL'
        ? [original]
        : original.path.endsWith('/:operation')
          ? [
              {
                ...original,
                method: 'POST',
                path: original.path.replace('/:operation', '/command'),
                variant: 'command',
              },
              {
                ...original,
                method: 'GET',
                path: original.path.replace('/:operation', '/history'),
                variant: 'history',
              },
            ]
          : [
              { ...original, method: 'GET', variant: 'read' },
              { ...original, method: 'POST', variant: 'advance' },
            ];
    for (const operation of operations) {
      const parameters = [];
      const names = [...operation.path.matchAll(/:([a-z_]+)/gi)].map(
        (m) => m[1],
      );
      for (const name of names) {
        const parameter = operation.parameters.find((p) =>
          p.bindings.some((b) => b.kind === 'Param' && b.key === name),
        );
        parameters.push({
          name,
          in: 'path',
          required: true,
          schema: parameter?.bindings.some((b) =>
            b.pipes.includes('ParseUUIDPipe'),
          )
            ? uuid
            : string(),
        });
      }
      for (const parameter of operation.parameters) {
        for (const binding of parameter.bindings) {
          const where = { Query: 'query', Headers: 'header' }[binding.kind];
          if (!where || !binding.key || binding.key === 'cookie') continue;
          parameters.push({
            name: binding.key,
            in: where,
            required: !parameter.optional,
            schema: parameter.schema,
            ...(parameter.default
              ? { description: 'Source default: ' + parameter.default }
              : {}),
          });
        }
      }
      const wire = transport(operation, data, profile);
      for (const [where, items] of [
        ['query', wire.query],
        ['header', wire.headers],
      ]) {
        for (const parameter of items) {
          const existing = parameters.find(
            (p) =>
              p.in === where &&
              p.name.toLowerCase() === parameter.name.toLowerCase(),
          );
          if (existing)
            Object.assign(existing, parameter, {
              required: parameter.required ?? false,
            });
          else
            parameters.push({
              ...parameter,
              in: where,
              required: parameter.required ?? false,
            });
        }
      }
      const native = operation.app === 'story-server';
      const publicReader = native && /\/public\//.test(operation.path);
      const guardText = operation.contract
        .map((k) => data.traces[k]?.declaration ?? '')
        .join('\n');
      const permission = publicReader
        ? 'Eligible published edition; origin and story player policy. ' +
          'Reader session identity must match playback user_id.'
        : native
          ? 'Signed-in story-service session and story authorization.'
          : 'Application session and the ownership, visibility, maturity, ' +
            'and role checks listed below. A player credential is ' +
            'insufficient.';
      const authoring = /\/(edit|query)$/.test(operation.path);
      const status =
        original.method === 'ALL'
          ? '200'
          : /@HttpCode\(200\)/.test(operation.decorators.join(' '))
            ? '200'
            : operation.method === 'POST'
              ? '201'
              : '200';
      let body = bodyFor(operation, fixed);
      if (operation.variant === 'advance')
        body = fixed['story-server_PlayerController_advance'];
      if (operation.variant === 'command')
        body = fixed['story-server_PlayerController_command'];
      const validatorKeys = [
        ...new Set(
          operation.contract.flatMap((k) => data.traces[k]?.validators ?? []),
        ),
      ];
      const runtimeSchemas = validatorKeys.map((k) => data.validators[k]);
      const ruleList = checks(operation, data);
      const response = wire.response;
      const id =
        operation.id + (operation.variant ? '_' + operation.variant : '');
      const spec = {
        operationId: id,
        tags: [operation.controller],
        summary: operation.id.split('_').at(-1).replaceAll('_', ' '),
        description: permission + '\n\n' + ruleList.join('\n\n'),
        parameters,
        security: publicReader
          ? [{}, { playerCredential: [] }]
          : [{ applicationSession: [] }],
        ...(body
          ? {
              requestBody: {
                required: true,
                content: {
                  'application/json': { schema: body },
                },
              },
            }
          : {}),
        responses: {
          [status]: {
            description:
              'Successful operation. See source status ' +
              'overrides and binary behavior in x-handler-decorators.',
            content: {
              [wire.contentType ??
              (wire.binary ? 'image/*' : 'application/json')]: {
                schema: response,
              },
            },
          },
          default: {
            description:
              'Authentication, validation, authorization, ' +
              'conflict, or service failure; see the errors and ' +
              'concurrency guide.',
            content: {
              'application/json': {
                schema: native ? errors : { anyOf: [nativeError, {
                type: 'object', properties: { code: string(),
                  message: string(), field: string(), error: string() },
                additionalProperties: true, anyOf: [
                  { required: ['code'] }, { required: ['message'] },
                  { required: ['error'] },
                ],
              }] },
              },
            },
          },
        },
        'x-source': {
          commit: data.commit,
          ...(data.working_tree ? { working_tree: true } : {}),
          file: operation.source,
          line: operation.line,
        },
        'x-availability':
          profile === 'main' ? 'source-contract' : 'compatible-source-baseline',
        'x-handler-decorators': operation.decorators,
        'x-runtime-validation': runtimeSchemas.map((v) => ({
          name: v.name,
          schema: v.runtime_schema ?? v.schema,
        })),
        'x-record-concurrency': /@versioned_(read|update)/.test(guardText),
        'x-runtime-checks': ruleList,
      };
      if (profile === 'main' &&
        operation.id === 'story-server_StoriesController_image') {
        spec.responses['304'] = { description:
          'ETag matched; no response body. Authorization is still required.' };
      }
      if (operation.path.endsWith('/initialize')) {
        spec.responses['200'] = spec.responses[status];
        spec.responses['201'] = spec.responses[status];
      }
      paths[path(operation.path)] ??= {};
      const method = operation.method.toLowerCase();
      if (paths[path(operation.path)][method])
        throw Error('Duplicate operation ' + key(operation));
      paths[path(operation.path)][method] = spec;
      manifest.push({
        id,
        method: operation.method,
        path: path(operation.path),
        source: operation.source,
        line: operation.line,
      });
      const page = slug(operation);
      if (!groups.has(page)) groups.set(page, []);
      groups
        .get(page)
        .push({
          profile,
          operation,
          spec,
          body,
          runtimeSchemas,
          data,
          ruleList,
          permission,
          authoring,
        });
    }
  }
  const usedSchemas = reachable(data.schemas, Object.values(paths));
  const openapi = {
    openapi: '3.1.0',
    info: {
      title: 'Non Linear external HTTP API — ' + profile,
      version: profile === 'main' ? '5.0.0' : data.commit.slice(0, 12),
      description:
        'Source-derived contracts, not an assertion that every ' +
        'source operation is deployed. See the versioning guide. No internal ' +
        'system endpoints or socket events are included.',
    },
    'x-native-schema-version': profile === 'main' ? 5 : 2,
    servers: [{ url: 'https://api.nonlinearstory.com' }],
    paths,
    components: {
      schemas: usedSchemas,
      securitySchemes: {
        applicationSession: {
          type: 'apiKey',
          in: 'cookie',
          name: 'non_linear_session',
        },
        playerCredential: {
          type: 'http',
          scheme: 'bearer',
          description:
            'Story-scoped backend reading credential; grants no ' +
            'authoring permission.',
        },
      },
    },
  };
  write(
    'docs/public/specifications/http-' + profile + '.openapi.json',
    JSON.stringify(openapi, null, 2) + '\n',
  );
  write(
    'verification/http-' + profile + '-coverage.json',
    JSON.stringify({ commit: data.commit, operations: manifest }, null, 2) +
      '\n',
  );
  coverage[profile] = {
    declared_external_routes: selected.length,
    http_operations: manifest.length,
    schemas: Object.keys(usedSchemas).length,
    excluded_internal_or_socket_declarations:
      data.inventory.excluded_system_or_socket,
  };
}
const toc = [];
for (const [page, entries] of [...groups].sort(([a], [b]) =>
  a.localeCompare(b),
)) {
  const first = entries[0].operation;
  const label = first.controller
    .replace(/Controller$/, '')
    .replace(/([a-z])([A-Z])/g, '$1 $2');
  const title =
    label + (first.app === 'story-server' ? ' (story service)' : '');
  toc.push(
    '| [' +
      title +
      '](./reference/' +
      page +
      ') | ' +
      entries.filter((e) => e.profile === 'main').length +
      ' | ' +
      entries.filter((e) => e.profile === 'compatible').length +
      ' |',
  );
  let text =
    '# ' +
    title +
    '\n\n' +
    'HTTP contracts for external content clients. Choose the ' +
    'matching source\n' +
    'profile; source availability is separate from deployment. Read\n' +
    '[versioning](../versioning) and [errors](../errors) first.\n\n';
  for (const profile of ['compatible', 'main']) {
    const items = entries.filter((e) => e.profile === profile);
    if (!items.length) continue;
    const data = items[0].data;
    text +=
      '## ' +
      profile +
      ' source profile\n\n' +
      'Pinned source: `' +
      data.commit +
      '`.\n\n';
    for (const item of items) {
      const { operation, spec, body, runtimeSchemas, ruleList } = item;
      text +=
        '### ' +
        operation.method +
        ' `' +
        path(operation.path) +
        '`\n\nOperation ID: `' +
        spec.operationId +
        '`.\n\n' +
        item.permission +
        '\n\n' +
        '<!-- api-example:' +
        profile +
        ':' +
        spec.operationId +
        ' -->\n\n';
      if (spec['x-record-concurrency'])
        text += 'Uses the [record concurrency contract](../concurrency).\n\n';
      text += '**Parameters**\n\n';
      if (spec.parameters.length) {
        text +=
          '| Name | Location | Required | Schema |\n' +
          '| --- | --- | --- | --- |\n';
        for (const p of spec.parameters)
          text +=
            '| `' +
            p.name +
            '` | ' +
            p.in +
            ' | ' +
            (p.required ? 'yes' : 'no') +
            ' | `' +
            JSON.stringify(p.schema).replaceAll('|', '\\|') +
            '` |\n';
        text += '\n';
      } else text += 'No explicit path or named query parameters.\n\n';
      const query = operation.parameters.find((p) =>
        p.bindings.some((b) => b.kind === 'Query' && !b.key),
      );
      if (query)
        text +=
          'Query object schema:\n\n' +
          json(expand(query.schema, data.schemas)) +
          '\n';
      text +=
        '**Schema reference:** [' +
        profile +
        ' OpenAPI](/specifications/http-' +
        profile +
        '.openapi.json), ' +
        'operation `' +
        spec.operationId +
        '`.\n\n';
      text +=
        'Default success status: `' +
        Object.keys(spec.responses)[0] +
        '`. See the shared HTTP rules for response headers and overrides.\n\n';
      if (runtimeSchemas.length)
        text +=
          'Runtime validators: ' +
          runtimeSchemas.map((v) => '`' + v.name + '`').join(', ') +
          '. Their complete schemas are included with this ' +
          'OpenAPI operation.\n\n';
      if (ruleList.length)
        text +=
          '<details>\n' +
          '<summary>Validation, access, and error rules</summary>\n\n' +
          ruleList.map((rule) => '- ' + rule).join('\n') +
          '\n\n</details>\n\n';
      text +=
        'Read the [shared HTTP rules](../http-contract) for body limits,\n' +
        'headers, binary delivery, pagination, and failure envelopes.\n\n' +
        'Source: `' +
        operation.source +
        ':' +
        operation.line +
        '`.\n\n';
    }
  }
  write('docs/api/reference/' + page + '.md', text);
}
const intro =
  '# External HTTP endpoint reference\n\n' +
  'This reference covers story authoring, editions, media, draft ' +
  'playback, and\n' +
  'published reading. Internal account administration, billing, ' +
  'system bridges,\n' +
  'and Socket.IO contracts are excluded. External clients need HTTP only.\n\n' +
  'The `compatible` profile records the older source baseline used by the\n' +
  'hosted protocol 2 model. `main` records the schema 5 source. They are\n' +
  '**not interchangeable schemas**; see [versioning](./versioning).\n\n' +
  '| Resource | Main operations | Compatible operations |\n' +
  '| --- | ---: | ---: |\n' +
  toc.join('\n') +
  '\n\n' +
  '## Machine-readable specifications\n\n' +
  '- [Current source OpenAPI 3.1](/specifications/http-main.openapi.json)\n' +
  '- [Compatible source OpenAPI ' +
  '3.1](/specifications/http-compatible.openapi.json)\n' +
  '- [Access, media, and token ' +
  'extensions](/specifications/http-extensions.openapi.json)\n' +
  '- [MCP v5 tool schemas](/specifications/mcp-tools.json)\n\n' +
  'JSON Schema `$ref` values resolve within each OpenAPI file. ' +
  'Runtime validators\n' +
  'take precedence over permissive TypeScript shapes; cross-field ' +
  'and permission\n' +
  'checks are documented with each operation. A flexible JSON field is not\n' +
  'permission to submit arbitrary database records or another ' +
  'protocol version.\n';
write('docs/api/endpoints.md', intro);
write(
  'verification/api-coverage.json',
  JSON.stringify(coverage, null, 2) + '\n',
);
console.log(JSON.stringify(coverage));
