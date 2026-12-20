"use client"

import * as React from "react"
import { ArrowDown, ArrowUp, ChevronsUpDown, Inbox } from "lucide-react"

import { cn } from "@/lib/utils"
import { Checkbox } from "@/components/terracotta/checkbox"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/terracotta/data-table"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/terracotta/pagination"

/**
 * DataGrid · Terracotta Linen
 * Full-featured ledger wrapped in a 10px .tl-frame container (0.5px 15%-ink hairline, zero shadow): sortable column
 * headers with 1.5-stroke indicators, 16px row checkboxes, optional sticky header, and a 41px warm linen footer bar.
 */
type DataGridColumn<T> = {
  id: string
  header: React.ReactNode
  accessor?: (row: T) => string | number | Date | null | undefined
  cell?: (row: T) => React.ReactNode
  sortable?: boolean
  mono?: boolean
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
  pageSize?: number
  maxHeight?: number | string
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
      className={cn("tl-frame overflow-hidden text-(length:--tl-text-body) leading-(--tl-leading) [contain:inline-size]", className)}
      {...props}
    >
      <div
        style={height ? ({ "--grid-max-h": height } as React.CSSProperties) : undefined}
        className={cn(height && "[&>[data-slot=table-container]]:max-h-(--grid-max-h) [&>[data-slot=table-container]]:overflow-y-auto")}
      >
        <Table aria-label={ariaLabel}>
          <TableHeader
            className={cn(
              height && "sticky top-0 z-10 bg-card [&_tr]:border-0 [&_th]:shadow-[inset_0_-0.5px_0_var(--tl-hair-mid)]"
            )}
          >
            <TableRow>
              {selectable && (
                <TableHead className="w-[40px] pl-[16px]">
                  <Checkbox
                    size="sm"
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
                          "tl-focus -mx-[6px] inline-flex cursor-pointer items-center gap-[4px] rounded-(--tl-r-tag) px-[6px] py-[2px] outline-none hover:bg-(--tl-stone) hover:text-foreground",
                          dir !== "none" && "text-foreground",
                          col.numeric && "flex-row-reverse"
                        )}
                      >
                        {col.header}
                        <Icon
                          strokeWidth={1.5}
                          className={cn("size-[13px]", dir === "none" ? "text-(--tl-ink-3)" : "text-primary")}
                          aria-hidden
                        />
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
                <TableCell colSpan={span} className="py-[40px] text-center whitespace-normal">
                  {empty ?? (
                    <div className="grid justify-items-center gap-(--tl-gap-sm) text-(--tl-ink-3)">
                      <span className="grid size-[36px] place-items-center rounded-(--tl-r-ctrl) border-(length:--tl-hair-w) border-(--tl-hair) bg-(--tl-linen) text-foreground">
                        <Inbox className="size-[18px]" strokeWidth={1.5} aria-hidden />
                      </span>
                      <span className="text-(length:--tl-text-body) font-medium text-foreground">No results</span>
                      <span className="text-(length:--tl-text-xs)">Try a different filter.</span>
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
                      <TableCell className="w-[40px] pl-[16px]">
                        <Checkbox
                          size="sm"
                          className="align-middle"
                          aria-label={`Select row ${id}`}
                          checked={on}
                          onCheckedChange={(v) => toggleRow(id, v)}
                        />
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
          className="flex min-h-[41px] flex-wrap items-center justify-between gap-[10px] border-t-(length:--tl-hair-w) border-(--tl-hair) bg-(--tl-linen)/75 px-(--tl-px-lg) py-(--tl-py-md) text-(length:--tl-text-xs) leading-(--tl-leading) text-(--tl-ink-3)"
        >
          <span aria-live="polite">
            {selectable && selected.length > 0 ? (
              <>
                <span className="font-tl-mono font-medium tabular-nums text-foreground">{selected.length}</span> of{" "}
                <span className="font-tl-mono tabular-nums">{rows.length}</span> selected
              </>
            ) : pageSize ? (
              <>
                Showing{" "}
                <span className="font-tl-mono tabular-nums text-foreground">
                  {(current - 1) * pageSize + 1}–{Math.min(current * pageSize, sorted.length)}
                </span>{" "}
                of <span className="font-tl-mono tabular-nums">{sorted.length}</span>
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
