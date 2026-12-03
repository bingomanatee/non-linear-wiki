export const string = (extra = {}) => ({ type: 'string', ...extra });
export const integer = (minimum = 0, extra = {}) => ({
  type: 'integer',
  minimum,
  ...extra,
});
export const array = (items, extra = {}) => ({
  type: 'array',
  items,
  ...extra,
});
export const object = (
  properties,
  required = Object.keys(properties),
  extra = {},
) => ({
  type: 'object',
  properties,
  required,
  additionalProperties: true,
  ...extra,
});
export const uuid = string({ format: 'uuid' });
export const boolean = { type: 'boolean' };
export const nullable = (schema) => ({ anyOf: [schema, { type: 'null' }] });
export const enumeration = (values) =>
  values.length ? { type: 'string', enum: values } : { not: {} };

export function contracts(data) {
  const named = (name) => {
    const entry = Object.entries(data.schemas).find(
      ([, s]) => s.title === name,
    );
    if (!entry) throw new Error('Missing source type ' + name);
    return { $ref: '#/components/schemas/' + entry[0] };
  };
  const validation = (name) => {
    const validator = Object.values(data.validators).find(
      (v) => v.name === name,
    );
    if (!validator) throw new Error('Missing runtime validator ' + name);
    const result = structuredClone(
      validator.runtime_schema ?? validator.schema,
    );
    delete result.$schema;
    return result;
  };
  const command = object(
    {
      action_id: string({ minLength: 1, maxLength: 512 }),
      expected_revision: integer(1),
      request_id: string({
        minLength: 1,
        maxLength: 128,
      }),
      input: object(
        { avatar_id: string({ minLength: 1, maxLength: 128 }) },
        ['avatar_id'],
        { additionalProperties: false },
      ),
    },
    ['action_id', 'expected_revision', 'request_id'],
    {
      additionalProperties: false,
    },
  );
  const search = object(
    {
      query: string({ maxLength: 300 }),
      mode: enumeration(['choices', 'conversations', 'graph', 'text']),
      items: array(
        object({ id: string({ maxLength: 300 }), value: {} }, ['id']),
        { maxItems: 2000 },
      ),
    },
    ['query', 'items'],
  );
  const blog = object(
    {
      title: string({ maxLength: 200 }),
      summary: string({ maxLength: 500 }),
      editor_state: string(),
      slug: string({ maxLength: 100, pattern: '^[a-z0-9]+(?:-[a-z0-9]+)*$' }),
      maturity_level: integer(1, { maximum: 5 }),
      expected_version_id: uuid,
      expected_version_key: string(),
    },
    ['title', 'summary', 'editor_state', 'slug'],
  );
  const access = object({
    revision: integer(0, { maximum: 2147483646 }),
    change: {
      oneOf: [
        object({
          operation: { const: 'mode' },
          mode: enumeration(['unrestricted', 'targeted']),
        }),
        object(
          {
            operation: { const: 'create' },
            label: string({ minLength: 1, maxLength: 100 }),
            origin: string({ maxLength: 2048 }),
          },
          ['operation', 'label'],
        ),
        object({ operation: { const: 'revoke' }, grant_id: string() }),
      ],
    },
  });
  const fixed = {
    server_SearchController_match: search,
    server_ContentIndexController_match: search,
    server_ContactController_create: object(
      {
        author_type: enumeration(['prospective', 'current']),
        email: string({ format: 'email', maxLength: 254 }),
        message: string({ minLength: 10, maxLength: 5000 }),
        name: string({ minLength: 1, maxLength: 120 }),
        topic: enumeration(['question', 'feedback', 'problem', 'other']),
        post_to_discourse: boolean,
        website: { const: '' },
      },
      ['author_type', 'email', 'message', 'name', 'topic'],
    ),
    server_BlogController_stage_new: blog,
    server_BlogController_create: blog,
    server_BlogController_update: blog,
    server_EngagementController_like: object({ liked: boolean }),
    server_AssistController_apply: object({ draft_id: uuid }),
    server_RelationshipsController_behavior: nullable({ type: 'number' }),
    server_RelationshipsController_notes: string(),
    server_CharactersController_convert: boolean,
    server_CommentsController_set_policy: object(
      {
        comment_maturity_level: nullable(integer(1, { maximum: 4 })),
      },
      undefined,
      { additionalProperties: false },
    ),
    server_CommentPreferencesController_set_preferences: object(
      {
        birth_date: nullable(
          string({
            format: 'date',
            description:
              'Real date from 1900 through today; protected for minors.',
          }),
        ),
        block_all: boolean,
        reads_adult: { const: false },
        allow_adult_language: { const: false },
      },
      [],
      { additionalProperties: false, minProperties: 1 },
    ),
    server_CommentPreferencesController_set_user: object({ muted: boolean }),
    server_AdminMaturityController_change: object(
      {
        maturity_level: integer(1, { maximum: 5 }),
        notes: string({ minLength: 1, maxLength: 10000 }),
        approve: boolean,
        flagged_pornography: boolean,
        reviewed_updated_at: string(),
      },
      ['maturity_level', 'notes'],
      { additionalProperties: false },
    ),
    server_TypographyController_update: named('StoryTypography'),
    'story-server_AuthorTokensController_create': object({
      hours: { type: 'integer', enum: [1, 8, 24] },
      label: string({ pattern: '\\S', description:
        'Trimmed label must contain 1–100 characters.' }),
    }),
    'story-server_StoriesController_create': object(
      {
        actor_id: uuid,
        story_id: uuid,
        title: string({ minLength: 1 }),
        description: string({ default: '' }),
        outline: string({ default: '' }),
        maturity_level: integer(1, { maximum: 4, default: 1 }),
        create_only: boolean,
        metadata_only: boolean,
      },
      ['title'],
    ),
    'story-server_StoriesController_edit': object(
      {
        base_revision: integer(1),
        actor_id: uuid,
        idempotency_key: string({ minLength: 1, maxLength: 128 }),
        changes: array(
          object(
            {
              resource_id: uuid,
              resource_type: enumeration([
                'story',
                'containment_nodes',
                'containment_records',
                'contents',
                'pages',
                'references',
                'facts',
                'people',
                'places',
                'conversations',
                'state_items',
                'state_rules',
                'state_options',
                'actions',
                'image_catalog',
                'item_types',
                'item_instances',
                'shops',
                'carrying_capacities',
                'role_selling',
              ]),
              operation: enumeration(['put', 'delete']),
              expected_revision: integer(0),
              set: object({}, [], { additionalProperties: true }),
              unset: array(string()),
            },
            ['resource_id', 'resource_type', 'operation', 'expected_revision'],
          ),
          { maxItems: 10000 },
        ),
      },
      ['base_revision', 'idempotency_key', 'changes'],
    ),
    'story-server_StoriesController_save': object(
      {
        actor_id: uuid,
        base_revision: integer(1),
        document: named('StoryDocument'),
        idempotency_key: string({ minLength: 1, maxLength: 128 }),
      },
      ['base_revision', 'document'],
    ),
    'story-server_PlayerController_advance': object(
      {
        choice: string({ minLength: 1, maxLength: 256 }),
      },
      undefined,
      { additionalProperties: false },
    ),
    'story-server_PlayerController_command': command,
    'story-server_AccessController_edit': access,
  };
  const mappings = {
    server_TimelinePlannerController_write: 'timeline_plan_schema',
    server_MaturityController_change: 'maturity_change_schema',
    server_SessionController_command: 'session_command_schema',
    server_StateTypesController_save: 'state_type_schema',
    server_ConversationAiController_generate: 'conversation_assist_schema',
    server_CharacterAiController_generate: 'character_generate_schema',
    server_StagingAssistController_generate: 'staging_request_schema',
    server_AssistController_generate: 'assist_request_schema',
    server_ConditionsController_save: 'condition_schema',
    server_RelationshipsController_save_configuration:
      'relationship_configuration_schema',
    server_RelationshipsController_reputation: 'reputation_schema',
    server_RelationshipsController_save: 'relationship_schema',
    server_CharactersController_create: 'character_data_schema',
    server_CharactersController_save: 'character_data_schema',
    server_ConversationsController_create: 'conversation_data_schema',
    server_ConversationsController_save: 'conversation_data_schema',
    server_ReviewMessagesController_send: 'review_message_schema',
    server_ReviewMessagesController_block: 'edition_block_schema',
    server_EditionsController_privacy: 'edition_privacy_schema',
    server_EditionsController_save_access: 'story_access_schema',
    server_EditionsController_invite:
      'story_invites_schema.or(story_invite_schema)',
    server_PlaythroughController_open: 'playthrough_open_schema',
    server_PlaythroughController_save: 'playthrough_save_schema',
    server_CommentsController_send: 'story_comment_schema',
    server_CreationPortraitController_generate: 'creation_portrait_schema',
    server_StoryStatesController_save: 'story_state_schema',
    server_StoryStatesController_analyze: 'story_state_schema',
    server_ImageInputController_generate: 'creation_portrait_schema',
    server_ImageRecordsController_create: 'image_record_write_schema',
    server_ImageRecordsController_write: 'image_record_write_schema',
    server_ImageRecordsController_lease: 'image_context_schema',
    server_ImageRecordsController_generate: 'image_record_generate_schema',
  };
  for (const [id, name] of Object.entries(mappings)) {
    if (data.operations.some((o) => o.id === id)) fixed[id] = validation(name);
  }
  fixed.server_StoryStatesController_analyze = {
    allOf: [
      validation('story_state_schema'),
      { type: 'object', required: ['meta'] },
    ],
  };
  fixed.server_EditionsController_invite = {
    oneOf: [
      validation('story_invites_schema'),
      validation('story_invite_schema'),
    ],
  };
  return { fixed, named, validation, command, runtimeNames: mappings };
}
