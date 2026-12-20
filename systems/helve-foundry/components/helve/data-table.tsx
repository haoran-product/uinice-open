import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Table · Helve Foundry
 * Framed Swiss specimen ledger (.ha-callout-plate): 1px hairline rule, --ha-tray header bar with 
 * IBM Plex Mono column heads, 42px (--ha-row-h) rows split by 1px --ha-hair lines, cadmium wash selection, and
 * right-aligned tabular mono figures.
 */
function Table({ className, ...props }: React.ComponentProps<"table">) {
  return (
    <div data-slot="table-container" className="ha-callout-plate relative w-full overflow-x-auto">
      <table
        data-slot="table"
        className={cn("w-full caption-bottom border-collapse text-[14px] leading-[1.4] text-foreground", className)}
        {...props}
      />
    </div>
  )
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return (
    <thead
      data-slot="table-header"
      className={cn("bg-(--ha-tray) [&_tr]:border-b [&_tr]:border-b-(--ha-hair) [&_tr]:hover:bg-transparent", className)}
      {...props}
    />
  )
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return <tbody data-slot="table-body" className={cn("[&_tr:last-child]:border-b-0", className)} {...props} />
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn("border-t border-(--ha-ink-line) bg-(--ha-tray) font-ha-mono text-[12px] font-medium [&>tr]:last:border-b-0", className)}
      {...props}
    />
  )
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "ha-hair-b transition-colors duration-(--ha-quick) ease-ha hover:bg-(--ha-tray) has-aria-expanded:bg-(--ha-tray) data-[state=selected]:bg-(--ha-wash) data-[state=selected]:text-(--ha-wash-ink)",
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
        "ha-meta h-[38px] px-[16px] text-left align-middle whitespace-nowrap text-(--ha-dim) data-numeric:text-right [&:has([role=checkbox])]:pr-0",
        mono && "ha-num",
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
        "h-(--ha-row-h) px-[16px] py-[9px] align-middle whitespace-nowrap data-numeric:text-right data-numeric:font-ha-mono data-numeric:ha-tnum [&:has([role=checkbox])]:pr-0",
        mono && "ha-num font-ha-mono text-[13px]",
        className
      )}
      {...props}
    />
  )
}

function TableCaption({ className, ...props }: React.ComponentProps<"caption">) {
  return <caption data-slot="table-caption" className={cn("ha-meta border-t border-(--ha-hair) bg-(--ha-tray) py-[8px] text-(--ha-dim)", className)} {...props} />
}

export { Table, TableHeader, TableBody, TableFooter, TableHead, TableRow, TableCell, TableCaption }
