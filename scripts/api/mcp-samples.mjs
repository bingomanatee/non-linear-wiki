import { id, richText } from './samples.mjs';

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
  schema_profile: 'studio-containment-v3',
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
    output: receipt,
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
