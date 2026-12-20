"use client"

import * as React from "react"
import { ArrowDown, ArrowUp, ChevronsUpDown, Inbox } from "lucide-react"

import { cn } from "@/lib/utils"
import { Checkbox } from "@/components/carbon/checkbox"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/carbon/data-table"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/carbon/pagination"

/**
 * DataGrid · Carbon Edge
 * Measured IBM Carbon v11 structured Data Table with sortable 48px #e0e0e0 headers, sharp 16px ink row checkboxes, Carbon's solid IBM Blue 48px batch-action bar (.ce-table-batch) when rows are selected, and a 48px hairline pagination footer.
 *   <DataGrid columns={[{ id: "id", header: "Order", accessor: (o) => o.id, mono: true, sortable: true }, …]}
 *     rows={orders} getRowId={(o) => o.id} selectable pageSize={10} onSelectedChange={setSelected} />
 */
type DataGridColumn<T> = {
  id: string
  header: React.ReactNode
  /** Value used for sorting and, without `cell`, for display. */
  accessor?: (row: T) => string | number | Date | null | undefined
  /** Custom cell content. */
  cell?: (row: T) => React.ReactNode
  sortable?: boolean
  /** Tabular figures, for ids, dates and amounts. */
  mono?: boolean
  /** Right aligned with tabular figures. */
  numeric?: boolean
  width?: number | string
  className?: string
}

type DataGridSort = { id: string; desc: boolean } | null

const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: "base" })

function compare(a: unknown, b: unknown) {
  if (a == null) return b == null ? 0 : 1
  if (b == null) return -1
  if (a instanceof Date && b instanceof Date) return a.getTime() - b.getTime()
  if (typeof a === "number" && typeof b === "number") return a - b
  return collator.compare(String(a), String(b))
}

function pageList(page: number, count: number): (number | "…")[] {
  if (count <= 7) return Array.from({ length: count }, (_, i) => i + 1)
  const out: (number | "…")[] = [1]
  const from = Math.max(2, page - 1)
  const to = Math.min(count - 1, page + 1)
  if (from > 2) out.push("…")
  for (let p = from; p <= to; p++) out.push(p)
  if (to < count - 1) out.push("…")
  out.push(count)
  return out
}

function DataGrid<T>({
  className,
  columns,
  rows,
  getRowId,
  selectable = false,
  selected: selectedProp,
  defaultSelected = [],
  onSelectedChange,
  sort: sortProp,
  defaultSort = null,
  onSortChange,
  pageSize,
  maxHeight,
  empty,
  "aria-label": ariaLabel,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  columns: DataGridColumn<T>[]
  rows: T[]
  getRowId: (row: T) => string
  selectable?: boolean
  selected?: string[]
  defaultSelected?: string[]
  onSelectedChange?: (ids: string[]) => void
  sort?: DataGridSort
  defaultSort?: DataGridSort
  onSortChange?: (sort: DataGridSort) => void
  /** Rows per page; leave out to show every row. */
  pageSize?: number
  /** Scroll inside this height with a sticky header, e.g. 320 or "50vh". */
  maxHeight?: number | string
  /** Shown when `rows` is empty. */
  empty?: React.ReactNode
}) {
  const [selectedState, setSelectedState] = React.useState(defaultSelected)
  const selected = selectedProp ?? selectedState
  const setSelected = (ids: string[]) => {
    if (selectedProp === undefined) setSelectedState(ids)
    onSelectedChange?.(ids)
  }
  const [sortState, setSortState] = React.useState<DataGridSort>(defaultSort)
  const sort = sortProp === undefined ? sortState : sortProp
  const setSort = (next: DataGridSort) => {
    if (sortProp === undefined) setSortState(next)
    onSortChange?.(next)
  }
  const [page, setPage] = React.useState(1)

  const sorted = React.useMemo(() => {
    const col = sort && columns.find((c) => c.id === sort.id)
    if (!col?.accessor) return rows
    const get = col.accessor
    const out = [...rows].sort((a, b) => compare(get(a), get(b)))
    return sort!.desc ? out.reverse() : out
  }, [rows, columns, sort])

  const pageCount = pageSize ? Math.max(1, Math.ceil(sorted.length / pageSize)) : 1
  const current = Math.min(page, pageCount)
  const visible = pageSize ? sorted.slice((current - 1) * pageSize, current * pageSize) : sorted
  const visibleIds = visible.map(getRowId)
  const picked = visibleIds.filter((id) => selected.includes(id)).length
  const allState = picked === 0 ? false : picked === visibleIds.length ? true : "some"

  const toggleSort = (id: string) => {
    if (sort?.id !== id) setSort({ id, desc: false })
    else if (!sort.desc) setSort({ id, desc: true })
    else setSort(null)
  }
  const toggleAll = (on: boolean) =>
    setSelected(on ? Array.from(new Set([...selected, ...visibleIds])) : selected.filter((id) => !visibleIds.includes(id)))
  const toggleRow = (id: string, on: boolean) => setSelected(on ? [...selected, id] : selected.filter((x) => x !== id))

  const height = typeof maxHeight === "number" ? `${maxHeight}px` : maxHeight
  const span = columns.length + (selectable ? 1 : 0)

  return (
    <div
      data-slot="data-grid"
      className={cn("ce-tile overflow-hidden border border-(--ce-rule) [contain:inline-size]", className)}
      {...props}
    >
      {selectable && selected.length > 0 && (
        <div
          data-slot="data-grid-batch"
          className="ce-table-batch flex items-center justify-between gap-4 px-4 text-[14px] leading-[18px] tracking-[0.16px]"
        >
          <span className="ce-num font-semibold">
            {selected.length} {selected.length === 1 ? "item" : "items"} selected
          </span>
          <button
            type="button"
            onClick={() => setSelected([])}
            className="ce-focus h-(--ce-row-lg) cursor-pointer border-l border-white/25 px-4 text-[14px] font-normal text-primary-foreground hover:bg-(--ce-brand-hover)"
          >
            Cancel
          </button>
        </div>
      )}
      <div
        style={height ? ({ "--grid-max-h": height } as React.CSSProperties) : undefined}
        className={cn(height && "[&>[data-slot=table-container]]:max-h-(--grid-max-h) [&>[data-slot=table-container]]:overflow-y-auto")}
      >
        <Table aria-label={ariaLabel}>
          <TableHeader className={cn(height && "sticky top-0 z-10")}>
            <TableRow>
              {selectable && (
                <TableHead className="w-12 pl-4">
                  <Checkbox
                    className="align-middle"
                    aria-label="Select all rows on this page"
                    checked={allState === true}
                    indeterminate={allState === "some"}
                    onCheckedChange={(on) => toggleAll(on)}
                    disabled={visibleIds.length === 0}
                  />
                </TableHead>
              )}
              {columns.map((col) => {
                const dir = sort?.id === col.id ? (sort.desc ? "descending" : "ascending") : "none"
                const Icon = dir === "ascending" ? ArrowUp : dir === "descending" ? ArrowDown : ChevronsUpDown
                return (
                  <TableHead
                    key={col.id}
                    numeric={col.numeric}
                    aria-sort={col.sortable ? dir : undefined}
                    style={col.width !== undefined ? { width: col.width } : undefined}
                    className={col.className}
                  >
                    {col.sortable ? (
                      <button
                        type="button"
                        onClick={() => toggleSort(col.id)}
                        className={cn(
                          "ce-focus -mx-4 inline-flex h-(--ce-row-lg) w-[calc(100%+2rem)] cursor-pointer items-center justify-between gap-2 rounded-none px-4 outline-none hover:bg-(--ce-layer-active)",
                          col.numeric && "flex-row-reverse"
                        )}
                      >
                        <span>{col.header}</span>
                        <Icon className={cn("size-4 shrink-0 stroke-[1.5]", dir === "none" && "text-(--ce-ink-helper)")} aria-hidden />
                      </button>
                    ) : (
                      col.header
                    )}
                  </TableHead>
                )
              })}
            </TableRow>
          </TableHeader>
          <TableBody>
            {visible.length === 0 ? (
              <TableRow className="hover:bg-transparent">
                <TableCell colSpan={span} className="py-12 text-center whitespace-normal">
                  {empty ?? (
                    <div className="grid justify-items-center gap-2 text-(--ce-ink-secondary)">
                      <span className="grid size-10 place-items-center rounded-none border border-(--ce-rule) bg-(--ce-layer-02) text-foreground">
                        <Inbox className="size-5 stroke-[1.5]" aria-hidden />
                      </span>
                      <span className="text-[14px] font-semibold text-foreground">No results</span>
                      <span className="ce-label text-(--ce-ink-helper)">Try a different filter.</span>
                    </div>
                  )}
                </TableCell>
              </TableRow>
            ) : (
              visible.map((row) => {
                const id = getRowId(row)
                const on = selected.includes(id)
                return (
                  <TableRow key={id} data-state={on ? "selected" : undefined} aria-selected={selectable ? on : undefined}>
                    {selectable && (
                      <TableCell className="w-12 pl-4">
                        <Checkbox className="align-middle" aria-label={`Select row ${id}`} checked={on} onCheckedChange={(v) => toggleRow(id, v)} />
                      </TableCell>
                    )}
                    {columns.map((col) => (
                      <TableCell key={col.id} mono={col.mono} numeric={col.numeric} className={col.className}>
                        {col.cell ? col.cell(row) : String(col.accessor?.(row) ?? "")}
                      </TableCell>
                    ))}
                  </TableRow>
                )
              })
            )}
          </TableBody>
        </Table>
      </div>
      {(pageSize || (selectable && selected.length > 0)) && sorted.length > 0 && (
        <div
          data-slot="data-grid-footer"
          className="flex min-h-(--ce-row-lg) flex-wrap items-center justify-between gap-2 border-t border-(--ce-rule) bg-(--ce-layer-01) pl-4 text-[14px] leading-[18px] tracking-[0.16px] text-(--ce-ink-secondary)"
        >
          <span aria-live="polite" className="ce-meta ce-num py-2">
            {selectable && selected.length > 0 ? (
              <>
                <span className="font-semibold text-foreground">{selected.length}</span> of {rows.length} selected
              </>
            ) : pageSize ? (
              <>
                {(current - 1) * pageSize + 1}–{Math.min(current * pageSize, sorted.length)} of {sorted.length} items
              </>
            ) : null}
          </span>
          {pageSize && pageCount > 1 && (
            <Pagination className="mx-0 w-auto">
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious render={<button type="button" />} disabled={current === 1} onClick={() => setPage(current - 1)} />
                </PaginationItem>
                {pageList(current, pageCount).map((p, i) => (
                  <PaginationItem key={i}>
                    {p === "…" ? (
                      <PaginationEllipsis />
                    ) : (
                      <PaginationLink render={<button type="button" />} isActive={p === current} onClick={() => setPage(p)}>
                        {p}
                      </PaginationLink>
                    )}
                  </PaginationItem>
                ))}
                <PaginationItem>
                  <PaginationNext render={<button type="button" />} disabled={current === pageCount} onClick={() => setPage(current + 1)} />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          )}
        </div>
      )}
    </div>
  )
}

export { DataGrid }
export type { DataGridColumn, DataGridSort }
