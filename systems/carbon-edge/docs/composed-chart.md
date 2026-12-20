# Composed Chart

`import { … } from "@/components/carbon/composed-chart"` · source: `components/carbon/composed-chart.tsx`

Dual-axis IBM Carbon bar-and-line plot: 0px sharp rectangular bars, 2px mitered strokes, square point markers, 1px --ce-rule gridlines, 12px IBM Plex Mono axes, and a 2px-blue-capped .ce-float ChartTooltip.
  <ComposedChart labels={months} yAxis series={[{ type: "bar", label: "Revenue", data: rev, muted: true },
    { type: "line", label: "Orders", data: orders, axis: "right" }]} />

## Exports

`ComposedChart`

## Built on

[chart-tooltip](chart-tooltip.md), [donut-chart](donut-chart.md), [line-chart](line-chart.md)

Props not listed here: read the type annotations in the source file.
