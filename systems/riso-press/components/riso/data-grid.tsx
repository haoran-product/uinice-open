"use client"

import * as React from "react"
import { ArrowDown, ArrowUp, ChevronsUpDown, Inbox } from "lucide-react"

import { cn } from "@/lib/utils"
import { Checkbox } from "@/components/riso/checkbox"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/riso/data-table"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/riso/pagination"

/**
 * DataGrid · Riso Press
 * Full broadsheet edition ledger built on Table: 3px top rule, 2px header rule, sortable 9px mono headers,
 * checkbox row selection, 34px ruled rows, halftone empty tray, and a .dr-colophon pagination footer.
 * <DataGrid columns={cols} rows={runs} getRowId={(r) => r.id} selectable pageSize={10} />
 */
type DataGridColumn<T> = {
  id: string
  header: React.ReactNode
  /** Value used for sorting and fallback cell display. */
  accessor?: (row: T) => string | number | Date | null | undefined
  /** Custom cell renderer. */
  cell?: (row: T) => React.ReactNode
  sortable?: boolean
  /** Tabular mono figures for ids, volumes, and dates. */
  mono?: boolean
  /** Right-aligned tabular figures. */
  numeric?: boolean
  width?: number | string
  className?: string
}

type DataGridSort = { id: string; desc: boolean } | null

const textCompare = new Intl.Collator(undefined, { numeric: true, sensitivity: "base" })

function orderValues(a: unknown, b: unknown) {
  if (a == null) return b == null ? 0 : 1
  if (b == null) return -1
  if (a instanceof Date && b instanceof Date) return a.getTime() - b.getTime()
  if (typeof a === "number" && typeof b === "number") return a - b
  return textCompare.compare(String(a), String(b))
}

function buildPages(current: number, total: number): (number | "…")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
  const list: (number | "…")[] = [1]
  const start = Math.max(2, current - 1)
  const end = Math.min(total - 1, current + 1)
  if (start > 2) list.push("…")
  for (let p = start; p <= end; p++) list.push(p)
  if (end < total - 1) list.push("…")
  list.push(total)
  return list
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
  /** Rows per sheet; omit to render all rows. */
  pageSize?: number
  /** Scroll viewport with sticky header, e.g. 320 or "50vh". */
  maxHeight?: number | string
  /** Custom empty state rendered inside the ledger. */
  empty?: React.ReactNode
}) {
  const [innerSelected, setInnerSelected] = React.useState(defaultSelected)
  const selected = selectedProp ?? innerSelected
  const updateSelected = (ids: string[]) => {
    if (selectedProp === undefined) setInnerSelected(ids)
    onSelectedChange?.(ids)
  }
  const [innerSort, setInnerSort] = React.useState<DataGridSort>(defaultSort)
  const sort = sortProp === undefined ? innerSort : sortProp
  const updateSort = (next: DataGridSort) => {
    if (sortProp === undefined) setInnerSort(next)
    onSortChange?.(next)
  }
  const [page, setPage] = React.useState(1)

  const orderedRows = React.useMemo(() => {
    const col = sort && columns.find((c) => c.id === sort.id)
    if (!col?.accessor) return rows
    const read = col.accessor
    const copy = [...rows].sort((a, b) => orderValues(read(a), read(b)))
    return sort!.desc ? copy.reverse() : copy
  }, [rows, columns, sort])

  const totalPages = pageSize ? Math.max(1, Math.ceil(orderedRows.length / pageSize)) : 1
  const current = Math.min(page, totalPages)
  const slice = pageSize ? orderedRows.slice((current - 1) * pageSize, current * pageSize) : orderedRows
  const sliceIds = slice.map(getRowId)
  const checkedCount = sliceIds.filter((id) => selected.includes(id)).length
  const batchState = checkedCount === 0 ? false : checkedCount === sliceIds.length ? true : "some"

  const cycleSort = (id: string) => {
    if (sort?.id !== id) updateSort({ id, desc: false })
    else if (!sort.desc) updateSort({ id, desc: true })
    else updateSort(null)
  }
  const togglePage = (on: boolean) =>
    updateSelected(on ? Array.from(new Set([...selected, ...sliceIds])) : selected.filter((id) => !sliceIds.includes(id)))
  const toggleOne = (id: string, on: boolean) => updateSelected(on ? [...selected, id] : selected.filter((x) => x !== id))

  const limitHeight = typeof maxHeight === "number" ? `${maxHeight}px` : maxHeight
  const colSpan = columns.length + (selectable ? 1 : 0)

  return (
    <div
      data-slot="data-grid"
      className={cn("overflow-hidden rounded-none bg-card text-[14px] [contain:inline-size]", className)}
      {...props}
    >
      <div
        style={limitHeight ? ({ "--grid-max-h": limitHeight } as React.CSSProperties) : undefined}
        className={cn(limitHeight && "[&>[data-slot=table-container]]:max-h-(--grid-max-h) [&>[data-slot=table-container]]:overflow-y-auto")}
      >
        <Table aria-label={ariaLabel}>
          <TableHeader className={cn(limitHeight && "sticky top-0 z-10 bg-card [&_th]:shadow-[inset_0_-2px_0_var(--dr-rule)]")}>
            <TableRow>
              {selectable && (
                <TableHead className="w-[38px] pl-[12px]">
                  <Checkbox
                    className="align-middle"
                    aria-label="Select all rows on this page"
                    checked={batchState === true}
                    indeterminate={batchState === "some"}
                    onCheckedChange={(on) => togglePage(on)}
                    disabled={sliceIds.length === 0}
                  />
                </TableHead>
              )}
              {columns.map((col) => {
                const dir = sort?.id === col.id ? (sort.desc ? "descending" : "ascending") : "none"
                const SortGlyph = dir === "ascending" ? ArrowUp : dir === "descending" ? ArrowDown : ChevronsUpDown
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
                        onClick={() => cycleSort(col.id)}
                        className={cn(
                          "inline-flex cursor-pointer items-center gap-[4px] rounded-none outline-none hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--dr-ink-blue)",
                          dir !== "none" && "text-primary",
                          col.numeric && "flex-row-reverse"
                        )}
                      >
                        {col.header}
                        <SortGlyph className={cn("size-[12px]", dir === "none" && "text-muted-foreground")} aria-hidden />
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
            {slice.length === 0 ? (
              <TableRow className="hover:bg-transparent">
                <TableCell colSpan={colSpan} className="dr-halftone py-[32px] text-center whitespace-normal">
                  {empty ?? (
                    <div className="grid justify-items-center gap-[8px] text-muted-foreground">
                      <span className="grid size-(--dr-ctl-h) place-items-center rounded-none border-2 border-(--dr-rule) bg-card text-foreground">
                        <Inbox className="size-[16px]" aria-hidden />
                      </span>
                      <span className="dr-display text-[20px] text-foreground">No entries</span>
                      <span className="dr-folio">Adjust the ledger filter.</span>
                    </div>
                  )}
                </TableCell>
              </TableRow>
            ) : (
              slice.map((row) => {
                const id = getRowId(row)
                const isPicked = selected.includes(id)
                return (
                  <TableRow key={id} data-state={isPicked ? "selected" : undefined} aria-selected={selectable ? isPicked : undefined}>
                    {selectable && (
                      <TableCell className="w-[38px] pl-[12px]">
                        <Checkbox className="align-middle" aria-label={`Select row ${id}`} checked={isPicked} onCheckedChange={(v) => toggleOne(id, v)} />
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
      {(pageSize || (selectable && selected.length > 0)) && orderedRows.length > 0 && (
        <div
          data-slot="data-grid-footer"
          className="dr-colophon border-t-2 border-(--dr-rule) px-[12px] py-[10px] text-muted-foreground"
        >
          <span aria-live="polite">
            {selectable && selected.length > 0 ? (
              <>
                <span className="text-foreground tabular-nums">{selected.length}</span> / <span className="tabular-nums">{rows.length}</span> selected
              </>
            ) : pageSize ? (
              <>
                <span className="tabular-nums">
                  {(current - 1) * pageSize + 1}–{Math.min(current * pageSize, orderedRows.length)}
                </span>{" "}
                of <span className="tabular-nums">{orderedRows.length}</span>
              </>
            ) : null}
          </span>
          {pageSize && totalPages > 1 && (
            <Pagination className="mx-0 w-auto">
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious render={<button type="button" />} disabled={current === 1} onClick={() => setPage(current - 1)} />
                </PaginationItem>
                {buildPages(current, totalPages).map((p, i) => (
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
                  <PaginationNext render={<button type="button" />} disabled={current === totalPages} onClick={() => setPage(current + 1)} />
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
