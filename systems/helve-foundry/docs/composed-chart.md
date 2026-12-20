# Composed Chart

`import { … } from "@/components/helve/composed-chart"` · source: `components/helve/composed-chart.tsx`

Combined square-cut (0px) bars and 1.75px mitered lines anchored on a 1px hairline baseline with --ha-hair
horizontal rules, IBM Plex Mono axes, and baseline x-axis tick marks. Muted bar series use --ha-well with
a 2px carbon-capped cadmium highlight; hover washes the active column in --ha-wash and opens ChartTooltip.
  <ComposedChart labels={months} yAxis series={[{ type: "bar", label: "Revenue", data: rev, muted: true },
    { type: "line", label: "Licenses", data: licenses, axis: "right" }, { type: "line", label: "Last year", data: prev, dashed: true, axis: "right" }]} />

## Exports

`ComposedChart`

## Built on

[chart-tooltip](chart-tooltip.md), [donut-chart](donut-chart.md), [line-chart](line-chart.md)

Props not listed here: read the type annotations in the source file.
