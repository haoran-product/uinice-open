import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Table · Carbon Edge
 * Measured IBM Carbon v11 Data Table: 48px solid #e0e0e0 / #393939 header band (.ce-table-head, 14px/18px SemiBold), 48px layer-01 data rows with 16px horizontal padding, 1px bottom structural rules, layer-hover highlight, and tabular mono figures.
 * Usage: <Table><TableHeader><TableRow><TableHead>Order</TableHead><TableHead numeric>Amount</TableHead></TableRow></TableHeader>…</Table>
 */
function Table({ className, ...props }: React.ComponentProps<"table">) {
  return (
    <div data-slot="table-container" className="relative w-full overflow-x-auto">
      <table
        data-slot="table"
        className={cn("w-full caption-bottom border-collapse text-[14px] leading-[18px] tracking-[0.16px]", className)}
        {...props}
      />
    </div>
  )
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return (
    <thead
      data-slot="table-header"
      className={cn("ce-table-head [&_tr]:h-(--ce-row-lg) [&_tr]:border-b [&_tr]:border-(--ce-rule-subtle) [&_tr]:bg-(--ce-table-head-bg) [&_tr]:hover:bg-(--ce-table-head-bg)", className)}
      {...props}
    />
  )
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return <tbody data-slot="table-body" className={cn("bg-(--ce-layer-01)", className)} {...props} />
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn("border-t border-(--ce-rule-subtle) bg-(--ce-table-head-bg) font-semibold [&>tr]:last:border-b-0", className)}
      {...props}
    />
  )
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "ce-motion h-(--ce-row-lg) border-b border-(--ce-rule) hover:bg-(--ce-layer-hover) has-aria-expanded:bg-(--ce-layer-hover) data-[state=selected]:bg-(--ce-layer-selected)",
        className
      )}
      {...props}
    />
  )
}

type CellOptions = {
  /** Monospace tabular figures, for IDs, dates and amounts. */
  mono?: boolean
  /** Right aligned with tabular figures. */
  numeric?: boolean
}

function TableHead({ className, mono, numeric, ...props }: React.ComponentProps<"th"> & CellOptions) {
  return (
    <th
      data-slot="table-head"
      data-numeric={numeric || undefined}
      className={cn(
        "h-(--ce-row-lg) px-4 text-left align-middle text-[14px] leading-[18px] font-semibold tracking-[0.16px] whitespace-nowrap text-foreground data-numeric:text-right [&:has([role=checkbox])]:pr-0",
        mono && "ce-num font-ce-mono",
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
        "px-4 py-3 align-middle text-[14px] leading-[18px] font-normal tracking-[0.16px] whitespace-nowrap text-foreground data-numeric:text-right data-numeric:tabular-nums [&:has([role=checkbox])]:pr-0",
        mono && "ce-num font-ce-mono text-[13px]",
        className
      )}
      {...props}
    />
  )
}

function TableCaption({ className, ...props }: React.ComponentProps<"caption">) {
  return <caption data-slot="table-caption" className={cn("ce-label mt-3 text-(--ce-ink-helper)", className)} {...props} />
}

export { Table, TableHeader, TableBody, TableFooter, TableHead, TableRow, TableCell, TableCaption }
