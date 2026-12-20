# ChatAttachment

`import { … } from "@/components/citron/chat-attachment"` · source: `components/citron/chat-attachment.tsx`

Calibrated to Citron Block's attachment spec: chip = 56px tall 2px-bordered block (`cb-block`) with a
40×40px bordered media tile, bold title, tabular mono meta line, and 4px citron upload bar;
image = 68×68px bordered block tile with solid black remove square on hover.
  <ChatAttachments>
    <ChatAttachment name="refunds-week-43.csv" size={48213} onRemove={() => …} />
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
