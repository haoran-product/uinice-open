import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Table · Cyanotype Plan
 * Blueprint engineering ledger: 0.5px architectural row hairlines (--hb-hair), recessed .hb-well header band
 * with 10px  IBM Plex Mono .hb-coord column labels, 42px rows (--hb-h-ctl), and .hb-selected row tint.
 * Cells take `mono` (IBM Plex Mono tabular figures) and `numeric` (right-aligned).
 * Usage: <Table><TableHeader><TableRow><TableHead>Order</TableHead><TableHead numeric>Amount</TableHead></TableRow></TableHeader>…</Table>
 */
function Table({ className, ...props }: React.ComponentProps<"table">) {
  return (
    <div data-slot="table-container" className="relative w-full overflow-x-auto">
      <table
        data-slot="table"
        className={cn("w-full caption-bottom border-collapse font-hb-sans text-[14px]", className)}
        {...props}
      />
    </div>
  )
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return (
    <thead
      data-slot="table-header"
      className={cn("bg-(--hb-well)/65 [&_tr]:border-b-[0.5px] [&_tr]:border-(--hb-rule) [&_tr]:hover:bg-transparent", className)}
      {...props}
    />
  )
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return <tbody data-slot="table-body" className={cn("[&_tr:last-child]:border-0", className)} {...props} />
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn("border-t-[0.5px] border-(--hb-rule) bg-(--hb-well)/65 font-hb-mono text-[12px] font-semibold [&>tr]:last:border-b-0", className)}
      {...props}
    />
  )
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "border-b-[0.5px] border-(--hb-hair) hover:bg-(--hb-well)/55 has-aria-expanded:bg-(--hb-well)/65 data-[state=selected]:bg-(--hb-select) motion-safe:transition-colors",
        className
      )}
      {...props}
    />
  )
}

type CellOptions = {
  mono?: boolean
  numeric?: boolean
}

function TableHead({ className, mono, numeric, ...props }: React.ComponentProps<"th"> & CellOptions) {
  return (
    <th
      data-slot="table-head"
      data-numeric={numeric || undefined}
      className={cn(
        "hb-coord h-[36px] px-[14px] text-left align-middle whitespace-nowrap text-(--hb-ink-dim) data-numeric:text-right [&:has([role=checkbox])]:pr-0",
        mono && "tabular-nums",
        className
      )}
      {...props}
    />
  )
}

function TableCell({ className, mono, numeric, ...props }: React.ComponentProps<"td"> & CellOptions) {
  return (
    <td
      data-slot="table-cell"
      data-numeric={numeric || undefined}
      className={cn(
        "h-(--hb-h-ctl) px-[14px] py-[8px] align-middle whitespace-nowrap data-numeric:text-right data-numeric:font-hb-mono data-numeric:tabular-nums [&:has([role=checkbox])]:pr-0",
        mono && "font-hb-mono text-[13px] tabular-nums",
        className
      )}
      {...props}
    />
  )
}

function TableCaption({ className, ...props }: React.ComponentProps<"caption">) {
  return <caption data-slot="table-caption" className={cn("hb-coord mt-[12px] text-(--hb-ink-dim)", className)} {...props} />
}

export { Table, TableHeader, TableBody, TableFooter, TableHead, TableRow, TableCell, TableCaption }
