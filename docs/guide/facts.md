# Facts

Facts are named, typed values that your story can remember and test.

![Facts in Studio](/screenshots/facts.jpg)
<p class="screenshot-caption">The current Facts screen, captured
December 2, 2026.</p>

A fact's Identity defines its title, code, type, and description. Options holds
list values or numeric benchmarks. Constraints controls bounds, unset values,
and multiple selections where supported.

Choose the smallest useful type. A yes/no promise should not become an
unexplained numeric score. Name the fact for what it means to the story.

Starting values initialize play. They are not a display of every reader's
current state. Changing type resets the start value, so review the result.
Numeric bounds and named benchmarks are separate settings; one does not require
the other. Benchmarks begin at their threshold and end before the next one.

Use conditions to inspect facts and Actions or a Fact Update block to change
them. System facts remain read-only. Dialog tabs preserve a draft until Save;
Cancel discards it.

## Structured facts

A structured fact keeps several values that belong together under one name.
For example, an engine room door may need to remember whether it is open,
which lock it has, and whether it is jammed.

First describe the shape. Choose **Structures** at the top of the Facts page
and add one. A structure is a named list of keys, and each key has a type:

| Key | Type | Starts as |
| --- | --- | --- |
| `open` | Truth | False |
| `access_lock` | List: `none`, `engineering` | `engineering` |
| `jammed` | Truth | True |

A key can be Truth, Numeric, Text, List, or another structure. Turn on
**Array** to hold any number of that type. Then add a **Structure** fact and
choose which structure it uses. Several facts can use the same one.

- Structure names and keys use lowercase letters, numbers and underscores.
- Every key always has a value. New arrays start empty.
- A structure cannot contain itself. It cannot be deleted while a fact or
  another structure uses it.
- A renamed key counts as a new key. Its start value is reset, and any action
  that uses the old name needs to be updated.

### Use one value

Name a value by its path: the fact's code name, then each key, separated by
slashes. If a fact `engine_room` has a key `door` that uses the structure
above, its lock is `engine_room/door/access_lock`.

- **Change it** with an [Action](./actions#structured-facts) on a Fact Update.
  The fixed rows of a Fact Update list only ordinary facts.
- **Test it** with an equation on a Story Flow Branch, such as
  `<engine_room/door/open> = TRUE`.
- **Show it** in page text, as below. Text can show one value, not a whole
  structure.

```text
The lock is set to {{ <engine_room/door/access_lock> }}.
```

Use separate facts when values are unrelated. Changing a structure restarts
readers who have saved progress, as other story edits do.
