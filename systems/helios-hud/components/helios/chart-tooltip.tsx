import * as React from "react"

import { cn } from "@/lib/utils"
import { chartColor } from "@/components/helios/donut-chart"

/**
 * Chart Tooltip · Helios HUD
 * Scrubber readout card: popover fill, 1.5px frame, four corner ticks (.hh-brackets) and the hard overlay offset shadow; no clip-path.
 * The title is a mono uppercase header strip ("// 14:20 UTC") ruled off by a 1px line.
 * Each row is a 7px square key (or a 3px line / dashed key), a mono uppercase channel name, a dotted leader and a right-aligned tabular value.
 * `total` closes the list under a 1.5px rule in gold; `footer` prints as a micro mono note.
 * Usage: <ChartTooltip title="14:20" rows={[{ label: "CPU", value: "62%" }]} total="62%" />
 */
type ChartTooltipRow = {
  label: React.ReactNode
  value: React.ReactNode
  color?: string
  shape?: "square" | "line" | "dashed"
}

function ChartTooltipKey({ color, shape = "square" }: { color: string; shape?: ChartTooltipRow["shape"] }) {
  return shape === "square" ? (
    <i aria-hidden data-slot="chart-tooltip-key" className="hh-dot" style={{ color }} />
  ) : (
    <i
      aria-hidden
      data-slot="chart-tooltip-key"
      className={cn("inline-block h-0 w-(--hh-tick) shrink-0 border-t-(length:--hh-rail)", shape === "dashed" && "border-dashed")}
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
        "hh-brackets flex w-max min-w-40 flex-col border-(length:--hh-frame) border-input bg-popover font-hh-mono text-hh-ctl tracking-[0.04em] text-popover-foreground shadow-hh-overlay",
        className
      )}
      {...props}
    >
      {title != null && (
        <span
          data-slot="chart-tooltip-title"
          className="flex items-center gap-(--hh-gap-led) border-b border-border px-(--hh-pad-chip) py-(--hh-gap-led) text-hh-meta tracking-[0.06em] uppercase text-(--hh-brand-text) before:text-(--hh-faint) before:content-['//']"
        >
          {title}
        </span>
      )}
      <span className="flex flex-col gap-(--hh-gap-led) px-(--hh-pad-chip) py-(--hh-gap-led)">
        {rows.map((row, i) => (
          <span key={i} data-slot="chart-tooltip-row" className="flex items-center gap-(--hh-gap-led) whitespace-nowrap">
            <ChartTooltipKey color={row.color ?? chartColor(i)} shape={row.shape} />
            <span className="text-hh-label uppercase text-muted-foreground">{row.label}</span>
            <span aria-hidden className="min-w-(--hh-tick) flex-1 self-end border-b border-dotted border-border" />
            <b className="text-right font-semibold tabular-nums text-foreground">{row.value}</b>
          </span>
        ))}
        {children}
      </span>
      {total != null && (
        <span
          data-slot="chart-tooltip-total"
          className="flex items-center gap-(--hh-gap-led) border-t-(length:--hh-frame) border-input px-(--hh-pad-chip) py-(--hh-gap-led) whitespace-nowrap"
        >
          <span className="flex-1 text-hh-label uppercase text-muted-foreground">{totalLabel}</span>
          <b className="font-hh-display text-hh-body font-bold tabular-nums text-(--hh-brand-text)">{total}</b>
        </span>
      )}
      {footer != null && (
        <span data-slot="chart-tooltip-footer" className="border-t border-border px-(--hh-pad-chip) py-1 text-hh-micro uppercase text-(--hh-faint)">
          {footer}
        </span>
      )}
    </div>
  )
}

export { ChartTooltip, ChartTooltipKey }
export type { ChartTooltipRow }
