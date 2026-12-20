# ChatSource

`import { … } from "@/components/citron/chat-source"` · source: `components/citron/chat-source.tsx`

Neo-brutal citation blocks: chip = 30px 5px-radius bordered block (`cb-frame`) with a 2px offset
shadow, square monogram tile, domain, and mono index; inline = 18×18px square citron-yellow
citation tag; hover/focus opens a `cb-overlay` preview popover with 4px solid black shadow.
  <ChatSources label="Sources">
    <ChatSource index={1} href="https://example.com/refunds" title="Refunds" snippet="Refunds take 5–10 days…" />
  </ChatSources>
  …within 7 days<ChatSource variant="inline" index={1} href="…" title="Refunds" />.

## Exports

`ChatSource`, `ChatSources`

Props not listed here: read the type annotations in the source file.
