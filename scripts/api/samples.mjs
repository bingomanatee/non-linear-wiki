import { generateSync } from 'json-schema-faker';

export const sampleId = '00000000-0000-4000-8000-000000000001';
export const id = (n) =>
  '00000000-0000-4000-8000-' + String(n).padStart(12, '0');
export const richText = JSON.stringify({
  root: {
    type: 'root',
    version: 1,
    format: '',
    indent: 0,
    direction: null,
    children: [
      {
        type: 'paragraph',
        version: 1,
        format: '',
        indent: 0,
        direction: null,
        textFormat: 0,
        textStyle: '',
        children: [
          {
            type: 'text',
            version: 1,
            text: 'Welcome to the valley.',
            detail: 0,
            format: 0,
            mode: 'normal',
            style: '',
          },
        ],
      },
    ],
  },
});
export const conversation = {
  name: 'Arrival',
  links: [
    {
      id: id(104),
      source: id(101),
      target: id(102),
      source_handle: 'responses',
    },
    {
      id: id(105),
      source: id(102),
      target: id(103),
      source_handle: 'responses',
    },
  ],
  nodes: [
    {
      id: id(101),
      kind: 'entry',
      character_id: null,
      position: { x: 0, y: 0 },
      text: '',
    },
    {
      id: id(102),
      kind: 'statement',
      character_id: null,
      isNarration: true,
      position: { x: 200, y: 0 },
      text: richText,
    },
    {
      id: id(103),
      kind: 'end',
      character_id: null,
      position: { x: 400, y: 0 },
      text: '',
    },
  ],
};
export function sample(schema, schemas, hint = '', active = new Set()) {
  if (!schema || typeof schema !== 'object') return null;
  if (schema.$ref) {
    const name = schema.$ref.split('/').at(-1);
    if (active.has(name)) return null;
    return sample(schemas[name], schemas, hint, new Set([...active, name]));
  }
  if (Array.isArray(schema.type))
    return sample(
      {
        ...schema,
        type: schema.type.find((t) => t !== 'null') ?? schema.type[0],
      },
      schemas,
      hint,
      active,
    );
  if ('const' in schema) return schema.const;
  if ('default' in schema) return structuredClone(schema.default);
  if (schema.enum) return schema.enum[0];
  const union = schema.anyOf ?? schema.oneOf;
  if (union)
    return sample(
      union.find((s) => s.type !== 'null') ?? union[0],
      schemas,
      hint,
      active,
    );
  if (schema.allOf)
    return Object.assign(
      {},
      ...schema.allOf.map((s) => sample(s, schemas, hint, active)),
    );
  if (schema.type === 'null') return null;
  if (schema.type === 'array')
    return Array.from({ length: schema.minItems ?? 0 }, () =>
      sample(schema.items ?? {}, schemas, hint, active),
    );
  if (schema.type === 'object' || schema.properties) {
    const value = Object.fromEntries(
      (schema.required ?? []).map((k) => [
        k,
        sample(schema.properties?.[k] ?? {}, schemas, k, active),
      ]),
    );
    return value;
  }
  if (schema.type === 'boolean') return false;
  if (schema.type === 'number' || schema.type === 'integer')
    return Math.max(
      schema.minimum ?? 0,
      schema.exclusiveMinimum !== undefined ? schema.exclusiveMinimum + 1 : 0,
      /revision|version|count|limit|number/.test(hint) ? 1 : 0,
    );
  if (schema.type === 'string') {
    if (schema.format === 'uuid' || /(^id$|_id$)/.test(hint)) return sampleId;
    if (schema.format === 'email') return 'author@example.invalid';
    if (schema.format === 'date-time') return '2026-12-02T20:00:00.000Z';
    if (schema.format === 'date') return '2000-01-01';
    if (schema.format === 'uri' || /url$/.test(hint))
      return 'https://media.example.invalid/example.webp';
    if (/editor_state|page_document|^text$/.test(hint)) return richText;
    if (schema.pattern)
      return generateSync(schema, {
        seed: 42,
        maxLength: Math.max(schema.minLength ?? 0, 24),
      });
    const text = /title|name/.test(hint)
      ? 'Arrival'
      : /description|summary/.test(hint)
        ? 'The reader arrives in the valley.'
        : /label/.test(hint)
          ? 'Continue'
          : /query/.test(hint)
            ? 'arrival'
            : /request_id|idempotency/.test(hint)
              ? 'edit-arrival-001'
              : 'example';
    return text
      .padEnd(schema.minLength ?? 0, 'x')
      .slice(0, schema.maxLength ?? 200);
  }
  return {};
}
export const typeName = (id) =>
  id.replace(/(^|[^a-z0-9])([a-z])/gi, (_, _separator, letter) =>
    letter.toUpperCase(),
  );

export const simpleState = {
  id: id(200),
  name: 'readiness',
  description: 'Whether the reader is ready.',
  start_value_id: id(201),
  state_values: [{ id: id(201), name: 'ready', key: 'ready' }],
};
export const metaState = {
  id: id(220),
  name: 'Consistency',
  description: 'A remembered claim',
  start_value_id: id(222),
  state_values: [
    { id: id(221), name: 'Consistent' },
    { id: id(222), name: 'Unknown' },
  ],
  meta: {
    row_state_id: id(200),
    column_state_id: id(210),
    row_value_ids: [id(201)],
    column_value_ids: [id(211)],
    unknown_value_id: id(222),
    outputs: [{ color: '#ffffff', value_id: id(221) }],
    cells: [
      {
        row_value_id: id(201),
        column_value_id: id(211),
        output_value_id: id(221),
      },
    ],
  },
};
