# Radial Chart

`import { … } from "@/components/sage/radial-chart"` · source: `components/sage/radial-chart.tsx`

Concentric botanical progress rings (`rings`) or a half-circle canopy gauge (`gauge`) on `--sb-leaf` tracks,
framing Outfit tabular center figures (`26px` gauge / `20px` rings) with 9px uppercase spec captions and a soft
`--sb-dew` botanical legend panel when `legend` is enabled.
  <RadialChart data={[{ label: "Hydration", value: 420, max: 600 }, { label: "Light", value: 24, max: 30 }]} value="78%" caption="of goal" legend />
  <RadialChart variant="gauge" data={[{ label: "Uptime", value: 99.2, max: 100 }]} value="99.2%" caption="uptime" />

## Exports

`RadialChart`

## Built on

[donut-chart](donut-chart.md)

Props not listed here: read the type annotations in the source file.
