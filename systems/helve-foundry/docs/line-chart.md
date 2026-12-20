# Line Chart

`import { … } from "@/components/helve/line-chart"` · source: `components/helve/line-chart.tsx`

Hand-written SVG Swiss technical plot anchored on a 1px hairline baseline with --ha-hair guides, 1.75px mitered
series strokes, IBM Plex Mono tick numerals + baseline notch marks, square 8px active vertex markers, and a
2px carbon-crowned ChartTooltip on pointer or keyboard scrub.
  <LineChart labels={days} series={[{ label: "This month", data }, { label: "Last month", data: prev, dashed: true }]} />

## Exports

`LineChart`, `chartDomain`

## Built on

[chart-tooltip](chart-tooltip.md), [donut-chart](donut-chart.md)

Props not listed here: read the type annotations in the source file.
