"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { LineChart, type LineChartProps } from "@/components/helios/line-chart"

/**
 * Area Chart · Helios HUD
 * Single-series telemetry signal framed in a 1.5px bracketed HUD housing with a live mono header readout.
 * Renders the primary chart-1 trace over a translucent signal fill with 1px dashed gridlines, tabular mono ticks,
 * and square active markers via LineChart.
 * Usage: <AreaChart data={revenue} labels={months} label="Revenue" formatValue={usd} height={180} />
 */
function AreaChart({
  className,
  data,
  label = "Value",
  color = "var(--chart-1)",
  legend = false,
  formatValue,
  ...props
}: Omit<LineChartProps, "series"> & {
  data: number[]
  /** Series name, shown in the header readout and tooltip. */
  label?: string
  color?: string
}) {
  const finite = data.filter(Number.isFinite)
  const latest = finite.length ? finite[finite.length - 1] : null
  const peak = finite.length ? Math.max(...finite) : null
  const fmt = formatValue ?? ((v: number) => new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(v))

  return (
    <div
      data-slot="area-chart"
      className={cn(
        "hh-brackets hh-rail-top grid w-full min-w-0 border-(length:--hh-frame) border-(--hh-sheet-line) bg-card pt-(--hh-rail)",
        className
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-(--hh-gap-led) border-b-(length:--hh-hair) border-border bg-surface-2 px-(--hh-pad-chip) py-(--hh-gap-led) font-hh-mono text-hh-micro tracking-[0.08em] uppercase">
        <span className="inline-flex items-center gap-(--hh-gap-led) font-semibold text-foreground">
          <i aria-hidden className="hh-dot" style={{ color }} />
          <span>// {label}</span>
        </span>
        <span className="flex items-center gap-(--hh-gap-chip) text-muted-foreground tabular-nums">
          {peak !== null && <span>PK {fmt(peak)}</span>}
          {latest !== null && <b className="text-(--hh-brand-text)">NOW {fmt(latest)}</b>}
        </span>
      </div>
      <div className="p-(--hh-pad-chip)">
        <LineChart
          series={[{ label, data, color, area: true }]}
          legend={legend}
          formatValue={formatValue}
          aria-label={props["aria-label"] ?? `Area chart, ${label}`}
          className="border-0 bg-transparent p-0 [background-image:none]"
          {...props}
        />
      </div>
    </div>
  )
}

export { AreaChart }
