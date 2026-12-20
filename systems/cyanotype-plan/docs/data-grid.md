# DataGrid

`import { … } from "@/components/cyanotype/data-grid"` · source: `components/cyanotype/data-grid.tsx`

Blueprint specification ledger (.hb-board): sticky mono .hb-coord headers, sortable buttons, 2px-radius
checkboxes, dashed .hb-zone empty state, and a 0.5px-ruled tabular pagination footer.
  <DataGrid columns={cols} rows={orders} getRowId={(o) => o.id} selectable pageSize={10} />

## Exports

`DataGrid`

## Built on

[checkbox](checkbox.md), [data-table](data-table.md), [pagination](pagination.md)

Props not listed here: read the type annotations in the source file.
