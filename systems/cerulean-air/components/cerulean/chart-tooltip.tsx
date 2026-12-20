import * as React from "react"

import { cn } from "@/lib/utils"
import { chartColor } from "@/components/cerulean/donut-chart"

/**
 * Chart Tooltip · Cerulean Air
 * 20px .ca-float hover value card with Cerulean Air Elevation/Float shadow, 10px Micro uppercase heading,
 * 8px circular colour dots, Outfit Light tabular figures, and a 10px sunken sky-mist total strip.
 */

type ChartTooltipRow = {
  label: React.ReactNode
  value: React.ReactNode
  color?: string
  shape?: "square" | "line" | "dashed"
}

function ChartTooltipKey({ color, shape = "square" }: { color: string; shape?: ChartTooltipRow["shape"] }) {
  return shape === "square" ? (
    <i aria-hidden data-slot="chart-tooltip-key" className="inline-block size-[8px] shrink-0 rounded-full" style={{ background: color }} />
  ) : (
    <i
      aria-hidden
      data-slot="chart-tooltip-key"
      className={cn("inline-block h-0 w-[12px] shrink-0 border-t-[1.75px]", shape === "dashed" && "border-dashed")}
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
        "ca-float grid w-max min-w-[144px] gap-[7px] rounded-[20px] px-[14px] py-[12px] text-[12px]",
        className
      )}
      {...props}
    >
      {title != null && <span data-slot="chart-tooltip-title" className="ca-micro uppercase">{title}</span>}
      {rows.map((row, i) => (
        <span key={i} data-slot="chart-tooltip-row" className="flex items-center gap-[8px] whitespace-nowrap">
          <ChartTooltipKey color={row.color ?? chartColor(i)} shape={row.shape} />
          <span className="flex-1 text-muted-foreground">{row.label}</span>
          <b className="pl-[10px] font-ca-display font-normal text-foreground tabular-nums">{row.value}</b>
        </span>
      ))}
      {children}
      {total != null && (
        <span
          data-slot="chart-tooltip-total"
          className="mt-[2px] flex items-center gap-[8px] rounded-[10px] bg-(--ca-sunken) px-[10px] py-[6px] whitespace-nowrap"
        >
          <span className="flex-1 text-muted-foreground">{totalLabel}</span>
          <b className="pl-[8px] font-ca-display font-medium text-foreground tabular-nums">{total}</b>
        </span>
      )}
      {footer != null && <span data-slot="chart-tooltip-footer" className="text-[11px] text-(--ca-muted-2)">{footer}</span>}
    </div>
  )
}

export { ChartTooltip, ChartTooltipKey }
export type { ChartTooltipRow }
