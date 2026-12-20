# Number Value

`import { … } from "@/components/helios/number-value"` · source: `components/helios/number-value.tsx`

Telemetry figure readout in tabular Azeret Mono: splits Intl.NumberFormat parts so fractional decimals
render dimmed via .hh-cents, currency/unit/percent symbols step down in muted uppercase micro tracking,
and animated count-ups lock smoothly (respecting prefers-reduced-motion).
Usage: <NumberValue value={128400} format="currency" currency="USD" animate />

## Exports

`NumberValue`

Props not listed here: read the type annotations in the source file.
