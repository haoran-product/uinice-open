"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { LineChart, type LineChartProps } from "@/components/riso/line-chart"

/**
 * Area Chart · Riso Press
 * Single spot-ink curve (drum-1 carmine by default) over a 5px SVG halftone dot screen and 2px ink baseline,
 * with square hover markers, 9px mono axes, and keyboard arrow inspection via LineChart.
 * <AreaChart data={sheets} labels={months} label="Sheets pulled" height={180} yAxis />
 */
function AreaChart({
  data,
  label = "Series",
  color = "var(--chart-1)",
  legend = false,
  className,
  "aria-label": ariaLabel,
  ...props
}: Omit<LineChartProps, "series"> & {
  data: number[]
  /** Series name printed in the proof tooltip. */
  label?: string
  color?: string
}) {
  const singleSeries = React.useMemo(() => [{ label, data, color, area: true }], [label, data, color])

  return (
    <LineChart
      data-slot="area-chart"
      className={cn("border-t border-foreground/40 pt-[10px]", className)}
      series={singleSeries}
      legend={legend}
      aria-label={ariaLabel ?? `${label} halftone area plot`}
      {...props}
    />
  )
}

export { AreaChart }
