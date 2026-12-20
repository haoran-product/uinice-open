# Composed Chart

`import { … } from "@/components/riso/composed-chart"` · source: `components/riso/composed-chart.tsx`

Square-cut Risograph bars and crisp registration lines sharing one print frame with optional right axis.
Muted bars print in a 6px halftone screen and flip to solid drum-1 ink on the active column; axis labels stay 9px mono +20%.
<ComposedChart labels={months} yAxis series={[{ type: "bar", label: "Sheets", data: rev, muted: true }, { type: "line", label: "Runs", data: runs, axis: "right" }]} />

## Exports

`ComposedChart`

## Built on

[chart-tooltip](chart-tooltip.md), [donut-chart](donut-chart.md), [line-chart](line-chart.md)

Props not listed here: read the type annotations in the source file.
