# ChatConversation

`import { … } from "@/components/sage/chat-conversation"` · source: `components/sage/chat-conversation.tsx`

Auto-sticking botanical transcript viewport (`gap-[16px]`, `px-[19px] py-[22px]`) with a subtle top dew fade,
sage-scoop scrollbar tint, and a 38×38 (`rounded-[12px]`) squircle "jump to latest" tile carrying canopy elevation.
  <ChatConversation className="flex-1">
    <ChatConversationContent>{messages.map((m) => <ChatMessage key={m.id} … />)}</ChatConversationContent>
    <ChatConversationScrollButton />
  </ChatConversation>

## Exports

`ChatConversation`, `ChatConversationContent`, `ChatConversationScrollButton`, `useChatConversation`

## Built on

[button](button.md)

Props not listed here: read the type annotations in the source file.
