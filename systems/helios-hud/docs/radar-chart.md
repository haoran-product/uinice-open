# Radar Chart

`import { … } from "@/components/helios/radar-chart"` · source: `components/helios/radar-chart.tsx`

Tactical spider reticle inside a 1.5px bracketed scanline bezel (.hh-brackets + .hh-rail-top + .hh-scan)
with a live axis header, corner azimuth coordinates, dashed reticle rings, miter-joined polygons,
square vertex markers (<rect>), uppercase Azeret Mono axis labels, and a bottom series readout strip.
Usage: <RadarChart axes={["Speed", "Price", "Support", "Docs", "Uptime"]} series={[{ label: "Us", data: [8, 6, 9, 7, 9] }]} />

## Exports

`RadarChart`

## Built on

[chart-tooltip](chart-tooltip.md), [donut-chart](donut-chart.md), [line-chart](line-chart.md)

Props not listed here: read the type annotations in the source file.
