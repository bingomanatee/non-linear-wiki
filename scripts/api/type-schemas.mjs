import { typeName } from './samples.mjs';

// Keep native generic dictionaries readable and preserve impossible values.
// JSON Schema's `not: {}` is `never`; the TS generator otherwise broadens it.
export function typeSchemas(definitions) {
  const result = structuredClone(definitions);
  function primitive(schema) {
    if (!schema || typeof schema !== 'object') return undefined;
    if (schema.not && !Object.keys(schema.not).length) return 'never';
    if (
      schema['x-typescript'] === 'unknown' ||
      schema['x-typescript'] === 'any'
    )
      return 'unknown';
    if (!Object.keys(schema).length) return 'unknown';
    if (schema.type === 'string') return 'string';
    if (schema.type === 'boolean') return 'boolean';
    if (schema.type === 'number' || schema.type === 'integer') return 'number';
    if (schema.type === 'null') return 'null';
    return undefined;
  }
  function walk(value, context, active = new Set()) {
    if (!value || typeof value !== 'object') return value;
    if (value.$ref) {
      const key = value.$ref.split('/').at(-1);
      const target = result[key];
      if (target?.title === 'Record' && !active.has(key)) {
        const scalar = primitive(target.additionalProperties);
        if (scalar)
          return {
            ...target,
            title: undefined,
            tsType: 'Record<string, ' + scalar + '>',
          };
        return walk(
          { ...target, title: context + 'ByKey' },
          context,
          new Set([...active, key]),
        );
      }
      return value;
    }
    if (Array.isArray(value)) return value.map((v) => walk(v, context, active));
    return Object.fromEntries(
      Object.entries(value).map(([key, child]) => {
        if (key === 'properties')
          return [
            key,
            Object.fromEntries(
              Object.entries(child).map(([name, schema]) => [
                name,
                walk(schema, context + typeName(name), active),
              ]),
            ),
          ];
        return [key, walk(child, context, active)];
      }),
    );
  }
  for (const [key, schema] of Object.entries(result))
    result[key] = walk(schema, typeName(schema.title ?? key));
  return result;
}
