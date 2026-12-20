# KPI

`import { … } from "@/components/cyanotype/kpi"` · source: `components/cyanotype/kpi.tsx`

Architectural telemetry readout on an 8px .hb-board artboard: uppercase IBM Plex Mono .hb-coord label,
bold Space Grotesk tabular figure (.hb-num), and semantic channel delta line.
`trend` encodes good / bad direction: a refund rate climbing is `trend="down"`.
`tone="gold"` switches the tile to the deep Prussian blueprint hero plate (.hb-plate) with 28px cyan grid,
pure drafting-white ink, and luminous cyan (#7dd3fc) positive delta. Reserve it for one or two lead stats.
Usage: <Kpi label="Revenue" value="$128,400" delta="+12% vs last month" trend="up"><Sparkline data={…} /></Kpi>
Several in one strip: <KpiGroup> (below).

KpiGroup · several KPIs in one .hb-board drafting strip split by crisp 1px hairlines via grid gap
(no overlapping lines, no inset shadows, wraps cleanly).
Usage: <KpiGroup><Kpi label="Revenue" value="$128,400" delta="+12%" />…</KpiGroup>

## Exports

`Kpi`, `KpiGroup`

## Built on

[card](card.md)

## Used in templates

`templates/dashboard/page.tsx`, `templates/landing/page.tsx`

Props not listed here: read the type annotations in the source file.
