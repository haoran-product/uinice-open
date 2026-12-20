# Donut Chart

`import { … } from "@/components/riso/donut-chart"` · source: `components/riso/donut-chart.tsx`

Flat-cut spot-ink ring in chart-1…5 order (6th+ merges into "Other") framed by 1px ink hairlines,
with a condensed Antonio centre figure and 9px mono caption. ChartLegend pairs square ink chips with tabular counts.
<DonutChart segments={[{ label: "Carmine", value: 526 }, { label: "Blue", value: 310 }]} caption="sheets" />

Applies the five-slice rule and resolves spot-ink colours + percentages for DonutChart and ChartLegend.

ChartLegend: spot-ink colour key in 9px mono +20% caps with square ink chips and tabular right counts.

## Exports

`DonutChart`, `ChartLegend`, `donutSegments`, `chartColor`

Props not listed here: read the type annotations in the source file.
