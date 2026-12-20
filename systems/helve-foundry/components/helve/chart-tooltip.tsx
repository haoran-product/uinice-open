import * as React from "react"

import { cn } from "@/lib/utils"
import { chartColor } from "@/components/helve/donut-chart"

/**
 * Chart Tooltip · Helve Foundry
 * Floating Swiss specimen readout (.ha-overlay) crowned by a 1px hairline rule:  IBM Plex Mono title,
 * square-cut 8px swatch keys (or 2px line/dashed keys), muted series labels, and tabular mono figures.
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
    <i aria-hidden data-slot="chart-tooltip-key" className="inline-block size-[8px] shrink-0 rounded-(--ha-ctl-r)" style={{ background: color }} />
  ) : (
    <i
      aria-hidden
      data-slot="chart-tooltip-key"
      className={cn("inline-block h-0 w-[12px] shrink-0 border-t", shape === "dashed" && "border-dashed")}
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
  /** Small  mono heading, usually the x label (a date, a category). */
  title?: React.ReactNode
  rows?: ChartTooltipRow[]
  /** Value for the summary row under a hairline. */
  total?: React.ReactNode
  totalLabel?: React.ReactNode
  /** Muted note at the bottom, e.g. "vs. last month". */
  footer?: React.ReactNode
}) {
  return (
    <div
      data-slot="chart-tooltip"
      className={cn(
        "ha-overlay grid w-max min-w-[132px] gap-[6px] rounded-(--ha-ctl-r) px-[12px] py-[10px] text-[12px] text-popover-foreground",
        className
      )}
      {...props}
    >
      {title != null && (
        <span data-slot="chart-tooltip-title" className="ha-meta text-(--ha-dim)">
          {title}
        </span>
      )}
      {rows.map((row, i) => (
        <span key={i} data-slot="chart-tooltip-row" className="flex items-center gap-[8px] whitespace-nowrap">
          <ChartTooltipKey color={row.color ?? chartColor(i)} shape={row.shape} />
          <span className="flex-1 text-muted-foreground">{row.label}</span>
          <b className="ha-num pl-[10px] font-ha-mono text-[12px] font-medium text-foreground">{row.value}</b>
        </span>
      ))}
      {children}
      {total != null && (
        <span
          data-slot="chart-tooltip-total"
          className="mt-[2px] flex items-center gap-[8px] border-t border-(--ha-hair) pt-[6px] whitespace-nowrap"
        >
          <span className="flex-1 font-medium text-foreground">{totalLabel}</span>
          <b className="ha-num pl-[10px] font-ha-mono text-[12px] font-semibold text-foreground">{total}</b>
        </span>
      )}
      {footer != null && (
        <span data-slot="chart-tooltip-footer" className="font-ha-mono text-[10px] text-(--ha-dim)">
          {footer}
        </span>
      )}
    </div>
  )
}

export { ChartTooltip, ChartTooltipKey }
export type { ChartTooltipRow }
