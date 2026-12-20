# Radial Chart

`import { … } from "@/components/cyanotype/radial-chart"` · source: `components/cyanotype/radial-chart.tsx`

Blueprint concentric telemetry rings or half-arc drafting gauge over recessed --hb-well-deep tracks,
framed with 0.5px dashed outer calibration arcs, bold Space Grotesk tabular center figures (.hb-num),
and uppercase IBM Plex Mono coordinate captions (.hb-coord).
  <RadialChart data={[{ label: "Move", value: 420, max: 600 }, { label: "Exercise", value: 24, max: 30 }]} value="78%" caption="of goal" legend />
  <RadialChart variant="gauge" data={[{ label: "Uptime", value: 99.2, max: 100 }]} value="99.2%" caption="uptime" />

## Exports

`RadialChart`

## Built on

[donut-chart](donut-chart.md)

Props not listed here: read the type annotations in the source file.
