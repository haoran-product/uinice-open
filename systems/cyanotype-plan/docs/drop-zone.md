# DropZone

`import { … } from "@/components/cyanotype/drop-zone"` · source: `components/cyanotype/drop-zone.tsx`

Blueprint dashed intake schematic (.hb-zone + 28px .hb-grid coordinate backdrop, 5px radius, 28px padding
matching .fig Image placeholder) with a 36px circular .hb-indicator icon disc and .hb-key-chip spec badge.
Dragging locks a solid primary perimeter and .hb-selected cyan wash.
  <DropZone accept="image/png,application/pdf" maxSize={10 * 1024 * 1024} onFiles={(files) => upload(files)} />

## Exports

`DropZone`, `type DropZoneRejection`

Props not listed here: read the type annotations in the source file.
