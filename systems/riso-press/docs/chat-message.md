# ChatMessage

`import { … } from "@/components/riso/chat-message"` · source: `components/riso/chat-message.tsx`

An interview transcript in a zine, not a bubble: each turn opens on a byline (author mono 11px bold, a solid
.dr-chip role mark, time mono 10px) over a 1px hairline, then 14px Work Sans body. User turns are set off in a
right-aligned soft carmine slip with a 2px ink frame and 3px drum-1 top rule; nothing is rounded, nothing floats.
  <ChatMessage from="assistant" author="Field desk" time="09:41" actions={<ChatMessageAction label="Copy">…</ChatMessageAction>}>…</ChatMessage>

## Exports

`ChatMessage`, `ChatMessageActions`, `ChatMessageAction`

## Built on

[button](button.md)

## Used in templates

`templates/assistant/page.tsx`

Props not listed here: read the type annotations in the source file.
