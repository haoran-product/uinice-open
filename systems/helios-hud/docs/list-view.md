# List View

`import { … } from "@/components/helios/list-view"` · source: `components/helios/list-view.tsx`

Telemetry row index inside a 1.5px bracketed frame (.hh-brackets) divided by 1px hairlines.
Each row is at least 34px (--hh-ctl), highlights with a surface-2 wash on hover, locks to .hh-selected when active,
and right-aligns trailing values in tabular Azeret Mono.
Usage: <ListView><ListItem leading={<Avatar>…</Avatar>} title="NODE-04" trailing="4.82 GBPS" /></ListView>

## Exports

`ListView`, `ListItem`

Props not listed here: read the type annotations in the source file.
