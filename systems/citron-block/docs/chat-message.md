# ChatMessage

`import { … } from "@/components/citron/chat-message"` · source: `components/citron/chat-message.tsx`

Neo-brutal 5px-radius bordered message blocks with 4px solid black shadow: user bubbles fill
citron yellow (`bg-primary text-primary-foreground`) on the right; assistant bubbles sit on
crisp white card surfaces on the left, both capped at 88% width with 12×10px measured padding.
  <ChatMessage from="user">Why did refunds go up?</ChatMessage>
  <ChatMessage from="assistant" actions={<ChatMessageAction label="Copy"><CopyIcon /></ChatMessageAction>}>…</ChatMessage>

Icon-only action under a message. `label` becomes the accessible name and the hover title.

## Exports

`ChatMessage`, `ChatMessageActions`, `ChatMessageAction`

## Built on

[button](button.md)

## Used in templates

`templates/assistant/page.tsx`, `templates/landing/page.tsx`

Props not listed here: read the type annotations in the source file.
