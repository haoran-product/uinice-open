# ChatConversation

`import { … } from "@/components/helios/chat-conversation"` · source: `components/helios/chat-conversation.tsx`

Tactical comms terminal viewport inside a 1.5px bracketed bezel (.hh-brackets, .hh-rail-top) with a 24px
`// COMMS FEED` status bar, hairline-ruled transmissions, and live pin readout (`[LOCKED]` / `[DETACHED]`).
Pins to the latest entry while streaming; scrolling up reveals a sharp single-chamfered (.hh-raised) jump key.
Usage: <ChatConversation className="flex-1"><ChatConversationContent>…</ChatConversationContent><ChatConversationScrollButton /></ChatConversation>

## Exports

`ChatConversation`, `ChatConversationContent`, `ChatConversationScrollButton`, `useChatConversation`

## Built on

[button](button.md)

Props not listed here: read the type annotations in the source file.
