"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { LineChart, type LineChartProps } from "@/components/cyanotype/line-chart"

/**
 * Area Chart · Cyanotype Plan
 * Single-series cyanotype blueprint elevation plot: 2px technical stroke over translucent blueprint wash,
 * dashed 0.5px coordinate frame (.hb-grid), 10px IBM Plex Mono axes, hollow hover node, and .hb-overlay tooltip.
 * Usage: <AreaChart data={revenue} labels={months} label="Revenue" formatValue={usd} height={180} />
 */
function AreaChart({
  data,
  label = "Value",
  color = "var(--chart-1)",
  legend = false,
  className,
  "aria-label": ariaLabel,
  ...props
}: Omit<LineChartProps, "series"> & {
  data: number[]
  /** Series name printed in the blueprint coordinate tooltip. */
  label?: string
  color?: string
}) {
  const singleSeries = React.useMemo(() => [{ label, data, color, area: true }], [label, data, color])

  return (
    <LineChart
      data-slot="area-chart"
      className={cn(
        "hb-node hb-grid rounded-(--hb-r-board) border-(--hb-rule) bg-card/95 p-(--hb-pad-zone) ",
        className
      )}
      series={singleSeries}
      legend={legend}
      aria-label={ariaLabel ?? `${label} cyanotype elevation plot`}
      {...props}
    />
  )
}

export { AreaChart }
