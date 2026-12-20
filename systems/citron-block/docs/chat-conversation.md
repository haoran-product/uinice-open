# ChatConversation

`import { … } from "@/components/citron/chat-conversation"` · source: `components/citron/chat-conversation.tsx`

Neo-brutal scrolling thread viewport on paper surface with a 2px black focus frame and a floating
5px-radius citron-yellow `cb-action` jump-to-latest block button (never a circular pill).
  <ChatConversation className="flex-1">
    <ChatConversationContent>{messages.map((m) => <ChatMessage key={m.id} … />)}</ChatConversationContent>
    <ChatConversationScrollButton />
  </ChatConversation>

Shows while the reader is scrolled up. 5px-radius citron block button; children make it a labelled block ("New messages").

## Exports

`ChatConversation`, `ChatConversationContent`, `ChatConversationScrollButton`, `useChatConversation`

## Built on

[button](button.md)

Props not listed here: read the type annotations in the source file.
