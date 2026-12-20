# Map

`import { … } from "@/components/carbon/map"` · source: `components/carbon/map.tsx`

72 × 32 dot-matrix world map rendered as a single SVG path on a flat Carbon surface (`--ce-rule-subtle` landmass dots).
Data markers carry Carbon chart/status hues (`chart-1`…`5`, `success`, `warning`, `destructive`) with optional reduced-motion-safe pulse.
Hovering or focusing a marker displays a high-contrast Carbon `.ce-notice-hc` tooltip (`rounded-none`, `shadow-ce-float`, tabular value).
  <Map markers={[{ id: "sg", lat: 1.35, lng: 103.8, label: "Singapore", value: "1,284 orders", color: 1, pulse: true }]} />

## Exports

`DotMap as Map`

Props not listed here: read the type annotations in the source file.
