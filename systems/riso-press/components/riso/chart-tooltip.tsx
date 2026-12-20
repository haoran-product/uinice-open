import * as React from "react"

import { cn } from "@/lib/utils"
import { chartColor } from "@/components/riso/donut-chart"

/**
 * Chart Tooltip · Riso Press
 * Floating proof slip for chart readouts: square-cut .dr-overlay frame (2px ink border, 3px blue plate),
 * 9px mono +20% title, square ink swatches, tabular mono values, 2px ink total rule, and 10px folio footer.
 * <ChartTooltip title="MAR 14" rows={[{ label: "Sheets", value: "12.4k" }, { label: "Prev", value: "9.8k", shape: "dashed" }]} total="22.2k" />
 */

type ChartTooltipRow = {
  label: React.ReactNode
  value: React.ReactNode
  /** Any CSS colour; defaults to var(--chart-(i+1)). */
  color?: string
  /** square = bars / slices (default), line / dashed = line series. */
  shape?: "square" | "line" | "dashed"
}

function ChartTooltipKey({ color, shape = "square" }: { color: string; shape?: ChartTooltipRow["shape"] }) {
  return shape === "square" ? (
    <i
      aria-hidden
      data-slot="chart-tooltip-key"
      className="inline-block size-[8px] shrink-0 rounded-none border border-(--dr-rule)"
      style={{ background: color }}
    />
  ) : (
    <i
      aria-hidden
      data-slot="chart-tooltip-key"
      className={cn("inline-block h-0 w-[12px] shrink-0 border-t-2", shape === "dashed" && "border-dashed")}
      style={{ borderColor: color }}
    />
  )
}

function ChartTooltip({
  className,
  title,
  rows = [],
  total,
  totalLabel = "Total",
  footer,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  /** Mono heading, usually the x label (date or edition). */
  title?: React.ReactNode
  rows?: ChartTooltipRow[]
  /** Summary row under a 2px ink total rule. */
  total?: React.ReactNode
  totalLabel?: React.ReactNode
  /** Folio note at the bottom. */
  footer?: React.ReactNode
}) {
  return (
    <div
      data-slot="chart-tooltip"
      className={cn("dr-overlay grid w-max min-w-[140px] gap-[6px] rounded-none px-[12px] py-[8px] text-[12px]", className)}
      {...props}
    >
      {title != null && (
        <span data-slot="chart-tooltip-title" className="dr-label border-b border-foreground/40 pb-[4px] text-muted-foreground">
          {title}
        </span>
      )}
      {rows.map((row, i) => (
        <span key={i} data-slot="chart-tooltip-row" className="flex items-center gap-[8px] whitespace-nowrap">
          <ChartTooltipKey color={row.color ?? chartColor(i)} shape={row.shape} />
          <span className="dr-label flex-1 text-muted-foreground">{row.label}</span>
          <b className="dr-num pl-[8px] text-[11px] font-bold text-foreground">{row.value}</b>
        </span>
      ))}
      {children}
      {total != null && (
        <span
          data-slot="chart-tooltip-total"
          className="mt-[2px] flex items-center gap-[8px] border-t-2 border-(--dr-rule) pt-[6px] whitespace-nowrap"
        >
          <span className="dr-label flex-1 text-foreground">{totalLabel}</span>
          <b className="dr-num pl-[8px] text-[11px] font-bold text-foreground">{total}</b>
        </span>
      )}
      {footer != null && (
        <span data-slot="chart-tooltip-footer" className="dr-folio text-muted-foreground">
          {footer}
        </span>
      )}
    </div>
  )
}

export { ChartTooltip, ChartTooltipKey }
export type { ChartTooltipRow }
