"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { LineChart, type LineChartProps } from "@/components/citron/line-chart"

/**
 * Area Chart · Citron Block
 * Single-series neo-brutal area plot on LineChart: 2px top structural rule, 2.5px crisp stroke in citron
 * (`--chart-1`), bold translucent citron fill, 2px black crosshair, square black-outlined vertex dot, and
 * hard-shadowed `.cb-overlay` tooltip.
 */
function AreaChart({
  className,
  data,
  label = "Value",
  color = "var(--chart-1)",
  legend = false,
  "aria-label": ariaLabel,
  ...props
}: Omit<LineChartProps, "series"> & {
  data: number[]
  label?: string
  color?: string
}) {
  const singleSeries = React.useMemo(
    () => [{ label, data, color, area: true }],
    [label, data, color]
  )

  return (
    <LineChart
      data-slot="area-chart"
      className={cn("border-t-2 border-border pt-[12px]", className)}
      series={singleSeries}
      legend={legend}
      aria-label={ariaLabel ?? `${label} citron block area chart`}
      {...props}
    />
  )
}

export { AreaChart }
