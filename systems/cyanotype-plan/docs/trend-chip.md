# TrendChip

`import { … } from "@/components/cyanotype/trend-chip"` · source: `components/cyanotype/trend-chip.tsx`

23px blueprint telemetry key chip (.hb-key-chip, 6px radius --hb-r-node) in IBM Plex Mono with directional
triangle marker: solid semantic border for positive/negative shifts, dashed border for flat telemetry.
`invert` flips semantics for metrics where down is good (refund rate, churn).
  <TrendChip value={12} />  <TrendChip value={-0.4} />  <TrendChip value="$1.2k" direction="up" />

## Exports

`TrendChip`, `type TrendDirection`

Props not listed here: read the type annotations in the source file.
