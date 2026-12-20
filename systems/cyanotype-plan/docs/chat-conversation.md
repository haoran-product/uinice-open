# ChatConversation

`import { … } from "@/components/cyanotype/chat-conversation"` · source: `components/cyanotype/chat-conversation.tsx`

Blueprint auto-sticking transcript sheet (.hb-grid viewport, 20px margins, 16px node rhythm, crisp 1.5px focus outline)
with a floating 36px circular .hb-indicator scroll-to-latest disc (or 26px blueprint pill when labelled).
  <ChatConversation className="flex-1">
    <ChatConversationContent>{messages.map((m) => <ChatMessage key={m.id} … />)}</ChatConversationContent>
    <ChatConversationScrollButton />
  </ChatConversation>

## Exports

`ChatConversation`, `ChatConversationContent`, `ChatConversationScrollButton`, `useChatConversation`

## Built on

[button](button.md)

Props not listed here: read the type annotations in the source file.
