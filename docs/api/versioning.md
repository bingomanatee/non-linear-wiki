# Native schemas, editions, and availability

## Version 5 and existing installations

The new API, native document and containment format all use **version 5**.
Its MCP contract is `5.0.0`, its native profile is `studio-containment-v5`, and
both `schema_version` and `containment_version` are `5`. The isolated content
database is `nonlinear_v5_story`, cloned from the existing local v3 data.

Existing production v4 continues to use `nonlinear_v4_story`. Its story service
still uses document protocol 2 and the historical boards/flows/blocks model.
The production database's migration marker is `story-studio-ux-28`; that
migration number is not a document version. Neither production v4 nor the
original local v3 database is rewritten by creating the v5 clone.

The v5 importer accepts canonical schema 3 documents by preserving their IDs,
records, order, content and references, changing only the document and
containment version markers. Legacy schema 1/2 imports retain their explicit
structural conversion. Mixed version markers or canonical/legacy hierarchy
fields are rejected. Schema 4 is not silently treated as schema 3 or 5.

## Source profiles

| Profile | Source | Purpose |
| --- | --- | --- |
| `compatible` | `b0a23791ec265d1b8b6e9d72a355c27ad51ae656` | Historical document protocol 2 baseline, including its private image controller |
| `main` | `codex/api-v5-alignment` source snapshot | Version 5 native documents, resource queries/patches, author tokens and the bounded MCP |

The source snapshot records its commit and whether schema alignment was still
uncommitted when extracted. The final release must identify the committed
source. A source checkout is not proof that its endpoints are deployed.
The compatible snapshot describes the old document model; production also has
separately deployed access and media extensions.

The [endpoint reference](./endpoints) lists each profile independently. OpenAPI
files identify source locations in `x-source`. Version 5 source includes 132
external HTTP operations; the compatible baseline includes 124. These counts
expand public-reader catch-all routes into their four supported HTTP operations
and exclude internal system APIs and sockets. The eight MCP tools use a
separate contract rather than being counted as ordinary HTTP authoring routes.

See [media](./media), [player policy](./player-access), and
[author tokens](./author-tokens) for extension and deployment status.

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
