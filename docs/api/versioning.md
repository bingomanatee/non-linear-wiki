# Native schemas, editions, and availability

## Version 5 and existing installations

The new API, native document and containment format all use **version 5**.
Its MCP contract is `5.0.0`, its native profile is `studio-containment-v5`, and
both `schema_version` and `containment_version` are `5`. The native v5 model is
separate from the existing compatibility installation.

The retained production v4 compatibility story service
still uses document protocol 2 and the historical boards/flows/blocks model.
Migration markers and document versions are different identities.
Activating the v5 authoring MCP does not rewrite v4 reader progress.

The v5 importer accepts canonical schema 3 documents by preserving their IDs,
records, order, content and references, changing only the document and
containment version markers. Legacy schema 1/2 imports retain their explicit
structural conversion. Mixed version markers or canonical/legacy hierarchy
fields are rejected. Schema 4 is not silently treated as schema 3 or 5.

## Native v5 and compatibility profiles

The dedicated native v5 API uses `/v5/` routes, singular native table names,
a closed registry and bounded record transactions. Its [HTTP
contract](./native-v5),
[complete catalog](./native-resources) and [MCP contract](./mcp) are the
current authoring front door. The source snapshot records its exact owning
commit and whether changes were still uncommitted when extracted. Endpoint
activation and external client authorization are separately verified.

The retained `http-main` and `http-compatible` OpenAPI files describe older
server/story-server controller adapters. `http-main` has document schema 5
markers; that does not turn `/studio-api/` into the native `/v5/` API.
`http-compatible` describes the historical document protocol 2 baseline. Their
source commits remain in those files. They contain 132 and 124 retained
external operations respectively, excluding internal system and socket APIs.

Do not mix native row keys (`content`, `panel`, `containment_record`) with the
adapter's plural whole-document collections (`contents`, `pages`). Use the
[compatibility endpoint reference](./endpoints) only for an existing client
that intentionally targets that adapter.

The current source implements 19 MCP tools, including the new `test_player`.
The verified public endpoint is the preceding 18-tool authoring release;
`test_player` production rollout remains pending. Its downloadable contract
also retains two explicitly labelled optional proposals, `create_blocks` and
`move_blocks`; native resource CRUD already supplies working creation and
movement. Only tool discovery on the connected server establishes which
tools that deployment actually registers.

## Native JSON is the write contract

The downloadable specifications contain native content, conversation,
containment, fact, people, place, condition, state, image, and edition schemas
reachable from the documented operations. `$ref` values resolve within each
file. Request and response shapes are not a license to submit another
profile's records.

Static TypeScript shapes describe fields and types. Where the application uses
runtime validators, their JSON Schemas and source validation conditions are
included beside the operation. Runtime restrictions, ownership checks, and
cross-record validation still apply. Optional, nullable, and omitted fields
have different meanings. Fields typed as flexible JSON are explicitly shown
as such rather than given an invented fixed structure.

Preserve unknown native fields when working with a complete legacy document.
Never build a full replacement from a partial query or a response with omitted
media. Serialized rich-text JSON is native content, not plain prose. Do not
translate HTML/Markdown previews back into a native document.

## Editing, live, and editions

Editing is the mutable authoring state. An edition captures content for review
and publication. A published reader resolves an eligible published edition,
not the author's changing draft. Later edits do not change that captured
edition's content. Edition lifecycle/privacy metadata can still change through
its explicit authorized operations; immutable content does not mean immutable
publication status.

Existing HTTP operations use explicit story/edition identifiers and their
native lifecycle fields. They do not all accept a `version=live|editing`
parameter. The normalized `version` selector, named branch capture, and
`live`/`past`/`unpublished` classification belong to the implemented MCP v5, not
parameters to add to arbitrary existing HTTP calls.

Do not infer a live edition by sorting a list in a client. Use the public
reading resolver. Do not feed an edition UUID into an authoring write route as
a shortcut around immutability.

## Release compatibility

Before enabling an external client, check the applicable contract, permissions,
and read-only operations against the target deployment. Validate response
shape and schema version before writing. A server/client mismatch is a reason
to stop, not to strip unfamiliar fields, downgrade JSON, or use a database
writer. Keep the last confirmed revision and pending edits until the outcome
is known.
