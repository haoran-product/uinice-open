# Chart Tooltip

`import { … } from "@/components/helios/chart-tooltip"` · source: `components/helios/chart-tooltip.tsx`

Scrubber readout card: popover fill, 1.5px frame, four corner ticks (.hh-brackets) and the hard overlay offset shadow; no clip-path.
The title is a mono uppercase header strip ("// 14:20 UTC") ruled off by a 1px line.
Each row is a 7px square key (or a 3px line / dashed key), a mono uppercase channel name, a dotted leader and a right-aligned tabular value.
`total` closes the list under a 1.5px rule in gold; `footer` prints as a micro mono note.
Usage: <ChartTooltip title="14:20" rows={[{ label: "CPU", value: "62%" }]} total="62%" />

## Exports

`ChartTooltip`, `ChartTooltipKey`

## Built on

[donut-chart](donut-chart.md)

Props not listed here: read the type annotations in the source file.
