# ChatSource

`import { … } from "@/components/riso/chat-source"` · source: `components/riso/chat-source.tsx`

Citations set as footnotes. chip = a 1.5px line tag (30px) with a drum-2 index figure, a ringed letter mark and
the domain in 10px mono; inline = a raised drum-1 mono footnote figure in the text. Hover / focus prints a
slip (2px ink frame, drum-2 plate 3px off register): ink stat band with the domain, title, snippet, URL folio.
ChatSources leads with a 9px mono label and folds everything past `max` into a "+3 more" line tag.
  <ChatSources label="Sources">
    <ChatSource index={1} href="https://example.com/refunds" title="Refunds" snippet="Refunds take 5–10 days…" />
    …
  </ChatSources>
  …within 7 days<ChatSource variant="inline" index={1} href="…" title="Refunds" />.

## Exports

`ChatSource`, `ChatSources`

Props not listed here: read the type annotations in the source file.
