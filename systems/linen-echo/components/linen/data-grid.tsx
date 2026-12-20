"use client"

/**
 * DataGrid · Linen Echo
 * Sortable, selectable, paginated studio ledger built on Table with 18px hairline checkboxes,
 * Fragment Mono counters, and 32px 8px-radius bordered pagination triggers.
 */

import * as React from "react"
import { ArrowDownIcon, ArrowUpIcon, ArrowUpDownIcon, ChevronLeftIcon, ChevronRightIcon } from "lucide-react"

import { Checkbox } from "@/components/linen/checkbox"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/linen/data-table"
import { cn } from "@/lib/utils"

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

function orderValues(a: unknown, b: unknown) {
  if (a == null && b == null) return 0
  if (a == null) return -1
  if (b == null) return 1
  if (typeof a === "number" && typeof b === "number") return a - b
  if (a instanceof Date && b instanceof Date) return a.getTime() - b.getTime()
  return String(a).localeCompare(String(b))
}

function buildPages(current: number, total: number): (number | "…")[] {
  if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1)
  if (current <= 3) return [1, 2, 3, 4, "…", total]
  if (current >= total - 2) return [1, "…", total - 3, total - 2, total - 1, total]
  return [1, "…", current - 1, current, current + 1, "…", total]
}

function DataGrid<T>({
  rows,
  data,
  columns,
  getRowId,
  selectable = false,
  selected: controlledSelected,
  defaultSelected = [],
  onSelectedChange,
  sort: controlledSort,
  defaultSort = null,
  onSortChange,
  pageSize,
  maxHeight,
  "aria-label": ariaLabel = "Data grid",
  empty = "No exhibit entries found.",
  onRowClick,
  className,
}: {
  rows?: T[]
  data?: T[]
  columns: DataGridColumn<T>[]
  getRowId?: (row: T, index: number) => string
  selectable?: boolean
  selected?: string[]
  defaultSelected?: string[]
  onSelectedChange?: (ids: string[]) => void
  sort?: DataGridSort
  defaultSort?: DataGridSort
  onSortChange?: (sort: DataGridSort) => void
  pageSize?: number
  maxHeight?: number | string
  "aria-label"?: string
  empty?: React.ReactNode
  onRowClick?: (row: T) => void
  className?: string
}) {
  const source = rows ?? data ?? []
  const [innerSort, setInnerSort] = React.useState<DataGridSort>(defaultSort)
  const [innerSel, setInnerSel] = React.useState<string[]>(defaultSelected)
  const [page, setPage] = React.useState(1)

  const sort = controlledSort !== undefined ? controlledSort : innerSort
  const selected = controlledSelected !== undefined ? controlledSelected : innerSel

  const setSort = (next: DataGridSort) => {
    if (controlledSort === undefined) setInnerSort(next)
    onSortChange?.(next)
  }

  const setSelected = (next: string[]) => {
    if (controlledSelected === undefined) setInnerSel(next)
    onSelectedChange?.(next)
  }

  const idOf = React.useCallback(
    (row: T, idx: number) => (getRowId ? getRowId(row, idx) : String(idx)),
    [getRowId]
  )

  const sorted = React.useMemo(() => {
    if (!sort) return source
    const col = columns.find((c) => c.id === sort.id)
    if (!col?.accessor) return source
    return [...source].sort((a, b) => {
      const diff = orderValues(col.accessor!(a), col.accessor!(b))
      return sort.desc ? -diff : diff
    })
  }, [source, columns, sort])

  const totalPages = pageSize ? Math.max(1, Math.ceil(sorted.length / pageSize)) : 1
  const safePage = Math.min(page, totalPages)
  const visible = pageSize
    ? sorted.slice((safePage - 1) * pageSize, safePage * pageSize)
    : sorted

  const allIds = visible.map((r, i) => idOf(r, i))
  const allChecked = allIds.length > 0 && allIds.every((id) => selected.includes(id))

  function toggleSort(id: string) {
    if (sort?.id !== id) setSort({ id, desc: false })
    else if (!sort.desc) setSort({ id, desc: true })
    else setSort(null)
  }

  return (
    <div data-slot="data-grid" aria-label={ariaLabel} className={cn("flex w-full flex-col gap-[10px] font-le-sans", className)}>
      <div style={maxHeight ? { maxHeight, overflowY: "auto" } : undefined}>
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              {selectable && (
                <TableHead className="w-[40px]">
                  <Checkbox
                    checked={allChecked}
                    aria-label="Select all rows"
                    onCheckedChange={(checked) => {
                      setSelected(checked ? allIds : [])
                    }}
                  />
                </TableHead>
              )}
              {columns.map((col) => (
                <TableHead
                  key={col.id}
                  mono={col.mono}
                  numeric={col.numeric}
                  style={col.width ? { width: col.width } : undefined}
                  className={col.className}
                >
                  {col.sortable ? (
                    <button
                      type="button"
                      onClick={() => toggleSort(col.id)}
                      className="inline-flex cursor-pointer items-center gap-[4px] font-medium text-(--le-muted) hover:text-foreground"
                    >
                      <span>{col.header}</span>
                      {sort?.id === col.id ? (
                        sort.desc ? (
                          <ArrowDownIcon className="size-[12px] text-foreground" />
                        ) : (
                          <ArrowUpIcon className="size-[12px] text-foreground" />
                        )
                      ) : (
                        <ArrowUpDownIcon className="size-[12px] opacity-55" />
                      )}
                    </button>
                  ) : (
                    col.header
                  )}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {visible.length === 0 ? (
              <TableRow className="hover:bg-transparent">
                <TableCell
                  colSpan={columns.length + (selectable ? 1 : 0)}
                  className="py-[28px] text-center text-(--le-muted)"
                >
                  {empty}
                </TableCell>
              </TableRow>
            ) : (
              visible.map((row, i) => {
                const rid = idOf(row, i)
                const checked = selected.includes(rid)
                return (
                  <TableRow
                    key={rid}
                    data-state={checked ? "selected" : undefined}
                    onClick={() => onRowClick?.(row)}
                    className={cn(onRowClick && "cursor-pointer")}
                  >
                    {selectable && (
                      <TableCell onClick={(e) => e.stopPropagation()}>
                        <Checkbox
                          checked={checked}
                          aria-label={`Select row ${rid}`}
                          onCheckedChange={(next) => {
                            setSelected(
                              next ? [...selected, rid] : selected.filter((x) => x !== rid)
                            )
                          }}
                        />
                      </TableCell>
                    )}
                    {columns.map((col) => (
                      <TableCell
                        key={col.id}
                        mono={col.mono}
                        numeric={col.numeric}
                        className={col.className}
                      >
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

      {pageSize && totalPages > 1 && (
        <div className="flex items-center justify-between gap-[10px] px-[2px] text-[12px] text-(--le-muted)">
          <span className="le-figure font-le-mono">
            Page {safePage} / {totalPages}
          </span>
          <div className="flex items-center gap-[4px]">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="le-outline-btn h-[28px] w-[28px] cursor-pointer p-0 disabled:opacity-35"
              aria-label="Previous page"
            >
              <ChevronLeftIcon className="size-[14px]" />
            </button>
            {buildPages(safePage, totalPages).map((entry, idx) =>
              entry === "…" ? (
                <span key={`e-${idx}`} className="px-[4px] text-(--le-faint)">
                  …
                </span>
              ) : (
                <button
                  key={entry}
                  type="button"
                  onClick={() => setPage(entry)}
                  className={cn(
                    "le-figure inline-flex h-[28px] min-w-[28px] cursor-pointer items-center justify-center rounded-[8px] font-le-mono text-[12px]",
                    entry === safePage
                      ? "bg-primary text-primary-foreground"
                      : "border border-(--le-edge) bg-card text-foreground hover:bg-(--le-wash)"
                  )}
                >
                  {entry}
                </button>
              )
            )}
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="le-outline-btn h-[28px] w-[28px] cursor-pointer p-0 disabled:opacity-35"
              aria-label="Next page"
            >
              <ChevronRightIcon className="size-[14px]" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export { DataGrid, type DataGridColumn, type DataGridSort }
