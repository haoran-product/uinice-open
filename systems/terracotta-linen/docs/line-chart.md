# Line Chart

`import { … } from "@/components/terracotta/line-chart"` · source: `components/terracotta/line-chart.tsx`

Crisp 1.75px SVG strokes over 0.5px dashed warm-charcoal hairlines, paired with 12px monospace tabular axes,
a 0.5px vertical hover crosshair, double-ring keyboard focus, and a 10px-radius floating hairline tooltip.
  <LineChart labels={days} series={[{ label: "This month", data }, { label: "Last month", data: prev, dashed: true }]} />

Shared scale rounded to nice ticks; exported for custom charts.

## Exports

`LineChart`, `chartDomain`

## Built on

[donut-chart](donut-chart.md)

Props not listed here: read the type annotations in the source file.
