import { readFileSync, writeFileSync } from 'node:fs';
import {
  object,
  string,
  integer,
  uuid,
  boolean,
  array,
  enumeration,
  nullable,
} from './api/contracts.mjs';
import { reachable } from './api/helpers.mjs';

const http = JSON.parse(
  readFileSync('docs/public/specifications/http-main.openapi.json', 'utf8'),
);
const schemas = http.components.schemas;
const source = JSON.parse(
  readFileSync('verification/api-sources/main.json', 'utf8'),
);
const allowedFields = source.resource_fields;
schemas.NativePage = object(
  { id: uuid, page_text: string(), page_document: string() },
  ['id'],
);
const native = (name) => {
  const entry = Object.entries(schemas).find(([, s]) => s.title === name);
  if (!entry && name === 'NativePage')
    return {
      $ref: '#/components/schemas/NativePage',
    };
  if (!entry) throw Error('Native schema missing: ' + name);
  return { $ref: '#/components/schemas/' + entry[0] };
};
const strict = (properties, required = Object.keys(properties), extra = {}) =>
  object(properties, required, { additionalProperties: false, ...extra });
const ids = {
  oneOf: [
    uuid,
    array(uuid, {
      minItems: 1,
      maxItems: 50,
      uniqueItems: true,
    }),
  ],
};
const version = {
  oneOf: [enumeration(['live', 'editing']), uuid],
  default: 'live',
};
const selected = strict({
  requested: version,
  edition_id: nullable(uuid),
  editing_revision: nullable(integer(1)),
});
const identity = { story_id: uuid };
const read = { ...identity, version };
const write = {
  ...identity,
  base_revision: integer(1),
  request_id: string({ minLength: 1, maxLength: 128 }),
};
const cursor = string({ maxLength: 2048 });
const common = {
  story_id: uuid,
  resolved_version: selected,
  schema_profile: { const: 'studio-containment-v3' },
};
const issue = strict(
  { code: string(), message: string(), block_id: uuid, field: string() },
  ['code', 'message'],
);
const result = (properties) => strict({ ...common, ...properties });
const annotation = (readOnly) => ({
  readOnlyHint: readOnly,
  destructiveHint: !readOnly,
  idempotentHint: readOnly,
  openWorldHint: false,
});
const tools = [];
function add(
  name,
  title,
  description,
  inputSchema,
  outputSchema,
  readOnly = true,
  extension = false,
) {
  tools.push({
    name,
    title,
    description,
    inputSchema,
    outputSchema,
    annotations: annotation(readOnly),
    'x-status': extension ? 'proposed-optional-extension' : 'implemented-core',
  });
}
const treeItem = {
  title: 'StoryStructureItem',
  ...strict({
    children: array({ $ref: '#/components/schemas/StructureItem' }),
    id: uuid,
    kind: string(),
    name: string(),
    title: string(),
    parent_id: nullable(uuid),
    placement_id: nullable(uuid),
    position: integer(0),
    content_id: nullable(uuid),
    jumps: array(
      strict({
        reference_id: uuid,
        target_id: uuid,
        target_type: enumeration(['node', 'record']),
        resolved: boolean,
      }),
    ),
  }),
};
schemas.StructureItem = treeItem;
add(
  'get_story_structure',
  'Read the story map',
  'Return the complete structural tree, titles, IDs, order and jump targets. ' +
    'Exclude prose, image bytes, image URLs, and descriptions. ' +
    'Default to live.',
  strict(read, ['story_id']),
  result({
    root: treeItem,
    editing_revision: integer(1),
    node_count: integer(0),
  }),
);
const image = {
  title: 'ImageMetadata',
  ...strict(
    {
      id: uuid,
      status: enumeration(['found', 'not_found']),
      content_type: enumeration([
        'image/jpeg',
        'image/png',
        'image/webp',
        'image/gif',
        'image/avif',
      ]),
      width: integer(1),
      height: integer(1),
      byte_size: integer(0),
      url: string({ format: 'uri' }),
      expires_at: string({ format: 'date-time' }),
      sha256: string({ pattern: '^[0-9a-f]{64}$' }),
    },
    ['id', 'status'],
  ),
};
add(
  'get_images',
  'Read selected images',
  'Return authorized image metadata and short-lived delivery ' +
  'URLs. IDs accept ' +
    'one UUID or up to 50 UUIDs. No base64 or full-size image bytes in JSON.',
  strict(
    {
      ...read,
      ids,
      rendition: { ...enumeration(['thumbnail', 'display', 'source']),
      default: 'display' },
    },
    ['story_id', 'ids'],
  ),
  result({ images: array(image, { maxItems: 50 }) }),
);
const payloadKinds = {
  contents: 'StudioContent',
  pages: 'NativePage',
  conversations: 'Conversation',
  references: 'StudioReference',
  containment_nodes: 'ContainmentNode',
  containment_records: 'ContainmentRecord',
};
const resource = {
  title: 'NativeBlockResource',
  oneOf: Object.entries(payloadKinds).map(([kind, name]) =>
    strict({
      resource_type: { const: kind },
      resource_id: uuid,
      revision: integer(1),
      data: {
        ...schemas[native(name).$ref.split('/').at(-1)],
        required: ['id'],
      },
      omitted_fields: array(string()),
      complete: boolean,
    }),
  ),
};
const block = {
  title: 'BlockContent',
  ...strict(
    {
      block_id: uuid,
      status: enumeration(['found', 'not_found']),
      resources: array(resource),
      image_ids: array(uuid),
      next_cursor: nullable(cursor),
    },
    ['block_id', 'status'],
  ),
};
add(
  'get_blocks',
  'Read selected block content',
  'Read native JSON records for selected blocks, including linked ' +
    'conversation content within the response budget. Images ' +
    'remain references. ' +
    'Omitted fields are explicit; projections must never replace ' +
    'whole records.',
  strict({ ...read, ids, cursor }, ['story_id', 'ids']),
  result({ blocks: array(block, { maxItems: 50 }) }),
);
const updates = {
  title: 'NativeBlockUpdate',
  oneOf: Object.entries(payloadKinds).map(([kind, name]) => {
    const nativeSchema = schemas[native(name).$ref.split('/').at(-1)];
    const blocked = new Set(['id', 'story_id', 'revision']);
    const properties = Object.fromEntries(
      Object.entries(nativeSchema.properties).filter(
        ([name]) => !blocked.has(name) && allowedFields[kind].includes(name),
      ),
    );
    const optional = Object.keys(properties).filter(
      (name) => !(nativeSchema.required ?? []).includes(name),
    );
    return strict(
      {
        block_id: uuid,
        resource_type: { const: kind },
        resource_id: uuid,
        expected_revision: integer(1),
        set: strict(properties, [], { minProperties: 1 }),
        unset: array(enumeration(optional), { minItems: 1, uniqueItems: true }),
      },
      ['block_id', 'resource_type', 'resource_id', 'expected_revision'],
      {
        anyOf: [{ required: ['set'] }, { required: ['unset'] }],
      },
    );
  }),
};
const saved = strict({
  story_id: uuid,
  editing_revision: integer(1),
  request_id: string(),
  updated_ids: array(uuid),
  deleted_ids: array(uuid),
  affected_block_ids: array(uuid),
  warnings: array(issue),
});
add(
  'update_blocks',
  'Update selected blocks',
  'Apply 1–50 native JSON field patches atomically to editing only. Require ' +
    'story and resource revisions. Reject edition/version targets, protected ' +
    'identity fields, invalid native content, and dangling references.',
  strict({ ...write, updates: array(updates, { minItems: 1, maxItems: 50 }) }),
  saved,
  false,
);
add(
  'delete_blocks',
  'Soft-delete selected blocks',
  'Soft-delete 1–50 editing placements atomically. Preserve the journal and ' +
    'historical editions. Reject dangling incoming jumps; do not ' +
    'cascade-delete ' +
    'shared conversations or payloads.',
  strict({
    ...write,
    blocks: array(strict({ id: uuid, expected_revision: integer(1) }), {
      minItems: 1,
      maxItems: 50,
    }),
  }),
  saved,
  false,
);
const edition = {
  title: 'EditionSummary',
  ...strict({
    id: uuid,
    name: string(),
    created_at: string({
      format: 'date-time',
    }),
    source_editing_revision: nullable(integer(1)),
    state: enumeration(['live', 'unpublished', 'past']),
    publication_status: enumeration(['unpublished', 'published', 'withdrawn']),
  }),
};
add(
  'create_branch_edition',
  'Capture a named edition',
  'Capture the expected editing revision server-side into a new immutable, ' +
    'unpublished named edition. The branch is a snapshot, not a ' +
    'second editable ' +
    'workspace. Do not publish it or change live.',
  strict({ ...write, name: string({ minLength: 1, maxLength: 100 }) }),
  strict({ story_id: uuid, edition, request_id: string() }),
  false,
);
add(
  'list_editions',
  'List live and historical editions',
  'List immutable edition summaries, newest first. Identify live, ' +
  'unpublished ' +
    'and past editions. Report editing separately because it is mutable.',
  strict(
    { ...identity, cursor, limit: integer(1, { maximum: 100, default: 25 }) },
    ['story_id'],
  ),
  strict({
    story_id: uuid,
    live_edition_id: nullable(uuid),
    editing_revision: integer(1),
    editions: array(edition, { maxItems: 100 }),
    next_cursor: nullable(cursor),
  }),
);
add(
  'preview_flow',
  'Read a flow preview',
  'Render one flow as read-only Markdown or sanitized HTML. No player ' +
    'execution or write-back translation. Optional IDs label every block. ' +
    'Pagination pins the same edition/revision.',
  strict(
    {
      ...read,
      flow_id: uuid,
      format: { ...enumeration(['markdown', 'html']), default: 'markdown' },
      include_ids: { ...boolean, default: false },
      cursor,
      max_characters: integer(1000, { maximum: 20000, default: 10000 }),
    },
    ['story_id', 'flow_id'],
  ),
  result({
    flow_id: uuid,
    format: enumeration(['markdown', 'html']),
    content: string(),
    next_cursor: nullable(cursor),
    truncated: boolean,
    warnings: array(issue),
  }),
);
add(
  'create_blocks',
  'Create native blocks',
  'Optional extension. Create native content and placements in editing, ' +
    'using client references for IDs assigned within the atomic batch.',
  strict({
    ...write,
    blocks: array(
      strict(
        {
          client_ref: string({
            minLength: 1,
            maxLength: 80,
          }),
          parent_id: uuid,
          before_id: nullable(uuid),
          content: {
            ...schemas[native('StudioContent').$ref.split('/').at(-1)],
            required: schemas[
              native('StudioContent').$ref.split('/').at(-1)
            ].required.filter((k) => k !== 'id'),
            properties: Object.fromEntries(
              Object.entries(
                schemas[native('StudioContent').$ref.split('/').at(-1)]
                  .properties,
              ).filter(([k]) => k !== 'id'),
            ),
            additionalProperties: false,
          },
          conversation: {
            ...schemas[native('Conversation').$ref.split('/').at(-1)],
            required: ['statements', 'title'],
            properties: Object.fromEntries(
              Object.entries(
                schemas[native('Conversation').$ref.split('/').at(-1)]
                  .properties,
              ).filter(([k]) => k !== 'id'),
            ),
            additionalProperties: false,
          },
        },
        ['client_ref', 'parent_id', 'content'],
      ),
      { minItems: 1, maxItems: 50 },
    ),
  }),
  strict({
    story_id: uuid,
    editing_revision: integer(1),
    request_id: string(),
    created: array(
      strict({ client_ref: string(), block_id: uuid, content_id: uuid }),
    ),
  }),
  false,
  true,
);
add(
  'move_blocks',
  'Move or reorder blocks',
  'Optional extension. Move editing placements without copying payloads. ' +
    'Reject cycles, incompatible parents, stale order, and invalid positions.',
  strict({
    ...write,
    moves: array(
      strict({
        block_id: uuid,
        expected_revision: integer(1),
        parent_id: uuid,
        before_id: nullable(uuid),
      }),
      { minItems: 1, maxItems: 50 },
    ),
  }),
  saved,
  false,
  true,
);
const used = reachable(schemas, tools);
for (const tool of tools) {
  for (const field of ['inputSchema', 'outputSchema']) {
    const definitions = reachable(schemas, [tool[field]]);
    const standalone = structuredClone({ ...tool[field], $defs: definitions });
    function rewrite(value) {
      if (!value || typeof value !== 'object') return;
      if (value.$ref?.startsWith('#/components/schemas/'))
        value.$ref = '#/$defs/' + value.$ref.split('/').at(-1);
      Object.values(value).forEach(rewrite);
    }
    rewrite(standalone);
    tool[field] = standalone;
  }
}
const resultObject = {
  contract_version: '0.1.0',
  status: 'implemented-v3-not-deployed',
  description:
    'Eight core authoring tools implemented for universal containment v3. ' +
    'Native JSON mutations only; production deployment pending.',
  tools,
  components: { schemas: used },
  errors: [
    'invalid_request',
    'unauthenticated',
    'forbidden',
    'story_not_found',
    'edition_not_found',
    'live_edition_missing',
    'content_not_found',
    'revision_conflict',
    'request_id_conflict',
    'edition_immutable',
    'invalid_native_content',
    'invalid_reference',
    'duplicate_name',
    'structure_too_large',
    'response_too_large',
    'rate_limited',
    'temporarily_unavailable',
    'unsupported_schema',
  ],
};
writeFileSync(
  'docs/public/specifications/mcp-tools.json',
  JSON.stringify(resultObject, null, 2) + '\n',
);
console.log(
  'Built eight implemented core tools and two optional proposals',
);
