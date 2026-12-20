# DataGrid

`import { … } from "@/components/carbon/data-grid"` · source: `components/carbon/data-grid.tsx`

Measured IBM Carbon v11 structured Data Table with sortable 48px #e0e0e0 headers, sharp 16px ink row checkboxes, Carbon's solid IBM Blue 48px batch-action bar (.ce-table-batch) when rows are selected, and a 48px hairline pagination footer.
  <DataGrid columns={[{ id: "id", header: "Order", accessor: (o) => o.id, mono: true, sortable: true }, …]}
    rows={orders} getRowId={(o) => o.id} selectable pageSize={10} onSelectedChange={setSelected} />

## Exports

`DataGrid`

## Built on

[checkbox](checkbox.md), [data-table](data-table.md), [pagination](pagination.md)

Props not listed here: read the type annotations in the source file.
