# Donut Chart

`import { … } from "@/components/sage/donut-chart"` · source: `components/sage/donut-chart.tsx`

Botanical ring chart on a `--sb-leaf` sage-wash track with a soft `--sb-dew` center medallion, Outfit 17px
center figure, and 9px uppercase spec caption. Paired with `ChartLegend` using 10×10px rounded-squircle swatches
and sage-wash value pills.
Usage: <DonutChart segments={[{ label: "Lifetime", value: 526 }, …]} caption="orders" />

Applies the five-slice rule and resolves colours + percentages. Feed the result to ChartLegend too.

ChartLegend: botanical colour key with 10×10px squircle swatches and Outfit tabular value readouts.

## Exports

`DonutChart`, `ChartLegend`, `donutSegments`, `chartColor`

## Used in templates

`templates/dashboard/page.tsx`

Props not listed here: read the type annotations in the source file.
