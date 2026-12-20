# Radar Chart

`import { … } from "@/components/cyanotype/radar-chart"` · source: `components/cyanotype/radar-chart.tsx`

Blueprint polar vector plot framed inside a dashed .hb-zone drafting grid with 0.5px dashed rings and spokes,
10px IBM Plex Mono axis coordinates, hollow vertex rings, and an .hb-overlay ChartTooltip on hover or arrow-key focus.
  <RadarChart axes={["Speed", "Price", "Support", "Docs", "Uptime"]} series={[{ label: "Us", data: [8, 6, 9, 7, 9] }, { label: "Them", data: [6, 8, 5, 6, 7], dashed: true }]} />

## Exports

`RadarChart`

## Built on

[chart-tooltip](chart-tooltip.md), [donut-chart](donut-chart.md), [line-chart](line-chart.md)

Props not listed here: read the type annotations in the source file.
