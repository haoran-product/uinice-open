# TrendChip

`import { … } from "@/components/sage/trend-chip"` · source: `components/sage/trend-chip.tsx`

Measured 21px botanical pill (`h-[21px] rounded-[12px] px-[8px]`, from Sage Botanica's botanical spec rating capsules):
solid success sage fill for positive deltas, solid crimson fill for negative deltas, and sage-leaf wash for flat.
`invert` swaps good/bad polarity for metrics where down is better.
  <TrendChip value={12} />  <TrendChip value={-0.4} />  <TrendChip value="$1.2k" direction="up" />

## Exports

`TrendChip`, `type TrendDirection`

Props not listed here: read the type annotations in the source file.
