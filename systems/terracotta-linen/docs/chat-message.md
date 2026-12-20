# ChatMessage

`import { … } from "@/components/terracotta/chat-message"` · source: `components/terracotta/chat-message.tsx`

Measured warm-linen conversation cadence: user turns sit in a flat 12px-radius warm-parchment block
(`px-[16px] py-[12px]`, zero border/shadow), while assistant replies flow unboxed directly on the paper surface
with a quiet 28px icon action rail underneath.
  <ChatMessage from="user">Why did refunds go up?</ChatMessage>
  <ChatMessage from="assistant" actions={<ChatMessageAction label="Copy"><CopyIcon /></ChatMessageAction>}>…</ChatMessage>

28px ghost icon action under a message with 1.5px stroke icons.

## Exports

`ChatMessage`, `ChatMessageActions`, `ChatMessageAction`

## Built on

[button](button.md)

## Used in templates

`templates/assistant/page.tsx`, `templates/landing/page.tsx`

Props not listed here: read the type annotations in the source file.
