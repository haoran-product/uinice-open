# Line Chart

`import { … } from "@/components/cyanotype/line-chart"` · source: `components/cyanotype/line-chart.tsx`

Blueprint SVG coordinate plot with 28px drafting grid backdrop (.hb-grid), 0.5px dashed horizontal guide rails,
2px technical strokes, hollow-center active rings, 10px uppercase IBM Plex Mono ticks (.hb-coord), and an
.hb-overlay floating readout on hover or arrow-key focus.
Usage: <LineChart labels={days} series={[{ label: "This month", data }, { label: "Last month", data: prev, dashed: true }]} />

Shared scale rounded to nice ticks. Exported for custom charts.

## Exports

`LineChart`, `chartDomain`

## Built on

[donut-chart](donut-chart.md)

Props not listed here: read the type annotations in the source file.
