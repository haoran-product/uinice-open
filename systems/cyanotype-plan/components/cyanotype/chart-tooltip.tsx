import * as React from "react"

import { cn } from "@/lib/utils"
import { chartColor } from "@/components/cyanotype/donut-chart"

/**
 * Chart Tooltip · Cyanotype Plan
 * Blueprint coordinate telemetry readout (.hb-overlay + 2px primary top channel bar):
 *  10px mono title over a 0.5px hairline, bordered colour markers + tabular IBM Plex Mono figures,
 * and an optional ruled total row.
 *   <ChartTooltip title="Mar 14" rows={[{ label: "Revenue", value: "$12.4k" }]} total="$22.2k" />
 */

type ChartTooltipRow = {
  label: React.ReactNode
  value: React.ReactNode
  color?: string
  shape?: "square" | "line" | "dashed"
}

function ChartTooltipKey({ color, shape = "square" }: { color: string; shape?: ChartTooltipRow["shape"] }) {
  return shape === "square" ? (
    <i aria-hidden data-slot="chart-tooltip-key" className="inline-block size-[8px] shrink-0 rounded-(--hb-r-check) border border-(--hb-rule)/50" style={{ background: color }} />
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
        "hb-overlay hb-node grid w-max min-w-[152px] gap-(--hb-gap-tight) border-t-2 border-t-primary px-(--hb-pad-zone) py-[10px] font-hb-sans text-[12px] leading-[16px]",
        className
      )}
      {...props}
    >
      {title != null && (
        <span data-slot="chart-tooltip-title" className="hb-coord hb-rule pb-[6px] text-(--hb-ink-dim)">
          {title}
        </span>
      )}
      {rows.map((row, i) => (
        <span key={i} data-slot="chart-tooltip-row" className="flex items-center gap-(--hb-gap-item) whitespace-nowrap">
          <ChartTooltipKey color={row.color ?? chartColor(i)} shape={row.shape} />
          <span className="flex-1 text-muted-foreground">{row.label}</span>
          <b className="hb-num ps-(--hb-gap-ctrl) font-hb-mono text-[11px] font-semibold text-foreground">{row.value}</b>
        </span>
      ))}
      {children}
      {total != null && (
        <span
          data-slot="chart-tooltip-total"
          className="mt-[2px] flex items-center gap-(--hb-gap-item) border-t-[0.5px] border-(--hb-hair) pt-[6px] whitespace-nowrap"
        >
          <span className="hb-coord flex-1 text-foreground">{totalLabel}</span>
          <b className="hb-num ps-(--hb-gap-ctrl) font-hb-mono text-[11px] font-semibold text-(--hb-brand-text)">{total}</b>
        </span>
      )}
      {footer != null && <span data-slot="chart-tooltip-footer" className="hb-coord text-(--hb-ink-dim)">{footer}</span>}
    </div>
  )
}

export { ChartTooltip, ChartTooltipKey }
export type { ChartTooltipRow }
