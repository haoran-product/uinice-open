# DropZone

`import { … } from "@/components/helios/drop-zone"` · source: `components/helios/drop-zone.tsx`

Tactical payload intake bay: 4-corner dashed viewport frame (.hh-viewport-frame) over 24px coordinate grid (.hh-hud-grid),
36px framed square icon chip, Chakra Petch uppercase intake heading, and mono // payload spec line.
Drag-active locks the perimeter to primary gold with a warm soft wash; rejected payloads turn crimson.
Usage: <DropZone accept=".csv,.json" maxSize={5_000_000} onFiles={ingest} />

## Exports

`DropZone`, `type DropZoneRejection`

Props not listed here: read the type annotations in the source file.
