import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve, relative, dirname } from 'node:path';
import { execFileSync } from 'node:child_process';

const root = resolve(process.argv[2]);
const output = resolve(process.argv[3]);
const require = createRequire(root + '/package.json');
const ts = require('typescript');
const commit = execFileSync('git', ['rev-parse', 'HEAD'], {
  cwd: root,
  encoding: 'utf8',
}).trim();
const source_branch = execFileSync('git', ['branch', '--show-current'], {
  cwd: root, encoding: 'utf8',
}).trim();
const working_tree = Boolean(execFileSync('git', [
  'status', '--porcelain', '--untracked-files=no', '--', '.',
  ':(exclude,glob)**/deprecated/**', ':(exclude,glob)reference/**',
], { cwd: root, encoding: 'utf8' }).trim());
const operations = [];
const schemas = {};
const traces = {};
const validators = {};
const models = {};
const methods = new Set([
  'Get',
  'Post',
  'Put',
  'Patch',
  'Delete',
  'Head',
  'Options',
  'All',
  'Sse',
  'SubscribeMessage',
]);
const decorators = (node) =>
  ts.canHaveDecorators(node)
    ? (ts.getDecorators(node) ?? []).map((d) => d.expression)
    : [];
const callName = (node) =>
  ts.isCallExpression(node) ? node.expression.getText() : '';
const cleanPath = (value) =>
  value
    .replaceAll(root + '/', '')
    .replace(/import\("[^"\n]*node_modules[^"\n]*"\)/g, 'ExternalType');

for (const app of ['server', 'story-server']) {
  const configPath = resolve(root, 'apps', app, 'tsconfig.json');
  const config = ts.readConfigFile(configPath, ts.sys.readFile);
  const parsed = ts.parseJsonConfigFileContent(
    config.config,
    ts.sys,
    dirname(configPath),
  );
  const program = ts.createProgram(
    [
      ...parsed.fileNames,
      resolve(root, 'projects/player-session/src/types.ts'),
      resolve(root, 'projects/story-runtime/src/player/headless/types.ts'),
      resolve(root, 'projects/story-protocol/src/player.ts'),
    ],
    {
      ...parsed.options,
      noEmit: true,
    },
  );
  const checker = program.getTypeChecker();
  const ids = new Map();
  function value(node, seen = new Set()) {
    if (!node) return '';
    if (ts.isStringLiteralLike(node)) return node.text;
    if (ts.isArrayLiteralExpression(node))
      return node.elements.map((n) => value(n, seen));
    if (ts.isObjectLiteralExpression(node))
      return Object.fromEntries(
        node.properties
          .filter(ts.isPropertyAssignment)
          .map((p) => [
            p.name.getText().replaceAll(/['"]/g, ''),
            value(p.initializer, seen),
          ]),
      );
    let symbol = checker.getSymbolAtLocation(node);
    if (symbol?.flags & ts.SymbolFlags.Alias)
      symbol = checker.getAliasedSymbol(symbol);
    const decl = symbol?.valueDeclaration;
    if (decl?.initializer && !seen.has(decl)) {
      seen.add(decl);
      return value(decl.initializer, seen);
    }
    const type = checker.getTypeAtLocation(node);
    if (type.isStringLiteral()) return type.value;
    return node.getText();
  }
  function schema(type, location, depth = 0) {
    if (!type) return {};
    const flags = type.flags;
    if (flags & ts.TypeFlags.Undefined) return undefined;
    if (flags & ts.TypeFlags.Never) return { not: {} };
    if (flags & (ts.TypeFlags.Any | ts.TypeFlags.Unknown))
      return {
        description:
          'Unconstrained at the TypeScript boundary; see runtime ' +
          'validation in this operation’s contract trace.',
        'x-typescript': checker.typeToString(type),
      };
    if (flags & ts.TypeFlags.Null) return { type: 'null' };
    if (type.isStringLiteral()) return { type: 'string', const: type.value };
    if (type.isNumberLiteral()) return { type: 'number', const: type.value };
    if (flags & ts.TypeFlags.BooleanLiteral)
      return {
        type: 'boolean',
        const: type.intrinsicName === 'true',
      };
    if (flags & (ts.TypeFlags.String | ts.TypeFlags.TemplateLiteral))
      return { type: 'string' };
    if (flags & ts.TypeFlags.Number) return { type: 'number' };
    if (flags & ts.TypeFlags.Boolean) return { type: 'boolean' };
    if (flags & ts.TypeFlags.Void) return { type: 'null' };
    if (type.isUnion()) {
      const key = app.replace('-', '_') + '_' + type.id;
      if (ids.has(type.id)) return { $ref: '#/components/schemas/' + key };
      ids.set(type.id, key);
      schemas[key] = {};
      const items = type.types
        .map((t) => schema(t, location, depth))
        .filter(Boolean);
      schemas[key] = items.length === 1 ? items[0] : { anyOf: items };
      return { $ref: '#/components/schemas/' + key };
    }
    const name = type.aliasSymbol?.name ?? type.symbol?.name ?? '';
    if (name === 'Date') return { type: 'string', format: 'date-time' };
    if (['Buffer', 'Uint8Array', 'StreamableFile'].includes(name))
      return {
        type: 'string',
        contentEncoding: 'base64',
        description:
          'Binary value. HTTP handlers may stream raw bytes; ' +
          'see response content type and headers.',
      };
    const awaited =
      name === 'Promise' ? checker.getTypeArguments(type)[0] : type;
    if (awaited && awaited !== type)
      return schema(awaited, location, depth + 1);
    if (checker.isArrayType(type) || checker.isTupleType(type)) {
      const key = app.replace('-', '_') + '_' + type.id;
      if (ids.has(type.id)) return { $ref: '#/components/schemas/' + key };
      ids.set(type.id, key);
      schemas[key] = {
        type: 'array',
        items:
          schema(checker.getTypeArguments(type)[0], location, depth + 1) ?? {},
      };
      return { $ref: '#/components/schemas/' + key };
    }
    if (name === 'Observable')
      return schema(checker.getTypeArguments(type)[0], location, depth + 1);
    if (['Response', 'Request', 'Readable'].includes(name))
      return {
        description:
          'Framework-managed HTTP response. See handler headers, ' +
          'redirects, status and binary handling in the contract trace.',
        'x-typescript': name,
      };
    if (depth > 28) throw new Error('Schema nesting exceeded for ' + name);
    const key = app.replace('-', '_') + '_' + type.id;
    if (ids.has(type.id)) return { $ref: '#/components/schemas/' + key };
    ids.set(type.id, key);
    schemas[key] = {};
    const properties = {};
    const required = [];
    for (const property of checker.getPropertiesOfType(type)) {
      const decl = property.valueDeclaration ?? property.declarations?.[0];
      if (decl && (ts.isMethodSignature(decl) || ts.isMethodDeclaration(decl)))
        continue;
      const propertyType = checker.getTypeOfSymbolAtLocation(
        property,
        decl ?? location,
      );
      const item = schema(propertyType, decl ?? location, depth + 1);
      if (!item) continue;
      const comment = ts.displayPartsToString(
        property.getDocumentationComment(checker),
      );
      properties[property.name] = comment
        ? { ...item, description: comment }
        : item;
      if (
        !(property.flags & ts.SymbolFlags.Optional) &&
        !(
          propertyType.isUnion() &&
          propertyType.types.some((t) => t.flags & ts.TypeFlags.Undefined)
        )
      )
        required.push(property.name);
    }
    const index = checker.getIndexTypeOfType(type, ts.IndexKind.String);
    schemas[key] = {
      title: name && !name.startsWith('__') ? name : key,
      type: 'object',
      properties,
      ...(required.length ? { required } : {}),
      additionalProperties: index ? schema(index, location, depth + 1) : true,
    };
    return { $ref: '#/components/schemas/' + key };
  }
  function trace(node, level = 0, visited = new Set()) {
    if (!node || !node.body || level > 3) return [];
    const sf = node.getSourceFile();
    if (
      !sf.fileName.startsWith(root + '/') ||
      sf.fileName.includes('/node_modules/')
    )
      return [];
    const line = sf.getLineAndCharacterOfPosition(node.getStart()).line + 1;
    const key = relative(root, sf.fileName) + ':' + line;
    if (visited.has(key)) return [];
    visited.add(key);
    const text = node.getText(sf);
    const checks = [];
    function check(n) {
      if (ts.isIfStatement(n)) {
        const exits = [];
        function exit(e) {
          if (ts.isThrowStatement(e)) exits.push(e.getText(sf));
          if (ts.isCallExpression(e) && e.expression.getText(sf) === 'fail') {
            exits.push(
              'fail(' +
                e.arguments.map((a) => JSON.stringify(value(a))).join(', ') +
                ')',
            );
          }
          ts.forEachChild(e, exit);
        }
        exit(n.thenStatement);
        if (exits.length)
          checks.push({
            condition: n.expression.getText(sf),
            errors: exits,
          });
      }
      ts.forEachChild(n, check);
    }
    check(node.body);
    traces[key] = {
      source: relative(root, sf.fileName),
      line,
      checks,
      declaration: cleanPath(text),
    };
    const result = [key];
    function visit(n) {
      if (ts.isCallExpression(n)) {
        if (
          ts.isPropertyAccessExpression(n.expression) &&
          ['safeParse', 'parse', 'safeParseAsync'].includes(
            n.expression.name.text,
          )
        ) {
          const receiver = n.expression.expression;
          const receiverType = checker.getTypeAtLocation(receiver);
          const inputSymbol = receiverType.getProperty('_input');
          if (inputSymbol) {
            const inputType = checker.getTypeOfSymbolAtLocation(
              inputSymbol,
              receiver,
            );
            let symbol = checker.getSymbolAtLocation(receiver);
            if (symbol?.flags & ts.SymbolFlags.Alias)
              symbol = checker.getAliasedSymbol(symbol);
            const declaration = symbol?.valueDeclaration;
            {
              const source = relative(
                root,
                (declaration ?? receiver).getSourceFile().fileName,
              );
              const name = receiver.getText();
              const validatorKey = source + ':' + name;
              validators[validatorKey] = {
                name,
                source,
                schema: schema(inputType, receiver),
                declaration: cleanPath((declaration ?? receiver).getText()),
              };
              traces[key].validators ??= [];
              if (!traces[key].validators.includes(validatorKey))
                traces[key].validators.push(validatorKey);
            }
          }
        }
        const signature = checker.getResolvedSignature(n);
        const decl = signature?.declaration;
        if (decl?.body) result.push(...trace(decl, level + 1, visited));
      }
      ts.forEachChild(n, visit);
    }
    visit(node.body);
    return [...new Set(result)];
  }
  if (app === 'story-server') {
    for (const sf of program.getSourceFiles()) {
      if (!sf.fileName.startsWith(root + '/projects/')) continue;
      for (const statement of sf.statements) {
        if (
          (ts.isInterfaceDeclaration(statement) ||
            ts.isTypeAliasDeclaration(statement)) &&
          [
            'ContentWindow',
            'HistoryWindow',
            'ContentAudio',
            'AudioClip',
            'SessionCommand',
            'PlayerSnapshot',
            'EventPage',
            'SessionView',
            'StoryEditionSummary',
            'CharacterRecord',
            'ImageInputRecord',
            'StoryReviewMessage',
          ].includes(statement.name.text)
        ) {
          models[statement.name.text] = schema(
            checker.getTypeAtLocation(statement.name),
            statement,
          );
        }
      }
    }
  }
  for (const sf of program.getSourceFiles()) {
    if (
      !sf.fileName.startsWith(resolve(root, 'apps', app, 'src') + '/') ||
      /\.(test|spec|fixture)\.ts$/.test(sf.fileName)
    )
      continue;
    for (const cl of sf.statements.filter(ts.isClassDeclaration)) {
      const ds = decorators(cl);
      const controller = ds.find((d) => callName(d) === 'Controller');
      const gateway = ds.find((d) => callName(d) === 'WebSocketGateway');
      if (!controller && !gateway) continue;
      const prefix = controller
        ? value(controller.arguments[0])
        : value(gateway.arguments[0]);
      for (const member of cl.members.filter(ts.isMethodDeclaration)) {
        for (const decorator of decorators(member)) {
          const verb = callName(decorator);
          if (!methods.has(verb)) continue;
          const route = value(decorator.arguments[0]);
          const routes = Array.isArray(route) ? route : [route];
          const signature = checker.getSignatureFromDeclaration(member);
          const result = schema(
            checker.getReturnTypeOfSignature(signature),
            member,
          );
          const parameters = member.parameters
            .filter((parameter) =>
              decorators(parameter).some(
                (d) => !['Req', 'Res', 'ConnectedSocket'].includes(callName(d)),
              ),
            )
            .map((parameter) => ({
              name: parameter.name.getText(),
              bindings: decorators(parameter).map((d) => ({
                kind: callName(d),
                key: value(d.arguments?.[0]),
                pipes: (d.arguments ?? []).slice(1).map((a) => a.getText()),
              })),
              optional: Boolean(
                parameter.questionToken || parameter.initializer,
              ),
              default: parameter.initializer?.getText(),
              schema: schema(checker.getTypeAtLocation(parameter), parameter),
              type: cleanPath(
                checker.typeToString(
                  checker.getTypeAtLocation(parameter),
                  parameter,
                  ts.TypeFormatFlags.NoTruncation,
                ),
              ),
            }))
            .filter((p) =>
              p.bindings.some(
                (b) => !['Req', 'Res', 'ConnectedSocket'].includes(b.kind),
              ),
            );
          const contract = trace(member);
          for (const suffix of routes) {
            const path =
              verb === 'SubscribeMessage'
                ? suffix
                : '/' +
                  [prefix, suffix]
                    .filter(Boolean)
                    .join('/')
                    .replace(/^\/+/, '');
            const method =
              verb === 'SubscribeMessage'
                ? 'EVENT'
                : verb === 'Sse'
                  ? 'GET'
                  : verb.toUpperCase();
            const id =
              app +
              '_' +
              cl.name.text +
              '_' +
              member.name.getText() +
              (routes.length > 1 ? '_' + routes.indexOf(suffix) : '');
            operations.push({
              id,
              app,
              controller: cl.name.text,
              method,
              path,
              sse: verb === 'Sse',
              namespace: gateway ? prefix : undefined,
              parameters,
              response: result,
              contract,
              decorators: decorators(member).map((d) => d.getText()),
              source: relative(root, sf.fileName),
              line:
                sf.getLineAndCharacterOfPosition(member.getStart()).line + 1,
            });
          }
        }
      }
    }
  }
}
mkdirSync(dirname(output), { recursive: true });
writeFileSync(
  output,
  JSON.stringify(
    { commit, source_branch, working_tree, operations, schemas, traces,
      validators, models },
    null,
    2,
  ) + '\n',
);
console.log(
  JSON.stringify({
    commit,
    operations: operations.length,
    schemas: Object.keys(schemas).length,
    traces: Object.keys(traces).length,
  }),
);
