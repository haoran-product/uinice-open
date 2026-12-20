# ChatAttachment

`import { … } from "@/components/terracotta/chat-attachment"` · source: `components/terracotta/chat-attachment.tsx`

Composer and message file tiles built on 10px-radius 0.5px-hairline frames (`.tl-frame`) with 6px-squircle linen
file icons, tabular monospace byte sizes, semantic danger borders on failure, and a 3px stone-to-terracotta upload rail.
  <ChatAttachments>
    <ChatAttachment name="issue-42-footnotes.csv" size={48213} onRemove={() => …} />
    <ChatAttachment variant="image" name="receipt.png" src={url} />
    <ChatAttachment name="invoice.pdf" size={1260000} progress={42} />
  </ChatAttachments>

Picks the icon from the MIME type, then the extension.

48213 → "47 KB", 1260000 → "1.2 MB".

## Exports

`ChatAttachments`, `ChatAttachment`, `fileKind`, `formatBytes`

## Used in templates

`templates/assistant/page.tsx`

Props not listed here: read the type annotations in the source file.
