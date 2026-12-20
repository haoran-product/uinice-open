# Composed Chart

`import { … } from "@/components/terracotta/composed-chart"` · source: `components/terracotta/composed-chart.tsx`

Dual-axis editorial chart pairing 4px-top warm-parchment 0.5px-hairline bars (active bar in solid `--chart-1` terracotta)
with 1.75px line overlays, 0.5px dashed charcoal gridlines, 12px monospace axes, and a hairline ChartTooltip.
  <ComposedChart labels={months} yAxis series={[{ type: "bar", label: "Revenue", data: rev, muted: true },
    { type: "line", label: "Completion", data: completion, axis: "right" }]} />

## Exports

`ComposedChart`

## Built on

[chart-tooltip](chart-tooltip.md), [donut-chart](donut-chart.md), [line-chart](line-chart.md)

Props not listed here: read the type annotations in the source file.
