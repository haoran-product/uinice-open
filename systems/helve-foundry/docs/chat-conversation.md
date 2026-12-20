# ChatConversation

`import { … } from "@/components/helve/chat-conversation"` · source: `components/helve/chat-conversation.tsx`

Auto-sticking Swiss transcript ledger closed by a 2px carbon foot rule: 18px turn cadence with 20px margins;
scrolling up reveals a 39px circular .ha-orb jump button (or square-cut .ha-btn-cadmium tab when labelled) at bottom right.
  <ChatConversation className="flex-1">
    <ChatConversationContent>{messages.map((m) => <ChatMessage key={m.id} … />)}</ChatConversationContent>
    <ChatConversationScrollButton />
  </ChatConversation>

## Exports

`ChatConversation`, `ChatConversationContent`, `ChatConversationScrollButton`, `useChatConversation`

## Built on

[button](button.md)

Props not listed here: read the type annotations in the source file.
