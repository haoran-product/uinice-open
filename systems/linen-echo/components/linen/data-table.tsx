/**
 * Table · Linen Echo
 * 16px optical-ring table surface (.le-ring-card) with 7.5% hairline row dividers, #FAFAFA
 * 12px medium header bar, 4.3% black-wash row hover, and Fragment Mono numeric alignment.
 */

import * as React from "react"

import { cn } from "@/lib/utils"

type CellOptions = {
  mono?: boolean
  numeric?: boolean
}

function Table({ className, ...props }: React.ComponentProps<"table">) {
  return (
    <div
      data-slot="table-container"
      className="le-ring-card relative w-full overflow-x-auto font-le-sans"
    >
      <table
        data-slot="table"
        className={cn("w-full caption-bottom border-collapse text-[13px] leading-[20px]", className)}
        {...props}
      />
    </div>
  )
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return (
    <thead
      data-slot="table-header"
      className={cn("bg-(--le-rail) [&_tr]:border-b [&_tr]:border-(--le-hair)", className)}
      {...props}
    />
  )
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return (
    <tbody
      data-slot="table-body"
      className={cn("[&_tr:last-child]:border-0", className)}
      {...props}
    />
  )
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn("border-t border-(--le-hair) bg-(--le-rail) font-medium", className)}
      {...props}
    />
  )
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "border-b border-(--le-hair) transition-colors duration-[75ms] hover:bg-(--le-wash) data-[state=selected]:bg-(--le-wash)",
        className
      )}
      {...props}
    />
  )
}

function TableHead({
  className,
  mono,
  numeric,
  ...props
}: React.ComponentProps<"th"> & CellOptions) {
  return (
    <th
      data-slot="table-head"
      className={cn(
        "h-[38px] px-[14px] text-left align-middle text-[12px] leading-[16px] font-medium tracking-[0.03px] whitespace-nowrap text-(--le-muted)",
        numeric && "text-right",
        mono && "le-figure font-le-mono",
        className
      )}
      {...props}
    />
  )
}

function TableCell({
  className,
  mono,
  numeric,
  ...props
}: React.ComponentProps<"td"> & CellOptions) {
  return (
    <td
      data-slot="table-cell"
      className={cn(
        "px-[14px] py-[11px] align-middle text-[13px] leading-[20px] text-foreground",
        numeric && "le-figure text-right",
        mono && "le-figure font-le-mono text-[12.5px]",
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
      className={cn("py-[10px] text-[12px] text-(--le-faint)", className)}
      {...props}
    />
  )
}

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
}
