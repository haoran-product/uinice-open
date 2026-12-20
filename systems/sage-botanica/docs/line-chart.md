# Line Chart

`import { … } from "@/components/sage/line-chart"` · source: `components/sage/line-chart.tsx`

Hand-written botanical SVG line plot over dashed `--sb-vein` gridlines with 10px uppercase Outfit ticks,
`--sb-stem` crosshair, and a leaf-cut canopy tooltip (`rounded-[14px] rounded-bl-[24px] shadow-sb-canopy`).
Hover or focus + arrow keys inspect each point.
Usage: <LineChart labels={days} series={[{ label: "This month", data }, { label: "Last month", data: prev, dashed: true }]} />

Shared scale rounded to nice ticks. Exported for custom charts.

## Exports

`LineChart`, `chartDomain`

## Built on

[donut-chart](donut-chart.md)

Props not listed here: read the type annotations in the source file.
