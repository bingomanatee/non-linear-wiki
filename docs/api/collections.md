# Reusable artwork and audio collections

Collections let several resources share assets without copying their bytes.
A membership describes a use of an asset. A playlist describes playback order.
Keep those identities separate so changing one scene does not accidentally
change another scene's crop, tags or narration order.

## Artwork

`artwork` stores one story-scoped asset. `artwork_collection` is a reusable
collection. `parent_id` can nest collections; `purpose: "production"`
identifies a production container, including an intentionally empty one.
Owners such as a character, place, page or item reference its
`artwork_collection_id`. `artwork_membership` connects the collection and
asset with a `role` and `position`. One asset can belong to several collections,
and several owners can use one collection.

Tags use `tag` dictionary records and `artwork_tag` membership links. Contextual
tags belong to that membership, so tagging a character's costume reference
does not retag the same asset in a place collection. `portrait`, `primary` and
`map` are explicit selected roles; a descriptive tag does not select a cover
or primary image. Replacement retains prior art as a supporting reference.

Use MCP `get_art_subjects` to discover characters/places and their collection
IDs, `get_art` with `collection_id` for scoped membership/tag queries, and
`get_images` only when image bytes are needed. Use `update_art` for artwork
uploads and subject operations; use `get_resources`/`mutate_resources` for
native collection and membership CRUD. A cover has explicit
`get_story_cover`/`set_story_cover` operations and its own revision.

Removing a membership does not delete artwork still used elsewhere. Preserve
appearance and crop metadata on individual placements. Do not interpret an
unloaded collection as an empty collection or delete its unknown memberships.
Cross-story asset references are rejected.

Self-contained Rive uploads have a 20 MiB source limit. A selected start/end
frame or time in seconds supplies a PNG fallback while the original remains
separate. Raster source limits remain 5 MiB. Store source and rendered asset
identities, selected artboard/timeline and fallback metadata; do not replace
original artwork with a flattened preview.

## Audio clips and collections

`audio` is a reusable clip resource with status, text, speaker, file/source
metadata and playback settings. Use the native audio upload/file endpoints
for bytes. Metadata authoring is not itself synthesis or successful playback.

`audio_collection` groups clips; `audio_collection_clip` connects each
`audio_id` to a `collection_id` and position. A collection is useful as the
set of available narration takes for a conversation or scene.

`audio_playlist` is an ordered playback sequence. Each `audio_playlist_clip`
references an `audio_id`, a `playlist_id` and a position. Repeating a clip is
intentional: use a separate playlist entry for every occurrence. Do not
deduplicate a playlist by audio ID.

Panels, conversations and statements can reference `audio_collection_id`
and `audio_playlist_id`. Those links use existing containers in the same
story. A page edit must preserve audio links and a narration edit must preserve
unselected artwork. Collection membership and playlist order are concrete
native records, not a comma-separated list hidden in text.

## Work with collections through MCP

1. Read this guide with `read_wiki` and inspect `describe_resources` for the
   relevant native collection, clip, membership and owner records.
2. Query the owner or collection with `get_resources`; follow `next_after`
   using the returned `story_revision` as `base_revision`.
3. Create/reuse assets, then create collection and membership records with
   `mutate_resources`. Set the owner's collection/playlist IDs explicitly.
4. Reorder entries with revision-checked updates. Preserve intentional repeats.
5. Read the saved records and attachments, then verify the actual player.

Lists are projections and can omit prose or bytes. Read selected complete
identities before editing source. Never replace a JSON document using a
projection with omitted media. Use native JSON path operations to preserve
siblings. [The catalog](./native-resources) lists all fields and keys.


## Production staging collections

`staging_plan` records a composition attached to a subject and its artwork
collection. It retains members, composition and metadata as native fields;
it does not replace the artwork assets. Query and mutate it through the
same resource tools. [The catalog](./native-resources) lists its current keys
and nine fields. Preserve unloaded staging plans when editing story content.
