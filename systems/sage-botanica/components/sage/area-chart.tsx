"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { LineChart, type LineChartProps } from "@/components/sage/line-chart"

/**
 * Area Chart · Sage Botanica
 * Single-series botanical area plot in `--chart-1` sage green over a soft vertical dew fade and `--sb-vein` top rule,
 * inheriting LineChart's dashed leaf-vein gridlines, Outfit tabular axes, and leaf-cut canopy tooltip.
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
  /** Series name, shown in the canopy tooltip. */
  label?: string
  color?: string
}) {
  const singleSeries = React.useMemo(() => [{ label, data, color, area: true }], [label, data, color])

  return (
    <LineChart
      data-slot="area-chart"
      className={cn("border-t border-(--sb-vein) pt-[10px]", className)}
      series={singleSeries}
      legend={legend}
      aria-label={ariaLabel ?? `${label} botanical area chart`}
      {...props}
    />
  )
}

export { AreaChart }
