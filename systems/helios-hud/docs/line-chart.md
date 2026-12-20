# Line Chart

`import { … } from "@/components/helios/line-chart"` · source: `components/helios/line-chart.tsx`

Telemetry signal oscilloscope inside a 1.5px bracketed HUD frame (.hh-brackets + .hh-rail-top) with a live channel header,
1px dashed horizontal gridlines, miter-joined signal paths, cyan dashed crosshair cursor, square active vertices,
unclipped bracketed popover tooltip, and a 3-cell min/max/latest readout strip.
Usage: <LineChart labels={days} series={[{ label: "This month", data }, { label: "Last month", data: prev, dashed: true }]} />

## Exports

`LineChart`, `chartDomain`

## Built on

[donut-chart](donut-chart.md)

Props not listed here: read the type annotations in the source file.
