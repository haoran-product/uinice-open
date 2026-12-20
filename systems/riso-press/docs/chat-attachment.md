# ChatAttachment

`import { … } from "@/components/riso/chat-attachment"` · source: `components/riso/chat-attachment.tsx`

A file pasted into the sheet like a clipping. chip = a 46px slip in a 2px ink frame: an ink block with the type
icon (or a thumbnail), the name in 11px mono and a 9px "PDF · 1.2 MB" data line; image = a 64px framed plate.
`progress` (0–100) prints a 4px drum-1 bar along the foot, `error` turns the frame and block destructive.
`onRemove` adds a square × tab. Wrap several in ChatAttachments (10px apart).
  <ChatAttachments>
    <ChatAttachment name="refunds-week-43.csv" size={48213} onRemove={() => …} />
    <ChatAttachment variant="image" name="receipt.png" src={url} />
    <ChatAttachment name="invoice.pdf" size={1260000} progress={42} />
  </ChatAttachments>

Picks the icon from the MIME type, then the extension.

48213 → "47 KB", 1260000 → "1.2 MB".

## Exports

`ChatAttachments`, `ChatAttachment`, `fileKind`, `formatBytes`

Props not listed here: read the type annotations in the source file.
