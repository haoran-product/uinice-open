import * as React from "react"

import { cn } from "@/lib/utils"
import { chartColor } from "@/components/carbon/donut-chart"

/**
 * Chart Tooltip · Carbon Edge
 * Measured IBM Carbon v11 floating data readout (.ce-float): 0px sharp card crowned with a 2px IBM Blue top border, 0 2px 6px rgba(0,0,0,0.3) drop shadow, sharp square colour swatches, and 12px IBM Plex Mono tabular values.
 *   <ChartTooltip title="Mar 14" rows={[{ label: "Revenue", value: "$12.4k" }, { label: "Last month", value: "$9.8k", shape: "dashed" }]} total="$22.2k" />
 */

type ChartTooltipRow = {
  label: React.ReactNode
  value: React.ReactNode
  color?: string
  shape?: "square" | "line" | "dashed"
}

function ChartTooltipKey({ color, shape = "square" }: { color: string; shape?: ChartTooltipRow["shape"] }) {
  return shape === "square" ? (
    <i aria-hidden data-slot="chart-tooltip-key" className="inline-block size-2.5 shrink-0 rounded-none" style={{ background: color }} />
  ) : (
    <i
      aria-hidden
      data-slot="chart-tooltip-key"
      className={cn("inline-block h-0 w-3 shrink-0 border-t-2", shape === "dashed" && "border-dashed")}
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
        "ce-float grid w-max min-w-36 gap-1.5 border-t-2 border-t-(--ce-brand) p-3 text-[12px] leading-[16px] tracking-[0.32px]",
        className
      )}
      {...props}
    >
      {title != null && (
        <span data-slot="chart-tooltip-title" className="ce-meta border-b border-(--ce-rule) pb-1 font-semibold text-foreground">
          {title}
        </span>
      )}
      {rows.map((row, i) => (
        <span key={i} data-slot="chart-tooltip-row" className="flex items-center gap-2 whitespace-nowrap">
          <ChartTooltipKey color={row.color ?? chartColor(i)} shape={row.shape} />
          <span className="flex-1 text-(--ce-ink-secondary)">{row.label}</span>
          <b className="ce-meta ce-num pl-3 font-semibold text-foreground">{row.value}</b>
        </span>
      ))}
      {children}
      {total != null && (
        <span
          data-slot="chart-tooltip-total"
          className="mt-0.5 flex items-center gap-2 border-t border-(--ce-rule-subtle) pt-1.5 whitespace-nowrap"
        >
          <span className="flex-1 font-semibold text-foreground">{totalLabel}</span>
          <b className="ce-meta ce-num pl-3 font-semibold text-foreground">{total}</b>
        </span>
      )}
      {footer != null && <span data-slot="chart-tooltip-footer" className="ce-label text-(--ce-ink-helper)">{footer}</span>}
    </div>
  )
}

export { ChartTooltip, ChartTooltipKey }
export type { ChartTooltipRow }
