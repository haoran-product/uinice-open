import * as React from "react"

import { cn } from "@/lib/utils"
import { chartColor } from "@/components/citron/donut-chart"

/**
 * Chart Tooltip · Citron Block
 * Hard-shadowed neo-brutal chart readout (.cb-overlay): 2px solid black border, 5px corners, 4px 4px shadow,
 * DM Mono uppercase title, 10×10px black-bordered square series keys, and a 2px-ruled bold total row.
 */

type ChartTooltipRow = {
  label: React.ReactNode
  value: React.ReactNode
  color?: string
  shape?: "square" | "line" | "dashed"
}

function ChartTooltipKey({ color, shape = "square" }: { color: string; shape?: ChartTooltipRow["shape"] }) {
  return shape === "square" ? (
    <i aria-hidden data-slot="chart-tooltip-key" className="inline-block size-[10px] shrink-0 rounded-none border-[1.5px] border-border" style={{ background: color }} />
  ) : (
    <i
      aria-hidden
      data-slot="chart-tooltip-key"
      className={cn("inline-block h-0 w-[12px] shrink-0 border-t-[2.5px]", shape === "dashed" && "border-dashed")}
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
  title?: React.ReactNode
  rows?: ChartTooltipRow[]
  total?: React.ReactNode
  totalLabel?: React.ReactNode
  footer?: React.ReactNode
}) {
  return (
    <div
      data-slot="chart-tooltip"
      className={cn(
        "cb-overlay grid w-max min-w-[140px] gap-[6px] px-[12px] py-[10px] text-[12px] leading-[16px]",
        className
      )}
      {...props}
    >
      {title != null && <span data-slot="chart-tooltip-title" className="cb-mono-tag text-[10px] text-ink-dim">{title}</span>}
      {rows.map((row, i) => (
        <span key={i} data-slot="chart-tooltip-row" className="flex items-center gap-[8px] whitespace-nowrap">
          <ChartTooltipKey color={row.color ?? chartColor(i)} shape={row.shape} />
          <span className="flex-1 font-medium text-ink-dim">{row.label}</span>
          <b className="cb-figure pl-[10px] font-cb-mono font-bold text-foreground">{row.value}</b>
        </span>
      ))}
      {children}
      {total != null && (
        <span
          data-slot="chart-tooltip-total"
          className="mt-[2px] flex items-center gap-[8px] border-t-2 border-border pt-[8px] whitespace-nowrap"
        >
          <span className="flex-1 font-bold text-foreground">{totalLabel}</span>
          <b className="cb-figure pl-[10px] font-cb-mono font-extrabold text-foreground">{total}</b>
        </span>
      )}
      {footer != null && <span data-slot="chart-tooltip-footer" className="cb-mono-tag text-[10px] text-ink-dim">{footer}</span>}
    </div>
  )
}

export { ChartTooltip, ChartTooltipKey }
export type { ChartTooltipRow }
