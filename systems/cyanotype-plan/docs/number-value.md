# Number Value

`import { … } from "@/components/cyanotype/number-value"` · source: `components/cyanotype/number-value.tsx`

Architectural blueprint telemetry readout formatted via Intl.NumberFormat: integer figures set in tabular
Space Grotesk (.hb-num), fractional decimals dimmed via .hb-cents, and currency/unit/percent symbols stepped
into IBM Plex Mono. Supports reduced-motion-safe count-up animation.
  <NumberValue value={128400} format="currency" currency="USD" animate />
  <NumberValue value={0.124} format="percent" signDisplay="exceptZero" mono />

## Exports

`NumberValue`

Props not listed here: read the type annotations in the source file.
