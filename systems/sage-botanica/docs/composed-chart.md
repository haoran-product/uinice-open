# Composed Chart

`import { … } from "@/components/sage/composed-chart"` · source: `components/sage/composed-chart.tsx`

Dual-axis botanical plot seated on a soft `--sb-dew` leaf-cut stage (`rounded-[14px] rounded-bl-[24px]`):
borderless `10px`-top `--sb-scoop` bars (`--chart-1` on the active column), curved-cap SVG lines over dashed
`--sb-vein` guides, Outfit uppercase ticks, `--sb-leaf` active column bay, and a leaf-cut canopy `ChartTooltip`.
  <ComposedChart labels={months} yAxis series={[{ type: "bar", label: "Revenue", data: rev, muted: true },
    { type: "line", label: "Orders", data: orders, axis: "right" }]} />

## Exports

`ComposedChart`

## Built on

[chart-tooltip](chart-tooltip.md), [donut-chart](donut-chart.md), [line-chart](line-chart.md)

Props not listed here: read the type annotations in the source file.
