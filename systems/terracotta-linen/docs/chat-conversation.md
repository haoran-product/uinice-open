# ChatConversation

`import { … } from "@/components/terracotta/chat-conversation"` · source: `components/terracotta/chat-conversation.tsx`

Auto-pinning editorial conversation column closed by a 0.5px warm-charcoal bottom rule, with 24px side gutters,
20px turn cadence, double-ring keyboard focus, and a floating 0.5px-hairline jump-to-latest control.
  <ChatConversation className="flex-1">
    <ChatConversationContent>{messages.map((m) => <ChatMessage key={m.id} … />)}</ChatConversationContent>
    <ChatConversationScrollButton />
  </ChatConversation>

Floating 0.5px-hairline jump-to-latest control; icon-only circle by default or 8px-radius chip with children.

## Exports

`ChatConversation`, `ChatConversationContent`, `ChatConversationScrollButton`, `useChatConversation`

## Built on

[button](button.md)

Props not listed here: read the type annotations in the source file.
