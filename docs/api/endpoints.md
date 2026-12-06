# External HTTP endpoint reference

<!-- compatibility-profile -->

> Compatibility reference: these retained controller contracts are not the dedicated native `/v5/` API. Use [native v5](/api/native-v5), [resource catalog](/api/native-resources) and [MCP](/api/mcp) for current authoring. A document schema version does not change an endpoint family.

<!-- /compatibility-profile -->

This reference covers story authoring, editions, media, draft playback, and
published reading. Internal account administration, billing, system bridges,
and Socket.IO contracts are excluded. External clients need HTTP only.

The `compatible` profile records the older source baseline used by the
hosted protocol 2 model. `main` records the schema 5 source. They are
**not interchangeable schemas**; see [versioning](./versioning).

| Resource | Main operations | Compatible operations |
| --- | ---: | ---: |
| [Assist](./reference/server-assist-controller) | 2 | 2 |
| [Character Ai](./reference/server-character-ai-controller) | 1 | 1 |
| [Characters](./reference/server-characters-controller) | 6 | 6 |
| [Comments](./reference/server-comments-controller) | 4 | 4 |
| [Conditions](./reference/server-conditions-controller) | 4 | 4 |
| [Content Index](./reference/server-content-index-controller) | 6 | 6 |
| [Conversation Ai](./reference/server-conversation-ai-controller) | 1 | 1 |
| [Conversations](./reference/server-conversations-controller) | 11 | 11 |
| [Creation Portrait](./reference/server-creation-portrait-controller) | 1 | 1 |
| [Edition Outline](./reference/server-edition-outline-controller) | 2 | 2 |
| [Editions](./reference/server-editions-controller) | 12 | 12 |
| [Image Input](./reference/server-image-input-controller) | 2 | 2 |
| [Image Records](./reference/server-image-records-controller) | 11 | 11 |
| [Playthrough](./reference/server-playthrough-controller) | 4 | 4 |
| [Relationships](./reference/server-relationships-controller) | 7 | 7 |
| [Review Messages](./reference/server-review-messages-controller) | 5 | 5 |
| [Session](./reference/server-session-controller) | 2 | 2 |
| [Staging Assist](./reference/server-staging-assist-controller) | 1 | 1 |
| [State Types](./reference/server-state-types-controller) | 2 | 2 |
| [Stories](./reference/server-stories-controller) | 7 | 7 |
| [Story Export](./reference/server-story-export-controller) | 1 | 1 |
| [Story States](./reference/server-story-states-controller) | 10 | 10 |
| [Trash](./reference/server-trash-controller) | 3 | 3 |
| [Access (story service)](./reference/story-server-access-controller) | 2 | 0 |
| [Author Tokens (story service)](./reference/story-server-author-tokens-controller) | 3 | 0 |
| [Collection (story service)](./reference/story-server-collection-controller) | 1 | 1 |
| [Delivery (story service)](./reference/story-server-delivery-controller) | 1 | 0 |
| [Player (story service)](./reference/story-server-player-controller) | 4 | 4 |
| [Publication (story service)](./reference/story-server-publication-controller) | 1 | 1 |
| [Reader (story service)](./reference/story-server-reader-controller) | 6 | 6 |
| [Stories (story service)](./reference/story-server-stories-controller) | 9 | 6 |
| [Story Image (story service)](./reference/story-server-story-image-controller) | 0 | 1 |

## Machine-readable specifications

- [Current source OpenAPI 3.1](/specifications/http-main.openapi.json)
- [Compatible source OpenAPI 3.1](/specifications/http-compatible.openapi.json)
- [Access, media, and token extensions](/specifications/http-extensions.openapi.json)
- [MCP v5 tool schemas](/specifications/mcp-tools.json)

JSON Schema `$ref` values resolve within each OpenAPI file. Runtime validators
take precedence over permissive TypeScript shapes; cross-field and permission
checks are documented with each operation. A flexible JSON field is not
permission to submit arbitrary database records or another protocol version.
