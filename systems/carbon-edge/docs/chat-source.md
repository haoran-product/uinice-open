# ChatSource

`import { … } from "@/components/carbon/chat-source"` · source: `components/carbon/chat-source.tsx`

Citations in Carbon Edge grammar: `chip` uses Carbon's 24px pill Tag shape (`.ce-tag`, one of the few rounded-full forms in Carbon)
with a crisp domain monogram and tabular index; `inline` renders a sharp 0px monospace `[n]` badge (`ce-meta`) in running text.
Hover or focus opens a 288px `.ce-float` card (`shadow-ce-float`, crowned with a 2px IBM Blue top border). ChatSources folds overflow past `max`.
  <ChatSources label="Sources">
    <ChatSource index={1} href="https://example.com/refunds" title="Refunds" snippet="Refunds take 5–10 days…" />
    …
  </ChatSources>
  …within 7 days<ChatSource variant="inline" index={1} href="…" title="Refunds" />.

## Exports

`ChatSource`, `ChatSources`

Props not listed here: read the type annotations in the source file.
