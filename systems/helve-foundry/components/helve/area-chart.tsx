"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { LineChart, type LineChartProps } from "@/components/helve/line-chart"

/**
 * Area Chart · Helve Foundry
 * Single-series Swiss specimen area plot crowned by a 1px hairline rule: 1.75px chart-1 mitered curve over a
 * vertical wash, IBM Plex Mono ticks, square-cut crosshair markers, and an .ha-overlay readout tooltip.
 *   <AreaChart data={revenue} labels={months} label="Revenue" formatValue={usd} height={180} />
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
  /** Series name, shown in the specimen tooltip. */
  label?: string
  color?: string
}) {
  const single = React.useMemo(() => [{ label, data, color, area: true }], [label, data, color])

  return (
    <div
      data-slot="area-chart"
      className={cn("grid w-full min-w-0 gap-[8px] pt-[10px]", className)}
    >
      <div className="flex items-center justify-between gap-[8px]">
        <span className="ha-index font-ha-mono text-[10px] text-(--ha-dim)">
          {label}
        </span>
        <span className="ha-num font-ha-mono text-[10px] text-(--ha-dim)">
          {data.length} PTS
        </span>
      </div>
      <LineChart
        series={single}
        legend={legend}
        aria-label={ariaLabel ?? `${label} specimen area plot`}
        {...props}
      />
    </div>
  )
}

export { AreaChart }
