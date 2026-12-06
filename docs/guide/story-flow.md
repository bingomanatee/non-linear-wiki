# Story Flow

Story Flow is the structure of your story: pages, choices, dialogue calls,
actions, and the routes between them.

![The main Story Flow view](/screenshots/story-flow.jpg)
<p class="screenshot-caption">Main is the starting context. Other flows are
revealed deliberately rather than displayed all at once.</p>

## Work in a context

Opening a flow makes it the current context. **Siblings** reveals flows beside
it; **Children** reveals flows below it. Both are optional. Main has no
Siblings control.

Exposed children and siblings are working flow rows, not just navigation
links. You can expand and edit them. Rows load into the interface as you scroll,
so a large story does not need to display every flow at once.

Small parent breadcrumbs identify containment without repeating Main everywhere.
Use them to navigate back to a parent.

## Blocks and destinations

Expand a block to inspect its content and actions. A page contains prose and
media. A choice offers options. A conversation block in Story Flow invokes a
named conversation; the conversation's own exchanges are edited on the
Conversations page.

Jump destinations use the blue circular arrow. A jump to the start of a flow
shows that flow's name without an additional Start subtitle. A jump to a
particular block can also identify that block within its flow.

A route's visible label is not its identity. Renaming a title should not be
used as a way of replacing or reconnecting an existing block.

## Avoid an unreadable canvas

Keep the current scene visible and reveal related flows when you need them.
Group a scene by its purpose, rather than splitting each sentence into its own
flow. See [Structures and scope](../principles/structures).


## Remembered state and automatic routes

Choices ask the reader. Facts remember consequences. Story Flow Fact Updates
and Actions can change facts; a state-driven Story Flow Branch selects a
route from the current values. This is distinct from the Story State planning
canvas. Test matched and Else paths in a fresh preview.

The [v5 authoring recipes](../api/authoring-v5) explain their native records
and how an MCP editor creates the same structure with revision checks.
