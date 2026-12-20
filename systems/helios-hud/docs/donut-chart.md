# Donut Chart

`import { … } from "@/components/helios/donut-chart"` · source: `components/helios/donut-chart.tsx`

Telemetry ring instrument framed in a 1.5px bracketed bezel (.hh-brackets + .hh-rail-top) with a mono channel header,
cardinal reticle ticks, butt-capped chart-1…5 segments (6th+ merged into Other), and a Chakra Petch tabular center readout.
ChartLegend lists channels in uppercase Azeret Mono with 7px square swatches (.hh-dot) and right-aligned tabular figures.
Usage: <DonutChart segments={[{ label: "Lifetime", value: 526 }, …]} caption="orders" />

## Exports

`DonutChart`, `ChartLegend`, `donutSegments`, `chartColor`

Props not listed here: read the type annotations in the source file.
