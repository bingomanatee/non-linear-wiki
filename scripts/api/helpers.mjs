export function external(operation) {
  if (operation.method === 'EVENT') return false;
  if (operation.app === 'story-server')
    return operation.controller !== 'BridgeController';
  return /^\/(stories(?:\/|$)|image-input(?:\/|$)|state-types(?:\/|$))/.test(
    operation.path,
  );
}
export const key = (operation) =>
  operation.app + ' ' + operation.method + ' ' + operation.path;
export const slug = (operation) =>
  operation.app +
  '-' +
  operation.controller.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
export const json = (value) =>
  '```json\n' + JSON.stringify(value, null, 2) + '\n```\n';
export const path = (value) => value.replace(/:([a-z_]+)/gi, '{$1}');
export function expand(schema, schemas, active = new Set(), depth = 0) {
  if (!schema || typeof schema !== 'object') return schema;
  if (schema.$ref) {
    const id = schema.$ref.split('/').at(-1);
    if (active.has(id) || depth > 2) return schema;
    return expand(schemas[id], schemas, new Set([...active, id]), depth + 1);
  }
  if (Array.isArray(schema))
    return schema.map((s) => expand(s, schemas, active, depth));
  return Object.fromEntries(
    Object.entries(schema).map(([k, v]) => [
      k,
      expand(v, schemas, active, depth),
    ]),
  );
}
export function example(schema, schemas, active = new Set()) {
  if (schema.$ref) {
    const id = schema.$ref.split('/').at(-1);
    if (active.has(id)) return null;
    return example(schemas[id], schemas, new Set([...active, id]));
  }
  if ('const' in schema) return schema.const;
  if (schema.enum) return schema.enum[0];
  if (schema.default !== undefined) return schema.default;
  if (schema.anyOf || schema.oneOf)
    return example(
      (schema.anyOf ?? schema.oneOf).find((s) => s.type !== 'null') ?? {},
      schemas,
      active,
    );
  if (schema.type === 'array') return [];
  if (schema.type === 'object')
    return Object.fromEntries(
      (schema.required ?? []).map((k) => [
        k,
        example(schema.properties?.[k] ?? {}, schemas, active),
      ]),
    );
  if (schema.type === 'boolean') return false;
  if (schema.type === 'integer' || schema.type === 'number')
    return schema.minimum ?? 0;
  if (schema.type === 'null') return null;
  if (schema.format === 'uuid') return '00000000-0000-4000-8000-000000000001';
  if (schema.format === 'date-time') return '2026-12-02T20:00:00.000Z';
  if (schema.format === 'date') return '2000-01-01';
  return schema.type === 'string' ? 'example' : {};
}
export function checks(operation, data) {
  return [
    ...new Set(
      operation.contract.flatMap((k) =>
        (data.traces[k]?.checks ?? []).map(
          (check) =>
            'When `' +
            check.condition.replaceAll('`', "'").replace(/\s+/g, ' ') +
            '`: ' +
            check.errors
              .map(
                (e) => '`' + e.replaceAll('`', "'").replace(/\s+/g, ' ') + '`',
              )
              .join('; '),
        ),
      ),
    ),
  ];
}
export function bodyFor(operation, fixed) {
  const body = operation.parameters.filter((p) =>
    p.bindings.some((b) => b.kind === 'Body'),
  );
  if (!body.length) return undefined;
  const whole = body.find((p) =>
    p.bindings.some((b) => b.kind === 'Body' && !b.key),
  );
  if (whole) return fixed[operation.id] ?? whole.schema;
  const properties = {};
  const required = [];
  for (const parameter of body) {
    const binding = parameter.bindings.find((b) => b.kind === 'Body');
    properties[binding.key] = fixed[operation.id] ?? parameter.schema;
    if (!parameter.optional) required.push(binding.key);
  }
  return { type: 'object', properties, required, additionalProperties: true };
}
export function reachable(schemas, roots) {
  const result = {};
  function visit(value) {
    if (!value || typeof value !== 'object') return;
    if (value.$ref) {
      const id = value.$ref.split('/').at(-1);
      if (!(id in schemas)) throw new Error('Dangling schema ' + id);
      if (!(id in result)) {
        result[id] = schemas[id];
        visit(schemas[id]);
      }
    }
    Object.values(value).forEach(visit);
  }
  roots.forEach(visit);
  return result;
}
