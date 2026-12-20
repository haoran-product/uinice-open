# ChatConversation

`import { … } from "@/components/carbon/chat-conversation"` · source: `components/carbon/chat-conversation.tsx`

Scrolling message log with `.ce-focus` keyboard focus outline and auto-stick to the latest message while streaming.
Scrolling up reveals a sharp 0px Carbon Gray 80 (`variant="secondary"`) floating jump button (`shadow-ce-float`, zero pill rounding).
Give ChatConversation a height (`flex-1 min-h-0` inside a column, or `h-[480px]`).
  <ChatConversation className="flex-1">
    <ChatConversationContent>{messages.map((m) => <ChatMessage key={m.id} … />)}</ChatConversationContent>
    <ChatConversationScrollButton />
  </ChatConversation>

Shows while the reader is scrolled up. Sharp 0px Carbon Gray 80 jump button; children add a compact label.

## Exports

`ChatConversation`, `ChatConversationContent`, `ChatConversationScrollButton`, `useChatConversation`

## Built on

[button](button.md)

Props not listed here: read the type annotations in the source file.
