# Authoring choices and state branches

A choice asks the reader what to do. A state branch chooses a route from facts
the story already remembers. Use a choice for agency and a branch for a
consequence; making the reader answer the same remembered question again
breaks that distinction.

## Read the model first

Through MCP, start with `read_wiki`, `describe_resources`, and
`get_story_structure` with `version: "editing"`. Inspect both `root` and
`additional_roots`: a scene reached only by a jump can be a detached root.
Use `get_resources` for the exact native rows and their revisions.

Through HTTP, use the story's `/v5/stories/{story_id}/schema` and normalized
record query/change routes. [The native contract](./native-v5) gives complete
request and response shapes. Creating resources inside an existing story does
not create another story or grant access to one.

## Create a reader choice

1. Create a story `containment_node` for each destination scene.
2. Create its `content` payloads and their `panel` bodies or conversation calls.
3. Create `containment_record` placements with the intended parent and order.
4. Create `reference` records pointing to destination nodes or placements.
5. Create a `content` row with `kind: "choice"` and its `choice_option` rows.
   A jumping option uses `outcome: "jump"` and the corresponding `reference_id`.
6. Read back the choice and preview every destination and return path.

Use client-generated IDs for new records. References may point to records
created in the same atomic batch. A node ID is a flow destination; a placement
ID identifies an occurrence. Do not interchange them or route by titles.

MCP `mutate_resources` accepts up to 50 changes with `base_revision`, a stable
`request_id`, and each row's `expected_revision`. Creates expect zero;
updates/deletes expect the positive revision just read. HTTP permits up to
100 changes. Reordering uses the existing placement's parent and position,
not a duplicate payload. See [concurrency](./concurrency).

## Remember a consequence

Define a typed `fact`, such as `likes_games`, with a meaningful default. Put
its definition in the appropriate fact namespace when required by the story
structure. Use a Story Flow Fact Update (`content.kind: "update"`) with
`content_rule` rows, or a supported action, to change its value during play.
A definition's default is not a particular reader's current value.

For example, choosing the games demonstration can route through an update
that sets `likes_games` to true. The social-video route can leave it false.
A later scene can respond to the remembered choice without asking it again.

## Route from state

A runtime branch uses `content.kind: "branch"`, a `branch_predicate`, and
ordered `choice_option` rows whose `choice_kind` is `branch`. Examples of
predicates include a fact value, a typed equation, a read-only calculation,
or per-option equations. Options use `branch_condition`, such as
`{ "value": "true" }` for a boolean match or `{ "is_else": true }` for the
fallback. The selected option's outcome controls the resulting route.

These are native `set` field fragments for a boolean example, not a complete
mutation request. Wrap each in a revision-checked change, and use the fact,
update content, choice/branch and reference IDs actually read or created:

```json
{
  "branch_content": {
    "kind": "branch",
    "name": "respond_to_games",
    "branch_predicate": {
      "kind": "fact",
      "fact_id": "00000000-0000-4000-8000-000000000060"
    }
  },
  "matching_option": {
    "choice_id": "00000000-0000-4000-8000-000000000061",
    "choice_kind": "branch",
    "label": "Games",
    "position": 0,
    "branch_condition": { "value": "true" },
    "outcome": "jump",
    "reference_id": "00000000-0000-4000-8000-000000000062"
  },
  "fallback_option": {
    "choice_id": "00000000-0000-4000-8000-000000000061",
    "choice_kind": "branch",
    "label": "Other interests",
    "position": 1,
    "branch_condition": { "is_else": true },
    "outcome": "jump",
    "reference_id": "00000000-0000-4000-8000-000000000063"
  },
  "update_rule": {
    "content_id": "00000000-0000-4000-8000-000000000064",
    "fact_id": "00000000-0000-4000-8000-000000000060",
    "position": 0,
    "value": true
  }
}
```

The update rule belongs to a `content` row of `kind: "update"`. The branch
options belong to the branch content row, not to the earlier reader choice.
The references target the intended story nodes or placements.

The runtime selects the first matching option and considers Else only when
no ordinary option matches. Invalid calculations are errors, not permission
to silently take Else. Use real fact/action IDs and verify both matched and
fallback paths. Facts, conditions, typed actions and inventory requirements
retain their own native validation and story scope.

The **Story State planning canvas** is a separate namespace. Its plan records
can be authored and read, but storing a plan does not make those planning
rules execute in the preview. Runtime branching is authored in Story Flow.

## Test the story rather than the diagram

Start a fresh preview for each path. Verify the offered choice, the fact after
its update, the later automatic branch, and the intended join or ending.
Check unset values, numeric boundaries and Else. Read back saved resources;
a successful mutation receipt alone does not prove the story plays correctly.
An MCP flow preview describes saved content; use player execution to validate
runtime behavior. The source-implemented [MCP test player](./test-player) can
exercise the real engine in a simulated run when deployed. [Preview and reading](./preview) explains those endpoints.
