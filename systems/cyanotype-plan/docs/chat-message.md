# ChatMessage

`import { … } from "@/components/cyanotype/chat-message"` · source: `components/cyanotype/chat-message.tsx`

Blueprint flow-node transcript cards: user = full-perimeter primary-bordered .hb-selected drafting block
aligned right; assistant = 8px .hb-board response sheet aligned left with corner calibration ticks.
Action bar sits inside a compact recessed .hb-tray below the bubble.
  <ChatMessage from="user">Why did refunds go up?</ChatMessage>
  <ChatMessage from="assistant" actions={<ChatMessageAction label="Copy"><CopyIcon /></ChatMessageAction>}>…</ChatMessage>

## Exports

`ChatMessage`, `ChatMessageActions`, `ChatMessageAction`

## Built on

[button](button.md)

## Used in templates

`templates/assistant/page.tsx`, `templates/landing/page.tsx`

Props not listed here: read the type annotations in the source file.
