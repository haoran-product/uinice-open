# Line Chart

`import { … } from "@/components/riso/line-chart"` · source: `components/riso/line-chart.tsx`

Crisp ink registration curves over 1px hairline rules and a 2px ink baseline.
Area series fill with a 5px SVG halftone dot screen instead of soft gradients; active points stamp square markers and open a .dr-overlay tooltip.
<LineChart labels={days} yAxis series={[{ label: "Current", data }, { label: "Prior", data: prev, dashed: true }]} />

Shared axis domain rounded to clean tick intervals. Exported for ComposedChart and RadarChart.

## Exports

`LineChart`, `chartDomain`

## Built on

[chart-tooltip](chart-tooltip.md), [donut-chart](donut-chart.md)

Props not listed here: read the type annotations in the source file.
