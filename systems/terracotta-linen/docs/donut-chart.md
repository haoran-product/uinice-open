# Donut Chart

`import { … } from "@/components/terracotta/donut-chart"` · source: `components/terracotta/donut-chart.tsx`

Five-slice editorial donut ring over a warm-stone (`--tl-stone`) track with a tabular monospace center readout.
`ChartLegend` pairs 8px soft-square (`rounded-[2px]`) or 1.75px line swatches with secondary charcoal labels and tabular figures.
  <DonutChart segments={[{ label: "Annual", value: 628 }, …]} caption="readers" />

Applies the five-slice rule and resolves colours + percentages. Feed the result to ChartLegend too.

Editorial colour key with 2px-radius square swatches and tabular monospace values.

## Exports

`DonutChart`, `ChartLegend`, `donutSegments`, `chartColor`

## Used in templates

`templates/dashboard/page.tsx`

Props not listed here: read the type annotations in the source file.
