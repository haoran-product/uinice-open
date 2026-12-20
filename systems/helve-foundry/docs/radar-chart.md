# Radar Chart

`import { … } from "@/components/helve/radar-chart"` · source: `components/helve/radar-chart.tsx`

Technical Swiss polygon web framed by a 1.25px carbon outer boundary, --ha-hair concentric guides, mitered
chart-1…5 series polygons, square-cut vertex markers, and IBM Plex Mono axis heads that emphasize
active labels with crisp foreground weight.
  <RadarChart axes={["Speed", "Price", "Support", "Docs", "Uptime"]} series={[{ label: "Us", data: [8, 6, 9, 7, 9] }, { label: "Them", data: [6, 8, 5, 6, 7], dashed: true }]} />

## Exports

`RadarChart`

## Built on

[chart-tooltip](chart-tooltip.md), [donut-chart](donut-chart.md), [line-chart](line-chart.md)

Props not listed here: read the type annotations in the source file.
