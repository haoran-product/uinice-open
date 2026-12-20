# Map

`import { … } from "@/components/helios/map"` · source: `components/helios/map.tsx`

Tactical sector matrix world map inside a dashed viewport frame (.hh-viewport-frame + .hh-scan) with a top
mono coordinate bar. Renders square land cells (no circular dots), square crosshair target reticles, and an
unclipped bracketed popover tooltip on hover/focus.
Usage: <Map markers={[{ id: "sg", lat: 1.35, lng: 103.8, label: "Singapore", value: "1,284 orders", color: 1, pulse: true }]} />

## Exports

`DotMap as Map`

Props not listed here: read the type annotations in the source file.
