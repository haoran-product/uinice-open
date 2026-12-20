import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Table · Riso Press
 * A printed ledger, no boxes: 3px ink rule over the head, 2px ink rule under it, 1px 40% hairlines between 34px rows,
 * head in mono 9px +20%, figures in mono tabular; the footer is closed by a 2px total rule. Cells pad 12 / 0 with an 18px gutter.
 * <Table><TableHeader><TableRow><TableHead numeric>Run</TableHead></TableRow></TableHeader><TableBody>…</TableBody></Table>
 */
function Table({ className, ...props }: React.ComponentProps<"table">) {
  return (
    <div data-slot="table-container" className="w-full overflow-x-auto">
      <table
        data-slot="table"
        className={cn("w-full caption-bottom border-collapse border-t-[3px] border-foreground text-[14px] leading-[1.5]", className)}
        {...props}
      />
    </div>
  )
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return (
    <thead
      data-slot="table-header"
      className={cn("border-b-2 border-foreground [&_tr]:border-0 [&_tr]:hover:bg-transparent", className)}
      {...props}
    />
  )
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return <tbody data-slot="table-body" className={cn("[&>tr:last-child]:border-b-0", className)} {...props} />
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn("border-t-2 border-foreground dr-num text-[11px] font-bold [&>tr]:border-0", className)}
      {...props}
    />
  )
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "h-(--dr-row-h) border-b border-foreground/40 hover:bg-surface-2 has-aria-expanded:bg-surface-2 data-[state=selected]:border-b-primary data-[state=selected]:bg-(--dr-pink-soft) data-[state=selected]:font-semibold",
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
        "dr-label h-[30px] pr-[18px] text-left align-bottom pb-[6px] whitespace-nowrap last:pr-0 data-numeric:text-right",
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
        "py-[6px] pr-[18px] align-middle whitespace-nowrap last:pr-0 data-numeric:text-right data-numeric:font-dr-mono data-numeric:tabular-nums",
        mono && "dr-num text-[11px]",
        className
      )}
      {...props}
    />
  )
}

function TableCaption({ className, ...props }: React.ComponentProps<"caption">) {
  return <caption data-slot="table-caption" className={cn("dr-folio pt-[10px] text-left", className)} {...props} />
}

export { Table, TableHeader, TableBody, TableFooter, TableHead, TableRow, TableCell, TableCaption }
