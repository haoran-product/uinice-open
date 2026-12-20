# Number Value

`import { … } from "@/components/helve/number-value"` · source: `components/helve/number-value.tsx`

Swiss ledger figure formatted with Intl.NumberFormat.formatToParts: integer digits align in .ha-num tabular
columns, fractional digits drop into .ha-cents muted mono, and currency/percent/unit symbols print in raised
 IBM Plex Mono. Optional count-up respects prefers-reduced-motion.
  <NumberValue value={128400} format="currency" currency="USD" animate />

## Exports

`NumberValue`

Props not listed here: read the type annotations in the source file.
