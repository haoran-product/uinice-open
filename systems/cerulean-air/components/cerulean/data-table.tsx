import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Table · Cerulean Air
 * Airy borderless Cerulean Air ledger: 10px Micro uppercase column headers (.ca-micro) with zero fill, 50px spacious rows
 * separated by soft sky hairlines, --ca-sunken hover wash, --ca-tint selected rows, and Outfit / DM Mono tabular cells.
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
  return <thead data-slot="table-header" className={cn("[&_tr]:border-b [&_tr]:border-border/80 [&_tr]:hover:bg-transparent", className)} {...props} />
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return <tbody data-slot="table-body" className={cn("[&_tr:last-child]:border-0", className)} {...props} />
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn("border-t border-border/80 bg-(--ca-sunken)/60 font-medium [&>tr]:last:border-b-0", className)}
      {...props}
    />
  )
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "border-b border-border/55 transition-colors duration-150 ease-ca hover:bg-(--ca-sunken)/70 has-aria-expanded:bg-(--ca-sunken)/70 data-[state=selected]:bg-(--ca-tint)/80",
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
        "ca-micro h-[42px] px-[16px] text-left align-middle whitespace-nowrap uppercase data-numeric:text-right [&:has([role=checkbox])]:pr-0",
        mono && "font-ca-mono tabular-nums",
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
        "h-[50px] px-[16px] align-middle text-[14px] whitespace-nowrap text-foreground data-numeric:text-right data-numeric:font-ca-display data-numeric:font-normal data-numeric:tabular-nums [&:has([role=checkbox])]:pr-0",
        mono && "font-ca-mono text-[12px] text-muted-foreground tabular-nums",
        className
      )}
      {...props}
    />
  )
}

function TableCaption({ className, ...props }: React.ComponentProps<"caption">) {
  return <caption data-slot="table-caption" className={cn("mt-[12px] text-[12px] text-(--ca-muted-2)", className)} {...props} />
}

export { Table, TableHeader, TableBody, TableFooter, TableHead, TableRow, TableCell, TableCaption }
