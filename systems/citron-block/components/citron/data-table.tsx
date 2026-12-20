import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Table · Citron Block
 * Square-cut neo-brutal ledger measured from the kit: 48px solid citron header row with bold black headings,
 * 50px data rows with 16px/10px padding and 2px solid black row dividers, and citron-tint row hover/selection.
 */
function Table({ className, ...props }: React.ComponentProps<"table">) {
  return (
    <div data-slot="table-container" className="relative w-full overflow-x-auto">
      <table
        data-slot="table"
        className={cn("w-full caption-bottom border-collapse text-[14px] leading-[20px] font-medium", className)}
        {...props}
      />
    </div>
  )
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return (
    <thead
      data-slot="table-header"
      className={cn("bg-primary text-primary-foreground [&_tr]:border-b-2 [&_tr]:border-border [&_tr]:hover:bg-primary", className)}
      {...props}
    />
  )
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return <tbody data-slot="table-body" className={cn("bg-card [&_tr:last-child]:border-0", className)} {...props} />
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn("border-t-2 border-border bg-paper-alt font-bold [&>tr]:last:border-b-0", className)}
      {...props}
    />
  )
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "h-(--cb-row-h) border-b-2 border-border hover:bg-citron-tint/60 has-aria-expanded:bg-citron-tint data-[state=selected]:bg-citron-tint motion-safe:transition-colors",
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
        "h-(--cb-head-h) px-[16px] py-[10px] text-left align-middle font-cb-mono text-[12px] leading-[16px] font-bold tracking-[0.06em] whitespace-nowrap text-primary-foreground uppercase data-numeric:text-right [&:has([role=checkbox])]:pr-0",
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
        "px-[16px] py-[10px] align-middle whitespace-nowrap text-foreground data-numeric:text-right data-numeric:font-bold data-numeric:tabular-nums [&:has([role=checkbox])]:pr-0",
        mono && "font-cb-mono text-[13px] tabular-nums",
        className
      )}
      {...props}
    />
  )
}

function TableCaption({ className, ...props }: React.ComponentProps<"caption">) {
  return <caption data-slot="table-caption" className={cn("mt-[12px] font-cb-mono text-[12px] font-medium text-ink-dim", className)} {...props} />
}

export { Table, TableHeader, TableBody, TableFooter, TableHead, TableRow, TableCell, TableCaption }
