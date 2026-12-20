# KPI

`import { … } from "@/components/terracotta/kpi"` · source: `components/terracotta/kpi.tsx`

Flat zero-shadow 10px .tl-frame metric tile (20px padding, 0.5px 15%-ink hairline) displaying a 12px sentence-case
label, 28px / 1.1 semibold tabular value, and semantic delta line. All KPI tiles sit on flat neutral editorial paper (`bg-card`, zero solid-colored stat fills). KpiGroup joins tiles with 0.5px hairlines.

KpiGroup · joins multiple KPIs inside one 10px .tl-frame container divided by 0.5px translucent-ink hairlines.

## Exports

`Kpi`, `KpiGroup`

## Built on

[card](card.md)

## Used in templates

`templates/dashboard/page.tsx`, `templates/landing/page.tsx`

Props not listed here: read the type annotations in the source file.
