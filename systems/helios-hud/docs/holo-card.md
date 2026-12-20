# HoloCard

`import { … } from "@/components/helios/holo-card"` · source: `components/helios/holo-card.tsx`

Targeting card: a 1.5px-framed panel with four corner brackets and TR+BL 9px chamfers that tilts toward the pointer.
While the pointer is over it, a 1px cyan crosshair tracks the pointer, 1px scanlines fade in, and a mono readout
in the top-right corner shows the lock position (X 062 · Y 031). The sheen is the foreground at a few percent, never a rainbow.
Padding is the 20px tile pad; set your own with className. `sheen={false}` keeps the tilt and drops crosshair, scanlines and readout.
Still under `prefers-reduced-motion` (no tilt, no crosshair) and for touch.
  <HoloCard className="w-72"><b>Pro member</b><span className="font-hh-mono tabular-nums">MM-0042</span></HoloCard>

## Exports

`HoloCard`

Props not listed here: read the type annotations in the source file.
