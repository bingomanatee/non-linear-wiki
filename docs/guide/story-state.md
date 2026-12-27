# Story State

Story State is an optional **planning board**. Readers never see it, and
nothing on it runs, in Preview or in a published story. A story with an empty
Story State plays exactly the same.

![Story State in Studio](/screenshots/story-state.jpg)
<p class="screenshot-caption">Current Story State screen, captured
December 2, 2026.</p>

## What it is for

Use it to think through a story before or while you write it: which situations
it moves through, what can change in each one, and what must be true before the
next. A new story starts with Beginning, Middle and End. Rename them, add to
them or delete them.

Keep a written description of what each value means. For example, a promise
might be unmade, accepted, or broken. A later requirement should test that
meaning rather than infer it from a page title.

## How it fits with Facts and Story Flow

| Page | What it does | Does it affect play? |
| --- | --- | --- |
| [Facts](./facts) | Defines what the story remembers and its starting values | Yes |
| Story State | Plans what should happen to those facts | No |
| [Story Flow](./story-flow) | Holds the pages, choices, Fact Updates and Branches | Yes |

Story State and Story Flow use the same facts, so editing a fact changes it for
both. Nothing else is shared, and nothing is copied from the plan.

For example, a stage called "Find the key" may list Has key as settable and
require it before the stage ends. For the reader to need the key, Story Flow
still needs two things: a Fact Update where they pick it up, and a Branch at
the door that tests it. Then try both routes in a fresh preview.

## What goes on the board

A **stage** is a situation, such as investigating a house. Read the plan from
top to bottom in each column, then column by column.

- **Settable states** are values that may change in a stage. They do not all
  change when the stage begins.
- **Update** outside a stage notes a change to a fact at that point.
- **Requirements** note what must be true to enter a column or leave a stage.
- **Logic Group** combines requirements: all must be true, or any.
- **Branch** connects routes to other columns.
- **Stop Here** marks where the plan stops moving on by itself. It is not the
  end of the story.

## Related pages

[State and consequences](../principles/state) explains how to choose a small,
useful set of facts. [Actions](./actions) covers calculated updates. The
[v5 branch workflow](../api/authoring-v5) covers building the routes that run.
