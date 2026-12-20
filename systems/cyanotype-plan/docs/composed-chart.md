# Composed Chart

`import { … } from "@/components/cyanotype/composed-chart"` · source: `components/cyanotype/composed-chart.tsx`

Blueprint dual-axis bar + line drafting diagram: 4px top-radius columns, 2px technical lines with hollow
active rings, 0.5px dashed horizontal guide rails over a subtle coordinate grid, 10px IBM Plex Mono ticks,
and an .hb-overlay coordinate tooltip.
  <ComposedChart labels={months} yAxis series={[{ type: "bar", label: "Revenue", data: rev, muted: true },
    { type: "line", label: "Revisions", data: orders, axis: "right" }]} />

## Exports

`ComposedChart`

## Built on

[chart-tooltip](chart-tooltip.md), [donut-chart](donut-chart.md), [line-chart](line-chart.md)

Props not listed here: read the type annotations in the source file.
