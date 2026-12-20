import * as React from "react"

import { cn } from "@/lib/utils"
import { chartColor } from "@/components/sage/donut-chart"

/**
 * Chart Tooltip · Sage Botanica
 * Floating leaf-cut canopy popover (`rounded-[14px] rounded-bl-[24px]`, 1px `--sb-vein` border, `shadow-sb-canopy`)
 * pairing a 9px uppercase spec title, rounded-square botanical colour keys, and Outfit tabular values.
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
    <i aria-hidden data-slot="chart-tooltip-key" className="inline-block size-[8px] shrink-0 rounded-[3px]" style={{ background: color }} />
  ) : (
    <i
      aria-hidden
      data-slot="chart-tooltip-key"
      className={cn("inline-block h-0 w-[10px] shrink-0 border-t-2", shape === "dashed" && "border-dashed")}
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
  /** Uppercase botanical spec heading, usually the x label (a date or category). */
  title?: React.ReactNode
  rows?: ChartTooltipRow[]
  /** Value for the summary row under a `--sb-vein` divider. */
  total?: React.ReactNode
  totalLabel?: React.ReactNode
  /** Muted note at the bottom, e.g. "vs. last month". */
  footer?: React.ReactNode
}) {
  return (
    <div
      data-slot="chart-tooltip"
      className={cn(
        "sb-canopy grid w-max min-w-[128px] gap-[5px] rounded-[14px] rounded-bl-[24px] border border-(--sb-vein) bg-popover px-[12px] py-[10px] text-[12px] text-popover-foreground shadow-sb-canopy",
        className
      )}
      {...props}
    >
      {title != null && (
        <span
          data-slot="chart-tooltip-title"
          className="sb-spec-label text-[9px] font-semibold uppercase tracking-[0.06em] text-(--sb-mist)"
        >
          {title}
        </span>
      )}
      {rows.map((row, i) => (
        <span key={i} data-slot="chart-tooltip-row" className="flex items-center gap-[8px] whitespace-nowrap">
          <ChartTooltipKey color={row.color ?? chartColor(i)} shape={row.shape} />
          <span className="flex-1 text-(--sb-mist)">{row.label}</span>
          <b className="pl-[8px] font-sb-display tabular-nums font-semibold text-foreground">{row.value}</b>
        </span>
      ))}
      {children}
      {total != null && (
        <span
          data-slot="chart-tooltip-total"
          className="mt-[2px] flex items-center gap-[8px] border-t border-(--sb-vein) pt-[6px] whitespace-nowrap"
        >
          <span className="flex-1 font-medium text-foreground">{totalLabel}</span>
          <b className="pl-[8px] font-sb-display tabular-nums font-semibold text-(--sb-brand-text)">{total}</b>
        </span>
      )}
      {footer != null && (
        <span data-slot="chart-tooltip-footer" className="text-[11px] text-(--sb-mist)">
          {footer}
        </span>
      )}
    </div>
  )
}

export { ChartTooltip, ChartTooltipKey }
export type { ChartTooltipRow }
