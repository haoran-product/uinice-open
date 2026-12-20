# Chart Tooltip

`import { … } from "@/components/cyanotype/chart-tooltip"` · source: `components/cyanotype/chart-tooltip.tsx`

Blueprint coordinate telemetry readout (.hb-overlay + 2px primary top channel bar):
uppercase 10px mono title over a 0.5px hairline, bordered colour markers + tabular IBM Plex Mono figures,
and an optional ruled total row.
  <ChartTooltip title="Mar 14" rows={[{ label: "Revenue", value: "$12.4k" }]} total="$22.2k" />

## Exports

`ChartTooltip`, `ChartTooltipKey`

## Built on

[donut-chart](donut-chart.md)

Props not listed here: read the type annotations in the source file.
