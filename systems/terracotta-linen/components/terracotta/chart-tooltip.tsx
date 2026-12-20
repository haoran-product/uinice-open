import * as React from "react"

import { cn } from "@/lib/utils"
import { chartColor } from "@/components/terracotta/donut-chart"

/**
 * Chart Tooltip · Terracotta Linen
 * Floating 10px-radius 0.5px-hairline value card with measured float elevation (`shadow-tl-float`):
 * tertiary charcoal heading, 2px-radius square or 1.75px line colour keys, tabular monospace values, and 0.5px total rule.
 *   <ChartTooltip title="Mar 14" rows={[{ label: "Revenue", value: "$12.4k" }, { label: "Last month", value: "$9.8k", shape: "dashed" }]} total="$22.2k" />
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
    <i aria-hidden data-slot="chart-tooltip-key" className="inline-block size-[8px] shrink-0 rounded-[2px]" style={{ background: color }} />
  ) : (
    <i
      aria-hidden
      data-slot="chart-tooltip-key"
      className={cn("inline-block h-0 w-[10px] shrink-0 border-t-[1.75px]", shape === "dashed" && "border-dashed")}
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
  /** Small muted heading, usually the x label (a date, a category). */
  title?: React.ReactNode
  rows?: ChartTooltipRow[]
  /** Value for the summary row under a 0.5px hairline. */
  total?: React.ReactNode
  totalLabel?: React.ReactNode
  /** Muted note at the bottom, e.g. "vs. last month". */
  footer?: React.ReactNode
}) {
  return (
    <div
      data-slot="chart-tooltip"
      className={cn("tl-chart-tip w-max", className)}
      {...props}
    >
      {title != null && (
        <span data-slot="chart-tooltip-title" className="tl-meta text-(--tl-ink-3)">
          {title}
        </span>
      )}
      {rows.map((row, i) => (
        <span key={i} data-slot="chart-tooltip-row" className="flex items-center gap-(--tl-gap-sm) whitespace-nowrap">
          <ChartTooltipKey color={row.color ?? chartColor(i)} shape={row.shape} />
          <span className="flex-1 text-(--tl-ink-2)">{row.label}</span>
          <b className="pl-[8px] font-tl-mono font-medium text-foreground tabular-nums">{row.value}</b>
        </span>
      ))}
      {children}
      {total != null && (
        <span
          data-slot="chart-tooltip-total"
          className="tl-rule mt-[4px] flex items-center gap-(--tl-gap-sm) pt-[6px] whitespace-nowrap"
        >
          <span className="flex-1 font-medium text-foreground">{totalLabel}</span>
          <b className="pl-[8px] font-tl-mono font-semibold text-foreground tabular-nums">{total}</b>
        </span>
      )}
      {footer != null && (
        <span data-slot="chart-tooltip-footer" className="text-(length:--tl-text-2xs) text-(--tl-ink-3)">
          {footer}
        </span>
      )}
    </div>
  )
}

export { ChartTooltip, ChartTooltipKey }
export type { ChartTooltipRow }
