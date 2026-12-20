# ChatMessage

`import { … } from "@/components/carbon/chat-message"` · source: `components/carbon/chat-message.tsx`

Sharp 0px Carbon conversation blocks (zero corner tucking, zero bubble radius):
`from="user"` aligns right on `--ce-brand-tint` with a 3px right IBM Blue rail (`border-r-[3px] border-r-(--ce-brand)`);
`from="assistant"` aligns left on `.ce-tile` (`--ce-layer-01`) with a 1px `--ce-rule` hairline frame.
Body uses 14px/20px IBM Plex Sans (`tracking-[0.16px]`) inside `p-4`; `actions` renders a crisp row of 0px icon actions below.
  <ChatMessage from="user">Why did refunds go up?</ChatMessage>
  <ChatMessage from="assistant" actions={<ChatMessageAction label="Copy"><CopyIcon /></ChatMessageAction>}>…</ChatMessage>

Sharp 0px icon-only action under a message. `label` becomes the accessible name and the hover title.

## Exports

`ChatMessage`, `ChatMessageActions`, `ChatMessageAction`

## Built on

[button](button.md)

## Used in templates

`templates/assistant/page.tsx`, `templates/landing/page.tsx`

Props not listed here: read the type annotations in the source file.
