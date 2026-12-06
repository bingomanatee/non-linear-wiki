# Story State

Story State is a **planning tool** for situations, requirements, and routes.
Its rules are not yet executed by the preview player. Runtime integration is
future work; use the page to plan, not as proof that a condition runs in play.

![Story State in Studio](/screenshots/story-state.jpg)
<p class="screenshot-caption">Current Story State screen, captured
December 2, 2026.</p>

A stage represents a situation, such as investigating a house. Columns run
from top to bottom, then left to right. Settable states describe values that
may change in a stage; they do not all change at entry. Requirements describe
entry or exit tests. Logic groups combine requirements, and branches connect
routes to other columns. Stop Here blocks automatic progression in the plan;
it does not mean that the story has ended.

Keep a written description of what each state means. For example, a promise
might be unmade, accepted, or broken. A later condition should test that
meaning rather than infer it from a page title.

Definitions and starting values belong to authoring. A particular reader's
current values belong to that reader's play session. Changing a definition is
not the same operation as changing a reader's progress.

For typed values and bounds, use [Facts](./facts). For calculations and updates,
use [Actions](./actions). [State and consequences](../principles/state) explains
how to choose a small, useful state model.


Runtime state-based branching is available in **Story Flow** through Branch
blocks, facts and updates. The planning canvas limitation above does not mean
that all remembered-state routing is unavailable. See the
[v5 branch workflow](../api/authoring-v5) for the distinction and testing.
