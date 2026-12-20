"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { LineChart, type LineChartProps } from "@/components/carbon/line-chart"

/**
 * Area Chart · Carbon Edge
 * Single-series IBM Carbon area plot: crisp 2px mitered IBM Blue (--chart-1) line over a flat-to-transparent tint fill, 1px structural gridlines, and 12px IBM Plex Mono axis ticks.
 * Usage: <AreaChart data={revenue} labels={months} label="Revenue" formatValue={usd} height={180} />
 */
function AreaChart({
  data,
  label = "Value",
  color = "var(--chart-1)",
  legend = false,
  className,
  ...props
}: Omit<LineChartProps, "series"> & {
  data: number[]
  /** Series name, shown in the Carbon floating tooltip. */
  label?: string
  color?: string
}) {
  return (
    <LineChart
      data-slot="area-chart"
      series={[{ label, data, color, area: true }]}
      legend={legend}
      aria-label={props["aria-label"] ?? `Area chart, ${label}`}
      className={cn("ce-num rounded-none font-ce-sans text-[12px] leading-[16px] tracking-[0.32px] text-foreground", className)}
      {...props}
    />
  )
}

export { AreaChart }
