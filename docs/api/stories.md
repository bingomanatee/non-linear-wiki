# Compatibility story reads and saves

For native v5, [read normalized records and submit bounded changes](./native-v5).
The v5 authoring server does not require a whole-story save. This page retains
the `/studio-api/` adapter contract for existing clients.

All routes here require an authoring session and server-side permission for the
story. Examples use same-origin requests from a signed-in application context.
They are not anonymous public API examples.

## Routes

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/studio-api/session` | Read the current author identity |
| GET | `/studio-api/stories` | List stories visible for authoring |
| POST | `/studio-api/stories` | Create an owned story |
| GET | `/studio-api/stories/{story_id}` | Read the authoring document |
| POST | `/studio-api/stories/{story_id}/initialize` | Initialize missing content |
| PUT | `/studio-api/stories/{story_id}` | Save a complete authoring document |

The create operation accepts a nonempty `title` and can accept a `story_id`.
The server assigns ownership to the authenticated user; a caller cannot claim
another user's identity. Do not use initialize to overwrite an existing story.

## Read a document

```js
const path = `/studio-api/stories/${encodeURIComponent(storyId)}`;
const response = await fetch(path, { credentials: 'same-origin' });
if (!response.ok) throw new Error(`Read failed: ${response.status}`);
const { document } = await response.json();
```

Keep the returned `revision` with the document. Do not replace structured page
text with strings or remove fields you do not recognize. Preserve existing
content IDs and conversation relationships.

## Save with revision control

Make a copy of the complete document, change only the intended records, and
submit the revision you read:

```js
const nextDocument = structuredClone(document);
nextDocument.story_title = 'A revised title';

const saved = await fetch(path, {
  method: 'PUT',
  credentials: 'same-origin',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    base_revision: document.revision,
    document: nextDocument,
  }),
});
if (saved.status === 409) {
  throw new Error('The story changed. Reload and reconcile before saving.');
}
if (!saved.ok) throw new Error(`Save failed: ${saved.status}`);
const result = await saved.json();
```

A successful save returns the saved document and its new revision. Read it back
and check the intended change. A title change inside the authoring document
should not be assumed to update every separate catalog metadata field.

On a conflict, compare the newly saved version with your intended edit. Do not
repeat an old whole-document write using a freshly fetched revision; that could
silently overwrite another editor's work.

## Scope of this reference

The schema 5 source has [resource-level queries and native patches](./resources)
and the [bounded MCP v5](./mcp). The complete-document routes above remain
separate interfaces. Source documentation does not establish deployment
availability. See [AI editors](./ai-editors).
