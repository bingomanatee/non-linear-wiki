# Testing a branching story

A successful save proves that content was accepted. It does not prove that the
story reads correctly.

## Keep a route table

For each important route, record the opening conditions, choices, expected
consequences, and ending. Include at least one route that refuses each major
offer or takes the less obvious option.

Test these cases deliberately:

- A first reading with clean progress.
- Every major choice and each intended ending.
- A return from a conversation, including a nested call.
- Revisiting optional content.
- Missing, minimum, maximum, and unset fact values where relevant.
- An interrupted session and a resumed reading.
- A phone-sized layout with long text and images.

## Separate the kinds of failure

A broken destination is a structural problem. An impossible fact combination is
a logic problem. A choice whose label promises something different is a writing
problem. Fix the actual issue instead of hiding it with a different UI label.

## Check the published edition

Preview checks the draft. Before sharing, check the edition and player your
readers will actually use, including anonymous access and targeted-player rules.
Do not assume an unpublished correction is already visible to readers.

Save a small set of known routes for regression checks after future edits.
Interactive systems such as [Inky](https://www.inklestudios.com/ink/) also put
playtesting beside writing; the useful habit is to read the consequences as you
author them.
