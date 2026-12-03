# External API documentation acceptance

Reviewed profiles: schema 5 alignment source and compatible b0a23791. This
documentation pass does not edit author content, production data or deployment.
The source snapshot records its commit and working-tree status. The schema 5
implementation is a separate isolated database clone, not a production update.

## Included

- Every declared external story/media/edition HTTP operation in both profiles.
- Explicit requests, responses, native schemas, validation, access conditions,
  errors, parser limits, pagination, concurrency, and retry limitations.
- TypeScript declarations and JSON exchanges for each operation; streamed and
  binary responses are identified rather than presented as JSON bodies.
- Narration, access, and author-token extension contracts with source and
  deployment status. Tokens are implemented in the v5 source;
  production rollout is not claimed by these documentation checks.
- All eight implemented MCP v5 tools, plus two separately marked recommendations.
- MCP schemas, TypeScript inputs/outputs, JSON examples, version defaults,
  immutable edition handling, sparse native writes, soft deletion, previews,
  authorization, retries, limits, and acceptance criteria.
- Native page body resources remain distinct from structural content records.

## Explicit exclusions

Internal account/system/billing APIs, Socket.IO contracts, direct database
writers, deployment or OAuth rollout, and unrestricted
HTML/Markdown write translation. No author story is used as a sample fixture.

## Verification

- Compare selected source inventory with every exported HTTP operation.
- Parse all OpenAPI files with Swagger Parser.
- Validate examples with JSON Schema; type-check all downloadable declarations.
- Run native Zod request checks for 29 selected operations in each source
  profile. This checks refinements, not external IDs, permissions, or DB state.
- Assert empty preview documents retain `Record<string, never>` and opaque
  numbered Record aliases cannot reappear.
- Check MCP edition-target and preview-as-native-patch rejection schemas.
- Check local links, build VitePress, inspect executed desktop/narrow layouts,
  then verify the published files and direct deep links.

Source snapshots contain external contracts and source locations, not runtime
credentials or full internal service implementations. Curated body and response
models supplement source boundaries where loose persistence typing loses the
public DTO shape. Source location and deployment availability remain separate.
