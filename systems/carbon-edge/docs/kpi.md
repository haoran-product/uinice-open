# KPI

`import { … } from "@/components/carbon/kpi"` · source: `components/carbon/kpi.tsx`

Measured IBM Carbon v11 metric Tile: 0px sharp neutral layer surface with 1px structural border, 16px internal padding, 12px mono code-01 label, 32px/40px IBM Plex Light tabular figure (.ce-display .ce-num), and semantic Carbon delta.
All metric tiles remain on calm stepped neutral surfaces (zero full-bleed tinted fills); `tone="gold"` applies IBM Blue focal ink to the primary figure.
Usage: <Kpi label="Net cleared volume" value="$48.6M" delta="+6.4% vs prior window" trend="up"><Sparkline data={…} /></Kpi>

KpiGroup · architectural strip of Carbon metric tiles split by 1px hairline dividers.
Usage: <KpiGroup><Kpi label="Net cleared volume" value="$48.6M" delta="+6.4%" />…</KpiGroup>

## Exports

`Kpi`, `KpiGroup`

## Built on

[card](card.md)

## Used in templates

`templates/dashboard/page.tsx`, `templates/landing/page.tsx`

Props not listed here: read the type annotations in the source file.
