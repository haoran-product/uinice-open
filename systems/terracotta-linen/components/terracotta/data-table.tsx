import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Table · Terracotta Linen
 * Measured task management ledger: unshaded 14px semibold secondary-ink column headers above a 0.5px
 * ink hairline, 36px+ rows separated by 0.5px horizontal hairlines, warm linen hover, and JetBrains Mono for `mono` cells.
 */
function Table({ className, ...props }: React.ComponentProps<"table">) {
  return (
    <div data-slot="table-container" className="relative w-full overflow-x-auto">
      <table
        data-slot="table"
        className={cn("w-full caption-bottom border-collapse text-(length:--tl-text-body) leading-(--tl-leading)", className)}
        {...props}
      />
    </div>
  )
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return (
    <thead
      data-slot="table-header"
      className={cn("[&_tr]:border-b-(length:--tl-hair-w) [&_tr]:border-(--tl-hair-mid) [&_tr]:hover:bg-transparent", className)}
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
      className={cn(
        "border-t-(length:--tl-hair-w) border-(--tl-hair) bg-(--tl-linen)/75 font-medium [&>tr]:last:border-b-0",
        className
      )}
      {...props}
    />
  )
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "border-b-(length:--tl-hair-w) border-(--tl-hair) transition-colors duration-(--tl-quick) ease-(--tl-ease) hover:bg-(--tl-linen) has-aria-expanded:bg-(--tl-linen) data-[state=selected]:bg-(--tl-wash)/70",
        className
      )}
      {...props}
    />
  )
}

type CellOptions = {
  /** JetBrains Mono tabular figures for IDs, timestamps, and currency. */
  mono?: boolean
  /** Right-aligned tabular figures. */
  numeric?: boolean
}

function TableHead({ className, mono, numeric, ...props }: React.ComponentProps<"th"> & CellOptions) {
  return (
    <th
      data-slot="table-head"
      data-numeric={numeric || undefined}
      className={cn(
        "h-[38px] px-(--tl-px-lg) py-(--tl-py-md) text-left align-middle text-(length:--tl-text-xs) leading-(--tl-leading) font-semibold whitespace-nowrap text-(--tl-ink-2) data-numeric:text-right [&:has([role=checkbox])]:pr-0",
        mono && "font-tl-mono tabular-nums",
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
        "min-h-(--tl-h-lg) px-(--tl-px-lg) py-[10px] align-middle whitespace-nowrap text-foreground data-numeric:text-right data-numeric:tabular-nums [&:has([role=checkbox])]:pr-0",
        mono && "font-tl-mono text-(length:--tl-text-sm) tabular-nums",
        className
      )}
      {...props}
    />
  )
}

function TableCaption({ className, ...props }: React.ComponentProps<"caption">) {
  return (
    <caption
      data-slot="table-caption"
      className={cn("mt-[12px] text-(length:--tl-text-xs) leading-(--tl-leading) text-(--tl-ink-3)", className)}
      {...props}
    />
  )
}

export { Table, TableHeader, TableBody, TableFooter, TableHead, TableRow, TableCell, TableCaption }
