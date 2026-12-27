# Actions

Actions express calculations and controlled changes to story state.

![Actions in Studio](/screenshots/actions.jpg)
<p class="screenshot-caption">The current Actions editor, captured
December 2, 2026.</p>

An action has a typed header and a matching end. Parameters and local values use
backticks; fact references use angle brackets.

```text
ACTION salesTotal(cups|number,price|number)|number
  multiply(`cups`, `price`)
ACTION_END salesTotal
```

Supported value types include number, bool, and string. Use void for a procedure
that performs work without returning a value. The last expression supplies a
calculation's result.

Use named operations such as sum, difference, multiply, and divide. Conditions
can use comparisons and and/or/not. `if(test, yes, no)` evaluates the selected
branch. A procedure can call a calculation with arguments.

Run prechecks before testing. Test previews use defaults and supplied inputs;
they do not rewrite the story's starting fact values. System facts cannot be
written. Use a no-argument procedure on a Fact Update block to run authored
changes during play.

Keep actions small enough that you can explain their effect in one sentence.
Test both the ordinary inputs and boundary values.

## Structured facts

Reach into a [structured fact](./facts#structured-facts) with a path that
starts at the fact's code name:

```text
<engine_room/door/open> = true
add("engine_room/robots", "{name='Zed', charge=5}")
remove("engine_room/robots/{broken=true}", 1)
```

`add` puts an item in an array, and keys you leave out take their start values.
`remove` takes out matching items, up to the number given.

`has(path, value)` tells whether a value matches. `count(path, most)` tells how
many do, and `most` stops the count early. Both accept tests in braces, where
commas mean “and”:

```text
count("engine_room/robots/{name='Zed', charge>3}")
```

Array items are numbered from 0, as in `engine_room/robots/0/name`.

`mutate(function, path)` replaces the value at a path with the result of a
small JavaScript function. The function sees only its input:

```text
mutate("door => ({ ...door, open: !door.open })", "engine_room/door")
```

A value of the wrong type, or a path that does not exist, stops the action and
changes nothing.
