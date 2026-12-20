import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Table · Sage Botanica
 * Open botanical table: 9px uppercase spec headers (.sb-spec-label) with zero header background, 48px rows separated by
 * 1px --sb-vein lines, sage-wash selected rows, and tabular Outfit/sans numeric cells.
 */
function Table({ className, ...props }: React.ComponentProps<"table">) {
  return (
    <div data-slot="table-container" className="relative w-full overflow-x-auto">
      <table
        data-slot="table"
        className={cn("w-full caption-bottom border-collapse text-[14px]", className)}
        {...props}
      />
    </div>
  )
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return <thead data-slot="table-header" className={cn("[&_tr]:border-b [&_tr]:border-(--sb-vein) [&_tr]:hover:bg-transparent", className)} {...props} />
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return <tbody data-slot="table-body" className={cn("[&_tr:last-child]:border-0", className)} {...props} />
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn("border-t border-(--sb-vein) bg-(--sb-dew)/70 font-semibold [&>tr]:last:border-b-0", className)}
      {...props}
    />
  )
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "border-b border-(--sb-vein) transition-colors duration-[160ms] ease-(--sb-ease) hover:bg-(--sb-dew)/70 has-aria-expanded:bg-(--sb-dew)/70 data-[state=selected]:bg-(--sb-leaf)",
        className
      )}
      {...props}
    />
  )
}

type CellOptions = {
  /** Tabular figures, for ids, dates and amounts. */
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
        "sb-spec-label px-[14px] py-[11px] text-left align-middle whitespace-nowrap data-numeric:text-right [&:has([role=checkbox])]:pr-0",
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
        "px-[14px] py-[13px] align-middle whitespace-nowrap data-numeric:text-right data-numeric:font-sb-display data-numeric:text-[15px] data-numeric:font-medium data-numeric:tabular-nums [&:has([role=checkbox])]:pr-0",
        mono && "tabular-nums",
        className
      )}
      {...props}
    />
  )
}

function TableCaption({ className, ...props }: React.ComponentProps<"caption">) {
  return <caption data-slot="table-caption" className={cn("mt-[12px] text-[12px] text-(--sb-mist)", className)} {...props} />
}

export { Table, TableHeader, TableBody, TableFooter, TableHead, TableRow, TableCell, TableCaption }
