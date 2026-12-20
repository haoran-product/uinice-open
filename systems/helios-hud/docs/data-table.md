# Table

`import { … } from "@/components/helios/data-table"` · source: `components/helios/data-table.tsx`

A telemetry ledger inside a 1.5px frame with corner brackets (.hh-brackets). No zebra, no rounded shell.
Header row: Azeret Mono 8.5px caps on the slate surface, closed by a 1.5px rule. Body rows are 34px, 13px Archivo,
split by 1px hair rules; hover adds a surface-2 wash, selected rows (data-state="selected") lock with the full gold
frame + soft wash (.hh-selected). `numeric` right-aligns a column in tabular Azeret Mono; `mono` sets mono only.
Footer is a mono strip above a 1.5px rule; the caption is a `//` mono line under the frame.
Usage: <Table><TableHeader><TableRow><TableHead>Node</TableHead><TableHead numeric>Load</TableHead></TableRow></TableHeader>…</Table>

## Exports

`Table`, `TableHeader`, `TableBody`, `TableFooter`, `TableHead`, `TableRow`, `TableCell`, `TableCaption`

## Used in templates

`templates/dashboard/page.tsx`

Props not listed here: read the type annotations in the source file.
