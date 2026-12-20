# TrendChip

`import { … } from "@/components/carbon/trend-chip"` · source: `components/carbon/trend-chip.tsx`

Measured IBM Carbon v11 24px pill delta tag (.ce-tag): Carbon Green tag for positive trends, Carbon Red tag for negative, Cool Gray for flat, paired with tabular mono figures.
`invert` swaps good/bad semantics for metrics where lower is better (refund rate, churn).
  <TrendChip value={12} />  <TrendChip value={-0.4} />  <TrendChip value="$1.2k" direction="up" />

## Exports

`TrendChip`, `type TrendDirection`

Props not listed here: read the type annotations in the source file.
