# Number Value

`import { … } from "@/components/sage/number-value"` · source: `components/sage/number-value.tsx`

Sage Botanica botanical numeral formatted via `Intl.NumberFormat` in Outfit display (`font-sb-display tabular-nums`).
Currency, percent, compact, and unit glyphs step down to quiet `--sb-mist` sans marks while decimal fractions
settle into `.sb-cents` (`55%` opacity), matching Sage Botanica's `$99.90` price hierarchy. Supports reduced-motion-safe count-up.
  <NumberValue value={128400} format="currency" currency="USD" animate />
  <NumberValue value={0.124} format="percent" signDisplay="exceptZero" />

## Exports

`NumberValue`

Props not listed here: read the type annotations in the source file.
