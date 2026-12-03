# Conversations

Each column is a named conversation flow. It can contain several exchanges,
and an exchange can contain several speaker statements. One flow per line of
speech is not required.

![Conversation columns and exchange cards](/screenshots/conversations.jpg)
<p class="screenshot-caption">The current Conversations page. The example
story has many small imported flows; that is content structure, not a limit.</p>

## Add dialogue

Choose **Collection** to add a conversation flow. Choose **Exchange** to add an
exchange to the active column. Expand the exchange and choose its Edit action.

```text
>>Mira: Have you found the key?<<

>>Jon: Not yet. The gate is still locked.<<

>>--: They listen for footsteps.<<
```

Use a person's name, code, or unique initials for the speaker. `--` is
narration. Statements may span lines and include Markdown. Unknown speaker
labels remain as written.

Save commits the script. Cancel, closing the dialog, or leaving it discards
the staged text. The full script stays editable even when its preview is short.

## Cards are the exchanges

A card in this editor is the exchange itself, not a link that needs to select
another conversation. Expanded cards show speech previews of up to three lines
per statement; collapsed cards hide that text. Typography comes from the
story's defaults, with no separate font picker on every exchange.

Statement insertion and drag/drop belong to Conversations. External Story Flow
blocks and choice options select an entire named conversation instead of its
private statements.

## Branch and return

Choices and branches can appear within a conversation. Options can include
speech as well as a label and notes. An internal Jump starts another named
conversation flow. Return resumes the original caller; reaching the end also
returns. Test these paths, especially when conversations call other flows.

Group uninterrupted back-and-forth speech together. Split it when story pages,
conditions, actions, or a reusable dialogue boundary actually require it.
