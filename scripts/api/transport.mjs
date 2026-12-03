import { responseFor } from './responses.mjs';
import {
  object,
  string,
  integer,
  uuid,
  array,
  enumeration,
  boolean,
} from './contracts.mjs';

export function transport(operation, data, profile) {
  const query = [];
  const headers = [];
  let response = responseFor(operation, data);
  let binary = false;
  if (operation.app !== 'story-server') {
    const raw = [
      'server_StoryExportController_download',
      'server_StoriesController_image',
      'server_StoriesController_author_image',
      'server_ImageRecordsController_file',
      'server_ImageRecordsController_source',
      'server_ImageRecordsController_public_file',
    ].includes(operation.id);
    return {
      query,
      headers,
      response: raw ? { type: 'string', format: 'binary' } : response,
      binary: raw,
      contentType: raw
        ? operation.path.endsWith('.zip')
          ? 'application/zip'
          : 'image/webp'
        : operation.sse
          ? 'text/event-stream'
          : 'application/json',
    };
  }
  const playback =
    operation.controller === 'PlayerController' ||
    (operation.controller === 'ReaderController' &&
      /\/user\//.test(operation.path));
  if (playback) {
    query.push(
      {
        name: 'count',
        schema: integer(1, {
          default: 5,
          description: 'Clamped to 5 for content, 12 for history.',
        }),
      },
      { name: 'from', schema: integer(0, { default: 0 }) },
      { name: 'prefetch', schema: enumeration(['1']) },
    );
    headers.push({
      name: 'If-Match',
      schema: string(),
      description: 'Current playback ETag for protected advance operations.',
    });
    const history = operation.path.endsWith('/history');
    response = data.models[history ? 'HistoryWindow' : 'ContentWindow'];
    if (!response) throw Error('Missing playback response model');
    if (operation.controller === 'ReaderController')
      query.push({
        name: 'delivery',
        schema: enumeration(['s3']),
        description:
          'May return content_url references mixed with inline units.',
      });
  }
  if (operation.path.endsWith('/query'))
    query.push(
      {
        name: 'route',
        required: true,
        schema: enumeration([
          'flow',
          'facts',
          'state',
          'people',
          'places',
          'conversations',
          'inventory',
          'actions',
          'page',
          'place',
          'catalog',
          'images',
        ]),
      },
      { name: 'node_id', schema: uuid },
      { name: 'record_id', schema: uuid },
    );
  if (/\/images\//.test(operation.path)) {
    binary = true;
    response = { type: 'string', format: 'binary' };
    query.push(
      {
        name: 'slot',
        schema: enumeration(['display', 'source']),
        description: 'Defaults to display.',
      },
      { name: 'path', schema: string({ pattern: '^\\d+(?:\\.\\d+){0,63}$' }) },
      {
        name: 'v',
        schema: string({ pattern: '^\\d+$' }),
        description: 'Cache-version marker; not an edition selector.',
      },
    );
    if (profile === 'main' && operation.controller === 'StoriesController')
      headers.push({
        name: 'If-None-Match',
        schema: string(),
        description: 'Authenticated editor image ETag.',
      });
  }
  if (operation.controller === 'AccessController') {
    const policy = object({
      revision: integer(0),
      mode: enumeration(['unrestricted', 'targeted']),
      grants: array(
        object({
          id: string({ pattern: '^[a-f0-9]{32}$' }),
          label: string({ maxLength: 100 }),
          origin: string(),
        }),
      ),
    });
    response =
      operation.method === 'PUT'
        ? {
            ...policy,
            properties: {
              ...policy.properties,
              token: string({
                description:
                  'Only present when a new grant is created; shown once.',
              }),
            },
          }
        : policy;
  }
  return { query, headers, response, binary };
}
