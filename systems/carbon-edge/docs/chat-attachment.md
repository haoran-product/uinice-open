# ChatAttachment

`import { … } from "@/components/carbon/chat-attachment"` · source: `components/carbon/chat-attachment.tsx`

Sharp 0px Carbon file attachment tile (`48px` height `.ce-tile-raised` chip with 1px `--ce-rule` border, or `64px` square image tile).
Uploading renders a sharp 3px IBM Blue progress bar along the bottom edge; error switches to a Carbon Red tinted tile (`--ce-danger-tint`)
with a full 1px `border-destructive` perimeter frame. Remove button is a crisp 0px square with `.ce-focus`. Wrap several in ChatAttachments.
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
