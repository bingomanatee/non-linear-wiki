# Verified documentation constraints

- External HTTP docs use pinned source profiles; current main and hosted
  compatible native documents have different schemas. Do not merge their DTOs.
- Keep internal system routes and Socket.IO out of the public endpoint index.
  Optional image notifications are HTTP SSE and do not require Socket.IO.
- JSON Schema `additionalProperties: { not: {} }` means an empty dictionary.
  Preserve `Record<string, never>` in generated TypeScript; the standard
  converter otherwise broadens it and invents numbered Record aliases.
- Check examples with JSON Schema and native validators. Shape validity alone
  does not check conversation graph terminals, meta-state inputs, or ownership.
- Resource patch payloads reduce wire size; current source still reconstructs
  a server-side document. Do not claim bounded server work from payload size.
- Player command descriptors may contain only IDs and kinds. Match choice IDs
  to the content window's rich-text choice text for visible button labels.
- A remote player needs a Node server runtime for reader cookies. Verify actual
  browser choices and resume; an IDE launch page alone does not prove playback.
