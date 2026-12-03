import {
  object,
  string,
  integer,
  uuid,
  boolean,
  nullable,
  array,
} from './contracts.mjs';

export function responseFor(operation, data) {
  const models = data.models;
  const named = (name) => models[name];
  const id = operation.id;
  if (id === 'server_SessionController_command') return named('SessionView');
  if (id === 'server_CharactersController_list')
    return array(named('CharacterRecord'));
  if (id === 'server_ConversationsController_list')
    return array(
      object({
        id: uuid,
        story_id: uuid,
        name: string(),
      }),
    );
  if (id === 'server_ImageRecordsController_catalog')
    return array(named('ImageInputRecord'));
  if (
    operation.controller === 'EditionsController' &&
    ['list', 'submit', 'approve', 'review', 'publish', 'unpublish'].some(
      (action) => id.endsWith('_' + action),
    )
  )
    return id.endsWith('_list')
      ? array(named('StoryEditionSummary'))
      : named('StoryEditionSummary');
  if (
    operation.controller === 'ReviewMessagesController' &&
    ['send', 'block', 'remove_action'].some((action) =>
      id.endsWith('_' + action),
    )
  )
    return named('StoryReviewMessage');
  if (
    operation.controller === 'PlaythroughController' &&
    ['open', 'reset'].some((action) => id.endsWith('_' + action))
  )
    return object({
      id: uuid,
      user_id: uuid,
      story_id: uuid,
      edition_id: nullable(uuid),
      isPreview: boolean,
      playthrough_number: integer(1),
      checkpoint_id: uuid,
      progress: {},
      created_at: string({ format: 'date-time' }),
      updated_at: string({ format: 'date-time' }),
    });
  if (id === 'server_StoryStatesController_options')
    return array(
      object({
        key: string(),
        name: string(),
        states: array(
          object({ id: uuid, name: string(), active: boolean, value_id: uuid }),
        ),
      }),
    );
  if (id === 'server_CommentsController_list')
    return array(
      object({
        id: uuid,
        story_id: uuid,
        creator_id: uuid,
        body: string(),
        created_at: string({ format: 'date-time' }),
        author_id: nullable(uuid),
        edition_id: nullable(uuid),
        maturity_level: integer(1),
        maturity_snapshot: {},
        moderation_state: string(),
        moderation_result: {},
        language_problematic: boolean,
        language_aggregate_exempt: boolean,
        scope: string(),
        title: string(),
        tone: string(),
        target: string(),
        page_id: nullable(uuid),
        page_title: nullable(string()),
        snapshot: nullable(string()),
        resolved_at: nullable(
          string({
            format: 'date-time',
          }),
        ),
        resolver_id: nullable(uuid),
        reviewed_at: nullable(string({ format: 'date-time' })),
        reviewer_id: nullable(uuid),
      }),
    );
  return operation.response;
}
