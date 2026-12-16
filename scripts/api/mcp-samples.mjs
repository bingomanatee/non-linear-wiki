import { id, richText } from './samples.mjs';
import nativeRegistry
  from '../../verification/api-sources/native-v5-resources.json'
  with { type: 'json' };

const story_id = id(1);
const base = { story_id, base_revision: 42, request_id: 'edit-arrival-001' };
const resolved = {
  requested: 'editing',
  edition_id: null,
  editing_revision: 42,
};
const common = {
  story_id,
  resolved_version: resolved,
  schema_profile: 'studio-containment-v5',
};
const edition = {
  id: id(10),
  name: 'Before the arrival revision',
  created_at: '2026-12-02T20:00:00.000Z',
  source_editing_revision: 42,
  state: 'unpublished',
  publication_status: 'unpublished',
};
const receipt = {
  story_id,
  editing_revision: 43,
  request_id: base.request_id,
  updated_ids: [id(20)],
  deleted_ids: [],
  affected_block_ids: [id(20)],
  warnings: [],
};
export const cases = {
  get_story_structure: {
    use_case: 'Inspect the live story map without downloading prose or images.',
    input: { story_id },
    output: {
      ...common,
      resolved_version: {
        requested: 'live',
        edition_id: id(10),
        editing_revision: null,
      },
      editing_revision: 42,
      node_count: 2,
      additional_roots: [],
      root: {
        id: id(2),
        kind: 'root',
        name: 'main',
        title: 'Main',
        parent_id: null,
        placement_id: null,
        position: 0,
        content_id: null,
        jumps: [],
        children: [
          {
            id: id(3),
            kind: 'sequence',
            name: 'arrival',
            title: 'Arrival',
            parent_id: id(2),
            placement_id: id(20),
            position: 0,
            content_id: null,
            jumps: [],
            children: [],
          },
        ],
      },
    },
  },
  get_images: {
    use_case: 'Inspect one display image from the live edition.',
    input: { story_id, ids: id(30), rendition: 'display' },
    output: {
      ...common,
      resolved_version: {
        requested: 'live',
        edition_id: id(10),
        editing_revision: null,
      },
      images: [
        {
          id: id(30),
          status: 'found',
          content_type: 'image/webp',
          width: 960,
          height: 640,
          byte_size: 84210,
          url: 'https://media.example.invalid/display.webp',
          expires_at: '2026-12-02T20:05:00.000Z',
          sha256: 'a'.repeat(64),
        },
      ],
    },
  },
  get_blocks: {
    use_case: 'Read a conversation block from current edits.',
    input: { story_id, version: 'editing', ids: [id(20)] },
    output: {
      ...common,
      blocks: [
        {
          block_id: id(20),
          status: 'found',
          resources: [
            {
              resource_type: 'conversations',
              resource_id: id(21),
              revision: 7,
              data: {
                id: id(21),
                title: 'Arrival',
                statements: [
                  {
                    id: id(22),
                    person_id: id(23),
                    text: richText,
                  },
                ],
              },
              omitted_fields: [],
              complete: true,
            },
          ],
          image_ids: [],
          next_cursor: null,
        },
      ],
    },
  },
  update_blocks: {
    use_case: 'Rename the conversation without replacing it.',
    input: {
      ...base,
      updates: [
        {
          block_id: id(20),
          resource_type: 'conversations',
          resource_id: id(21),
          expected_revision: 7,
          set: { title: 'Arrival at the valley' },
        },
      ],
    },
    output: { ...receipt, updated_ids: [id(21)] },
  },
  delete_blocks: {
    use_case: 'Soft-delete an unreferenced draft block.',
    input: { ...base, blocks: [{ id: id(20), expected_revision: 7 }] },
    output: { ...receipt, updated_ids: [], deleted_ids: [id(20)] },
  },
  create_branch_edition: {
    use_case: 'Capture a named checkpoint server-side.',
    input: { ...base, name: edition.name },
    output: { story_id, request_id: base.request_id, edition },
  },
  list_editions: {
    use_case: 'Find the live edition and an unpublished checkpoint.',
    input: { story_id, limit: 25 },
    output: {
      story_id,
      live_edition_id: id(11),
      editing_revision: 42,
      next_cursor: null,
      editions: [
        edition,
        {
          ...edition,
          id: id(11),
          name: 'First publication',
          state: 'live',
          publication_status: 'published',
          source_editing_revision: 35,
        },
      ],
    },
  },
  preview_flow: {
    use_case: 'Review one editing flow with block identifiers.',
    input: {
      story_id,
      version: 'editing',
      flow_id: id(3),
      format: 'markdown',
      include_ids: true,
    },
    output: {
      ...common,
      flow_id: id(3),
      format: 'markdown',
      content: '```text\nid: ' + id(20) + '\n```\n\nWelcome to the valley.',
      next_cursor: null,
      truncated: false,
      warnings: [],
    },
  },
  create_blocks: {
    use_case: 'Optional extension: add one native page block.',
    input: {
      ...base,
      blocks: [
        {
          client_ref: 'arrival-page',
          parent_id: id(3),
          before_id: null,
          content: {
            description: '',
            kind: 'panel',
            name: 'arrival',
            title: 'Arrival',
            options: [],
            page_document: richText,
          },
        },
      ],
    },
    output: {
      story_id,
      editing_revision: 43,
      request_id: base.request_id,
      created: [
        { client_ref: 'arrival-page', block_id: id(40), content_id: id(41) },
      ],
    },
  },
  move_blocks: {
    use_case: 'Optional extension: append a block to another flow.',
    input: {
      ...base,
      moves: [
        {
          block_id: id(20),
          expected_revision: 7,
          parent_id: id(4),
          before_id: null,
        },
      ],
    },
    output: receipt,
  },
};


const emptyCover = { image_id: null, source_image_id: null, revision: 1,
  url: null };
Object.assign(cases, {
  get_art: { use_case: 'List one collection without loading image bytes.',
    input: { story_id, version: 'editing', collection_id: id(70) },
    output: { ...common, editing_revision: 42, items: [], next_cursor: null } },
  get_art_subjects: { use_case: 'Find characters and their artwork collections.',
    input: { story_id, version: 'editing', subject_type: 'character' },
    output: { ...common, editing_revision: 42, subjects: [], next_cursor: null } },
  get_story_cover: { use_case: 'Read the independent cover revision.',
    input: { story_id }, output: { story_id, cover: emptyCover } },
  set_story_cover: { use_case: 'Clear the cover without deleting source artwork.',
    input: { story_id, request_id: 'clear-cover-001', expected_revision: 1,
      image_id: null }, output: { story_id, request_id: 'clear-cover-001',
      cover: { ...emptyCover, revision: 2 } } },
  update_art: { use_case: 'Rename existing catalog art while retaining its bytes.',
    input: { ...base, changes: [{ operation: 'update_image', image_id: id(30),
      expected_revision: 7, catalog: { name: 'Wireframe stegosaur' } }] },
    output: { ...receipt, updated_ids: [id(30)], affected_block_ids: [] } },
  mutate_resources: { use_case: 'Create a reusable audio playlist.',
    input: { ...base, changes: [{ operation: 'create',
      resource_type: 'audio_playlist', identity: { id: id(80) },
      expected_revision: 0, set: { name: 'Classroom narration' } }] },
    output: { story_id, revision: 43, request_id: base.request_id, changes: [{
      operation: 'create', resource_type: 'audio_playlist',
      identity: { id: id(80) }, revision: 1 }] } },
  describe_resources: { use_case: 'Discover code fields before editing source.',
    input: { story_id, resource: 'code' }, output: { resources: (() => {
      const spec = nativeRegistry.find(row => row.table_name === 'code');
      const identity_keys = spec.keys.filter(key => key !== 'story_id');
      const writable_fields = spec.columns.filter(column =>
        !column.generated && !['story_id', 'revision', ...identity_keys]
          .includes(column.name)).map(column => column.name);
      return [{ resource: 'code', identity_keys, writable_fields,
        required_on_create: spec.columns.filter(column =>
          !column.nullable && !column.has_default && !column.generated &&
          !column.generated_on_insert &&
          writable_fields.includes(column.name)).map(column => column.name),
        fields: spec.columns }];
    })() } },
  get_resources: { use_case: 'Read a decorator source by exact identity.',
    input: { story_id, resource: 'code', identities: [{ id: id(90) }] },
    output: { resource: 'code', records: [{ identity: { id: id(90) },
      revision: 1, complete: true, omitted_fields: [], data: { id: id(90), story_id, revision: 1, detached: false,
        resource_table: 'content', resource_id: id(20), language: 'gdscript',
        script: 'extends RefCounted\n', metadata: {} } }],
      story_revision: 42, next_after: null } },
  read_wiki: { use_case: 'Read how choices and remembered facts work together.',
    input: { story_id, topic: 'api/authoring-v5', max_characters: 2000 },
    output: { topic: 'api/authoring-v5',
      source: 'https://wiki.nonlinearstory.com/api/authoring-v5',
      text: '# Authoring choices and state branches\n', next_offset: null } },
});

Object.assign(cases, {
  get_authoring_context: {
    use_case: 'Discover the connected story from a fresh chat.',
    input: {},
    output: { story_id, story_title: 'The line', editing_revision: 42,
      root_node_id: id(2), wiki_topic: 'index' },
  },
});

Object.assign(cases, {
  test_player: {
    use_case: 'Start a simulated read of the current draft without publishing.',
    input: { story_id, action: 'start', count: 5 },
    output: { story_id, editing_revision: 42,
      session_token: 'opaque-simulation-session-token',
      expires_at: '2026-12-06T23:15:00.000Z',
      status: 'reading', has_more: true, choices: [],
      events: [{ type: 'page', step: 1, id: id(20), title: 'The line',
        text: 'A line is a fundamental idea with endless possibilities.' }],
    },
  },
});

// The private wiki shares file revisions with the human editor.
const memory = '# Continuity\n\nDecision: Use Mara as narrator.\n';
const memory_revision = 'a'.repeat(64);
const memory_file = { name: 'Memory.md', mime_type: 'text/markdown',
  bytes: Buffer.byteLength(memory), revision: memory_revision };
const wiki_usage = { story_bytes: memory_file.bytes,
  user_bytes: memory_file.bytes };
const wiki_limits = { file_bytes: 2000000, story_bytes: 40000000,
  user_bytes: 100000000 };
Object.assign(cases, {
  list_wiki: {
    use_case: 'Discover persistent memory before starting a story session.',
    input: { story_id, limit: 100 },
    output: { files: [memory_file], usage: wiki_usage, limits: wiki_limits,
      next_after: null },
  },
  read_wiki_file: {
    use_case: 'Read saved decisions and the revision needed for a safe update.',
    input: { story_id, name: memory_file.name },
    output: { name: memory_file.name, mime_type: memory_file.mime_type,
      revision: memory_revision, text: memory },
  },
  write_wiki_file: {
    use_case: 'Create verified continuity notes without a separate reminder.',
    input: { story_id, name: memory_file.name,
      mime_type: memory_file.mime_type, text: memory, expected_revision: null },
    output: { file: memory_file, usage: wiki_usage, limits: wiki_limits },
  },
  delete_wiki_file: {
    use_case: 'Remove a current note when authorized; retained history remains.',
    input: { story_id, name: memory_file.name,
      expected_revision: memory_revision },
    output: { deleted: true, usage: { story_bytes: 0, user_bytes: 0 },
      limits: wiki_limits },
  },
});
cases.get_authoring_context.output.wiki_available = true;
