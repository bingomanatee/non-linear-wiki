import { readFileSync, writeFileSync } from 'node:fs';
import { object, string, integer, uuid, array } from './api/contracts.mjs';

const main = JSON.parse(
  readFileSync('docs/public/specifications/http-main.openapi.json', 'utf8'),
);
const summary = object({
  id: uuid,
  label: string({ minLength: 1, maxLength: 100 }),
  created_at: string({ format: 'date-time' }),
  expires_at: string({ format: 'date-time' }),
});
const list = object({ tokens: array(summary) });
const response = (schema) => ({
  description: 'Successful response',
  content: { 'application/json': { schema } },
});
const error = {
  description: 'See native error and author-token contracts',
  content: { 'application/json': { schema: object({ code: string() }) } },
};
const path = '/studio-api/stories/{story_id}/author-tokens';
const parameter = (name) => ({
  name,
  in: 'path',
  required: true,
  schema: uuid,
});
const owner = {
  security: [{ applicationSession: [] }],
  'x-availability': 'implemented-feature-source-deployment-unverified',
  'x-source-commit': 'a769de45',
  description:
    'Actual signed-in owner with editing permission only. Reject ' +
    'Authorization headers; bearer credentials cannot manage tokens.',
};
const paths = {
  [path]: {
    get: {
      ...owner,
      operationId: 'listAuthorTokens',
      parameters: [parameter('story_id')],
      responses: { 200: response(list), default: error },
    },
    post: {
      ...owner,
      operationId: 'createAuthorToken',
      parameters: [parameter('story_id')],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: object({
              label: string({ minLength: 1, maxLength: 100 }),
              hours: { type: 'integer', enum: [1, 8, 24] },
            }),
          },
        },
      },
      responses: {
        201: response({
          ...summary,
          properties: {
            ...summary.properties,
            token: string({
              pattern: '^nla_[A-Za-z0-9_-]{43}$',
              description: 'One-time opaque secret; never returned by listing.',
            }),
          },
          required: [...summary.required, 'token'],
        }),
        default: error,
      },
    },
  },
  [path + '/{token_id}']: {
    delete: {
      ...owner,
      operationId: 'revokeAuthorToken',
      parameters: [parameter('story_id'), parameter('token_id')],
      responses: { 200: response(list), default: error },
    },
  },
  '/studio-api/public/stories/{story_id}/audio/{edition_id}/{source_id}/{part}':
    {
      get: {
        operationId: 'readPublishedNarration',
        description:
          'Read one current-publication clip. Part must be 1–32. ' +
          'Publication is rechecked after loading. See the targeted-story ' +
          'credential forwarding limitation in the media guide.',
        'x-availability': 'deployed-extension-source-reviewed',
        parameters: ['story_id', 'edition_id', 'source_id']
          .map(parameter)
          .concat([
            {
              name: 'part',
              in: 'path',
              required: true,
              schema: integer(1, { maximum: 32 }),
            },
          ]),
        security: [{}, { playerCredential: [] }],
        responses: {
          200: {
            description: 'Raw narration clip, at most 8 MiB',
            headers: { 'Cache-Control': { schema: { const: 'no-store' } } },
            content: {
              'audio/mpeg': { schema: { type: 'string', format: 'binary' } },
            },
          },
          default: error,
        },
      },
    },
};
for (const key of [
  '/studio-api/stories/{story_id}/access',
  '/studio-api/public/stories/{story_id}/delivery',
]) {
  paths[key] = structuredClone(main.paths[key]);
  for (const operation of Object.values(paths[key]))
    operation['x-availability'] = 'deployed-access-extension-source-reviewed';
}
writeFileSync(
  'docs/public/specifications/http-extensions.openapi.json',
  JSON.stringify(
    {
      openapi: '3.1.0',
      info: {
        title: 'Non Linear access, media, and author-token extensions',
        version: '2026-12-02',
        description:
          'Each operation declares its source ' +
          'and deployment status. Author tokens are not confirmed deployed.',
      },
      servers: main.servers,
      paths,
      components: main.components,
    },
    null,
    2,
  ) + '\n',
);
console.log('Built seven extension operations with explicit source status');
