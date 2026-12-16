# Test the draft through MCP

**Source implementation; production rollout pending.** `test_player` runs the
native v5 story engine and returns what a simulated reader encounters. Use it
to check the story you just edited, rather than inferring behavior from its
outline or a prose preview. Discover the tool on the connected server before
using it; the current production release has 22 authoring tools and does not register
`test_player`. This page describes the separate unreleased implementation.

This test run does not publish content, create public reader progress, or
change the story's authored starting facts. Choices update only the simulated
run's state. TypeScript/GDScript decorator source is still opaque authoring
source; this tool does not introduce execution of arbitrary scripts.

## Start a run

Call `test_player` with the authorized `story_id` and `action: "start"`.
Optional `count` is 1–5 events; five is the maximum. Omit `session_token` when
starting. A synthetic argument example:

```json
{
  "story_id": "00000000-0000-4000-8000-000000000001",
  "action": "start",
  "count": 5
}
```

The output identifies the draft's `editing_revision` and includes `events`,
`choices`, `status`, `has_more`, `expires_at` and a new opaque `session_token`.
Events contain readable text, titles, step numbers and, where relevant,
speaker/statement information. Image references are IDs, not image bytes;
resolve selected IDs with `get_images` and `version: "editing"`.

## Read and choose

If `has_more` is true, call `action: "read"` with the most recently returned
`session_token` until the content window is complete. Then inspect the offered
choices. Use a choice's exact returned `id` as `choice_id` in an
`action: "choose"` call with that latest token.

```text
start → read while has_more → choose an offered ID → read the result
```

A label is not a choice ID. Do not invent a destination or choose while
`has_more` is true. Retain the new session token after each response. It carries
that simulated run's checkpoint, facts and inventory; it is not an author
authentication token and does not replace the transport's authorization.

`status` distinguishes `reading`, `choice`, `end` and `error`. Stop at a real
end. An engine error is a test failure to investigate, not an alternate ending
to silently accept. Readback and prose preview remain useful for locating the
saved resource that caused a failure.

## Compare paths and state consequences

Start a fresh run for each reader choice you want to compare. Check the
immediate scene, the visible consequence of a fact update, the later
automatic branch, and the intended join or ending. The tool carries run values
in its opaque session token; an authored fact default is not a readout of
that simulated reader's current state. Test the fallback path and relevant
numeric or unset boundaries. Shared artwork and audio remain authored
resources; returned text alone does not verify final visual presentation or
actual audio playback.

A simulated run is actor-, story- and draft-revision-bound. Its encrypted token
has a fixed fifteen-minute expiry. A changed draft or an expired, altered or
wrong-scope token is rejected. After editing, start a new run rather than
combining old state with new story content.

Use `action: "restart"` without a token to start from the current draft.
A supplied token is still checked, so omit an obsolete token after a draft
change. Simulation tokens belong to their own run; they do not publish,
authorize a different story or carry reader progress into production.

See [choices and state branches](./authoring-v5) for the authoring model,
[MCP](./mcp) for authentication and tool schemas, and
[preview and reading](./preview) for the actual player surfaces.
