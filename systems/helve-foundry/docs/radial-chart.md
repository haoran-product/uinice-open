# Radial Chart

`import { … } from "@/components/helve/radial-chart"` · source: `components/helve/radial-chart.tsx`

Flat butt-capped Swiss calibration rings on --ha-well tracks framed by 1px hairline guide circles, with
tight Archivo bold center readouts (.ha-display) and  IBM Plex Mono captions (.ha-meta).
  <RadialChart data={[{ label: "Move", value: 420, max: 600 }, { label: "Exercise", value: 24, max: 30 }]} value="78%" caption="of goal" legend />
  <RadialChart variant="gauge" data={[{ label: "Uptime", value: 99.2, max: 100 }]} value="99.2%" caption="uptime" />

## Exports

`RadialChart`

## Built on

[donut-chart](donut-chart.md)

Props not listed here: read the type annotations in the source file.
