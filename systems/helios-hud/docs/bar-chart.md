# Bar Chart

`import { … } from "@/components/helios/bar-chart"` · source: `components/helios/bar-chart.tsx`

Telemetry column meter inside a 1.5px bracketed frame (.hh-brackets + .hh-rail-top) with a mono header strip,
1px dashed gridlines, sharp 0px-radius columns with LED top caps, tabular Azeret Mono axis ticks, and a readout footer.
Single series highlights the current column in chart-1; stacked bars layer chart-1…5 bottom up.
Usage: <BarChart data={[{ label: "Mon", value: 40 }, …]} height={120} />

## Exports

`BarChart`

## Built on

[donut-chart](donut-chart.md)

Props not listed here: read the type annotations in the source file.
