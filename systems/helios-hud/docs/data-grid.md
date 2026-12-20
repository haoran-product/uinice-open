# DataGrid

`import { … } from "@/components/helios/data-grid"` · source: `components/helios/data-grid.tsx`

Telemetry ledger grid built on Table: 1.5px bracketed frame (.hh-brackets), sortable Azeret Mono headers,
square Checkbox row selection (.hh-selected full gold frame + amber wash), 34px body rows, and a mono readout pagination bar.
Usage: <DataGrid columns={[{ id: "id", header: "Order", accessor: (o) => o.id, mono: true, sortable: true }]} rows={rows} getRowId={(o) => o.id} selectable pageSize={10} />

## Exports

`DataGrid`

## Built on

[checkbox](checkbox.md), [data-table](data-table.md), [pagination](pagination.md)

Props not listed here: read the type annotations in the source file.
