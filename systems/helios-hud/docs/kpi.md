# KPI

`import { … } from "@/components/helios/kpi"` · source: `components/helios/kpi.tsx`

Relic 270×140 telemetry readout tile: 1.5px frame with corner brackets (.hh-brackets, or .hh-gold when tone="gold"),
20px Relic tile padding (--hh-pad-tile), 10.5px mono uppercase label paired with a 7px square status dot (.hh-dot),
36px (text-hh-metric) tabular Chakra Petch readout, and a 1px hairline delta footer.
KpiGroup joins multiple tiles into a single hairline-divided bracketed matrix.
Usage: <Kpi label="TRANSFER BITRATE" value="4.82" delta="Δ +18%" trend="up" tone="gold" />

## Exports

`Kpi`, `KpiGroup`

## Used in templates

`templates/dashboard/page.tsx`, `templates/landing/page.tsx`

Props not listed here: read the type annotations in the source file.
