# Compatibility resource queries and patches

For the native v5 editor and MCP, use [native v5 resource routes](./native-v5),
the [complete native catalog](./native-resources), and
[authoring recipes](./authoring-v5). This retained page describes the older
`/studio-api/` adapter and its plural whole-document resource names. It is not
the v5 `/records/{resource}/query` or `/changes` contract.

**Profile:** these routes belong to the retained compatibility snapshot.
Use them only for a client intentionally targeting that adapter. The [full endpoint contract](./reference/story-server-stories-controller)
and [OpenAPI download](/specifications/http-main.openapi.json) contain their
complete schemas.

## Query selected resources

`GET /studio-api/stories/{id}/query` requires an authorized author session.

| Query | Meaning |
| --- | --- |
| `route` | Required: `flow`, `facts`, `state`, `people`, `places`, `conversations`, `inventory`, `actions`, `page`, `place`, `catalog`, or `images` |
| `node_id` | Optional containment node UUID |
| `record_id` | Optional native record UUID; required for `page` and `place` |

The response contains `actor_id`, `story_id`, `revision`, echoed `query`,
`complete_nodes`, and `resources`. Each resource has `id`, `resource_id`,
`resource_type`, `entity_revision`, `revision`, `complete`, `data`, and optional
`deleted`. Preserve the distinction between a response envelope's identity and
a native payload's ID. `complete_nodes` describes query coverage, not permission
to replace the whole story.

Images can be delivered as editor image references rather than inline bytes.
Use the corresponding image endpoint with its returned type/ID and optional
slot/path parameters. `v` is a cache-version marker, not an edition selector.

## Patch native resources

`POST /studio-api/stories/{id}/edit` accepts:

```json
{
  "base_revision": 42,
  "idempotency_key": "author-session-change-001",
  "changes": [
    {
      "resource_type": "conversations",
      "resource_id": "00000000-0000-4000-8000-000000000040",
      "operation": "put",
      "expected_revision": 7,
      "set": { "title": "A revised conversation title" }
    }
  ]
}
```

`changes` must be an array with at most 10,000 entries. Each change requires a
UUID `resource_id`, supported `resource_type`, `operation` (`put` or `delete`),
and nonnegative safe-integer `expected_revision`. Optional `set` must be a
non-array object; optional `unset` must be an array of field-name strings.
`base_revision` is a positive safe integer; `idempotency_key` is required,
nonempty, and at most 128 characters. An optional `actor_id` must equal the
authenticated user.

Supported resource types are `story`, `containment_nodes`,
`containment_records`, `contents`, `pages`, `references`, `facts`, `people`,
`places`, `conversations`, `state_items`, `state_rules`, `state_options`,
`actions`, `image_catalog`, `item_types`, `item_instances`, `shops`,
`carrying_capacities`, and `role_selling`. Their native field models are in the
OpenAPI schemas. The resource store still validates the resulting story and
cross-record references; passing the service's outer shape check does not make
an arbitrary field update valid.

The response contains `actor_id`, `story_id`, `revision`, `deleted_ids`, and
changed `resources`. Read back the affected resource and verify intent. Do not
send HTML/Markdown or an incomplete projection as a complete native record.
Read [concurrency](./concurrency) before retrying; this route's key validation
is not a durable generic idempotency-receipt guarantee.

The implemented MCP has smaller limits and its own bounded persistence path.
Its soft-delete contract, version selector, named snapshots and block dependency
scope are separate from these lower-level HTTP routes.

## Current server work versus wire size

Current source sends resource patches over the wire, but its resource-edit
implementation still loads and validates a complete server-side document
before saving. Small HTTP payloads therefore do not prove bounded database or
CPU work. The MCP v5 uses its own sparse persistence operations instead. Do not
advertise the older HTTP handler as a bounded editing backend merely because
its response is small.

Page prose is separate: `pages` contains `id`, `page_text`, and
`page_document`, while `contents` excludes those body fields. A `pages` patch
uses the panel content ID. Deleting `story` or `pages` directly is rejected by
the native resource applier. Removing a containment node uses the native
containment rules, not an arbitrary list splice.
