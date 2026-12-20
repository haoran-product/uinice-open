# Table

`import { … } from "@/components/cyanotype/data-table"` · source: `components/cyanotype/data-table.tsx`

Blueprint engineering ledger: 0.5px architectural row hairlines (--hb-hair), recessed .hb-well header band
with 10px uppercase IBM Plex Mono .hb-coord column labels, 42px rows (--hb-h-ctl), and .hb-selected row tint.
Cells take `mono` (IBM Plex Mono tabular figures) and `numeric` (right-aligned).
Usage: <Table><TableHeader><TableRow><TableHead>Order</TableHead><TableHead numeric>Amount</TableHead></TableRow></TableHeader>…</Table>

## Exports

`Table`, `TableHeader`, `TableBody`, `TableFooter`, `TableHead`, `TableRow`, `TableCell`, `TableCaption`

## Used in templates

`templates/dashboard/page.tsx`, `templates/landing/page.tsx`

Props not listed here: read the type annotations in the source file.
