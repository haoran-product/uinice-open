# ChatConversation

`import { … } from "@/components/riso/chat-conversation"` · source: `components/riso/chat-conversation.tsx`

The transcript column: turns run down a paper strip with 18px gutters and 18px between turns, closed by a 3px
ink foot rule. It sticks to the newest turn while text streams in; scroll up and an ink "latest" tab (square,
30px, drum-2 plate 2px off register) is pinned to the bottom right. Give it a height (flex-1 min-h-0, h-[480px]).
  <ChatConversation className="flex-1">
    <ChatConversationContent>{messages.map((m) => <ChatMessage key={m.id} … />)}</ChatConversationContent>
    <ChatConversationScrollButton />
  </ChatConversation>

Shows while the reader is scrolled up. Icon-only by default; children make it a labelled ink tab ("New turns").

## Exports

`ChatConversation`, `ChatConversationContent`, `ChatConversationScrollButton`, `useChatConversation`

## Built on

[button](button.md)

Props not listed here: read the type annotations in the source file.
