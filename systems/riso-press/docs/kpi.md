# KPI

`import { … } from "@/components/riso/kpi"` · source: `components/riso/kpi.tsx`

A stat set like a moment card: mono 9px +18% kicker with a 7px dot, Antonio numeral (40 → 56px) with a 2px blue ghost,
and the delta as a 24×2 lead-rule sub-stat. `tone="gold"` prints it reversed in an ink stat band with a 3px drum-1 top rule.
<KpiGroup><Kpi label="Prints run" value="1,204" delta="+12% this week" /></KpiGroup>

## Exports

`Kpi`, `KpiGroup`

## Used in templates

`templates/dashboard/page.tsx`

Props not listed here: read the type annotations in the source file.
