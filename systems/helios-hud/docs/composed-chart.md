# Composed Chart

`import { … } from "@/components/helios/composed-chart"` · source: `components/helios/composed-chart.tsx`

Dual-axis bar + signal line telemetry monitor framed in a 1.5px bracketed bezel (.hh-brackets + .hh-rail-top)
with a `// DUAL-BUS` telemetry header showing L/R axis bounds, scanline plot bay (.hh-scan), 1px dashed
gridlines, 0px LED-capped columns, miter-joined signal traces with SVG square vertex markers, X-axis ruler ticks,
and a 3-cell HUD readout strip along the bottom.
Usage: <ComposedChart labels={months} yAxis series={[{ type: "bar", label: "Revenue", data: rev, muted: true }, { type: "line", label: "Orders", data: orders, axis: "right" }]} />

## Exports

`ComposedChart`

## Built on

[chart-tooltip](chart-tooltip.md), [donut-chart](donut-chart.md), [line-chart](line-chart.md)

Props not listed here: read the type annotations in the source file.
