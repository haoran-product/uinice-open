"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { LineChart, type LineChartProps } from "@/components/terracotta/line-chart"

/**
 * Area Chart · Terracotta Linen
 * Single-series terracotta (`--chart-1`) 1.75px curve over a warm fading area wash and 0.5px top editorial rule,
 * inheriting LineChart's 0.5px dashed charcoal gridlines, 12px monospace axes, and 10px-radius floating hairline tooltip.
 *   <AreaChart data={revenue} labels={months} label="Revenue" formatValue={usd} height={180} />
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
  /** Series name, shown in the tooltip. */
  label?: string
  color?: string
}) {
  const single = React.useMemo(() => [{ label, data, color, area: true }], [label, data, color])

  return (
    <LineChart
      data-slot="area-chart"
      className={cn("tl-rule tl-folio-well rounded-[8px] border-(length:--tl-hair-w) border-(--tl-hair) bg-(--tl-linen)/45 px-[10px] pt-[12px] pb-[8px]", className)}
      series={single}
      legend={legend}
      aria-label={ariaLabel ?? `Area chart, ${label}`}
      {...props}
    />
  )
}

export { AreaChart }
