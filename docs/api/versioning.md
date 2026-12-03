# Native schemas, editions, and availability

## Source profiles

| Profile | Exact source | Purpose |
| --- | --- | --- |
| `compatible` | `b0a23791ec265d1b8b6e9d72a355c27ad51ae656` | Older story-service protocol baseline; includes the private image controller |
| `main` | `cf9250e2cc63ed4ca5acb858eaea0891ae34a182` | Current source with universal containment and native resource queries/patches |

The hosted story service has compatible-baseline code plus separately deployed
access and media changes. The entire current `main` source is not the deployed
story service. An endpoint's presence in a source checkout does not establish
its production availability. This documentation deliberately preserves both
contracts instead of passing off a new schema as the hosted one.

The [endpoint reference](./endpoints) lists each profile independently. The
OpenAPI files contain the exact source location and commit in `x-source`.
Current source includes 129 external HTTP operations; the compatible baseline
includes 124. These counts expand the public reader's catch-all into its four
supported HTTP operations and exclude internal system APIs and sockets.

Published audio and targeted access were added through deployment changes;
see [media](./media) and [player policy](./player-access). Those extensions are
not evidence that the newer authoring resource API has also been deployed.
The author-token implementation has a separate [contract and source
status](./author-tokens).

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
`live`/`past`/`unpublished` classification are part of the proposed MCP, not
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
