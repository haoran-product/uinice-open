# ChatAttachment

`import { … } from "@/components/helios/chat-attachment"` · source: `components/helios/chat-attachment.tsx`

Tactical payload chip or square image bay attached to a comms log or command line.
chip = 1.5px bracketed frame (.hh-brackets) with cyan-tinted 1px-ruled icon cell,
Azeret Mono filename + status readout (`[RDY]` / `[TX]` / `[ERR]`), and LED transfer strip.
image = 64px bracketed frame (.hh-brackets, .hh-rail-top) with corner status badge.
Usage: <ChatAttachments><ChatAttachment name="ring0.csv" size={48213} onRemove={() => …} /></ChatAttachments>

## Exports

`ChatAttachments`, `ChatAttachment`, `fileKind`, `formatBytes`

Props not listed here: read the type annotations in the source file.
