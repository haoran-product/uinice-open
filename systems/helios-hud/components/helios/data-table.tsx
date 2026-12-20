import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Table · Helios HUD
 * A telemetry ledger inside a 1.5px frame with corner brackets (.hh-brackets). No zebra, no rounded shell.
 * Header row: Azeret Mono 8.5px caps on the slate surface, closed by a 1.5px rule. Body rows are 34px, 13px Archivo,
 * split by 1px hair rules; hover adds a surface-2 wash, selected rows (data-state="selected") lock with the full gold
 * frame + soft wash (.hh-selected). `numeric` right-aligns a column in tabular Azeret Mono; `mono` sets mono only.
 * Footer is a mono strip above a 1.5px rule; the caption is a `//` mono line under the frame.
 * Usage: <Table><TableHeader><TableRow><TableHead>Node</TableHead><TableHead numeric>Load</TableHead></TableRow></TableHeader>…</Table>
 */
function Table({ className, ...props }: React.ComponentProps<"table">) {
  return (
    <div
      data-slot="table-container"
      className="hh-brackets relative w-full overflow-x-auto border-(length:--hh-frame) border-border bg-card"
    >
      <table
        data-slot="table"
        className={cn("w-full caption-bottom border-collapse font-hh-sans text-hh-body", className)}
        {...props}
      />
    </div>
  )
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return (
    <thead
      data-slot="table-header"
      className={cn("bg-surface-2 [&_tr]:border-b-(length:--hh-frame) [&_tr]:border-input [&_tr]:shadow-none!", className)}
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
      className={cn(
        "border-t-(length:--hh-frame) border-input bg-surface-2 font-hh-mono text-hh-label tracking-[0.04em] uppercase [&>tr]:last:border-b-0",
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
        "h-(--hh-ctl) border-b-(length:--hh-hair) border-border hover:bg-surface-2/80 has-aria-expanded:bg-soft/50 data-[state=selected]:hh-selected motion-safe:transition-colors",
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
        "h-[28px] px-(--hh-pad-chip) text-left align-middle font-hh-mono text-hh-micro font-medium tracking-[0.08em] whitespace-nowrap uppercase text-muted-foreground data-numeric:text-right [&:has([role=checkbox])]:pr-0",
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
        "px-(--hh-pad-chip) align-middle whitespace-nowrap text-foreground data-numeric:text-right data-numeric:font-hh-mono data-numeric:text-hh-ctl data-numeric:tabular-nums [&:has([role=checkbox])]:pr-0",
        mono && "font-hh-mono text-hh-ctl tabular-nums",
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
      className={cn(
        "mt-[10px] text-left font-hh-mono text-hh-meta tracking-[0.06em] uppercase text-muted-foreground before:mr-[0.5em] before:text-faint before:content-['//']",
        className
      )}
      {...props}
    />
  )
}

export { Table, TableHeader, TableBody, TableFooter, TableHead, TableRow, TableCell, TableCaption }
