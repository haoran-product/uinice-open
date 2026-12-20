"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { LineChart, type LineChartProps } from "@/components/cerulean/line-chart"

/**
 * Area Chart · Cerulean Air
 * Luminous cerulean sky-wash area plot on LineChart's engine: framed in a 16px --ca-sunken sky-mist bed
 * (or transparent over .ca-atmos with surface="atmos"), with a 1.75px chart-1 stroke, soft vertical sky wash,
 * 12px --ca-muted-2 ticks, and a 16px .ca-float interactive tooltip.
 */
function AreaChart({
  data,
  label = "Value",
  color = "var(--chart-1)",
  legend = false,
  surface = "default",
  className,
  "aria-label": ariaLabel,
  ...props
}: Omit<LineChartProps, "series"> & {
  data: number[]
  label?: string
  color?: string
  surface?: "default" | "atmos"
}) {
  const strokeColor = surface === "atmos" && color === "var(--chart-1)" ? "#ffffff" : color

  return (
    <LineChart
      data-slot="area-chart"
      data-surface={surface}
      series={[{ label, data, color: strokeColor, area: true }]}
      legend={legend}
      aria-label={ariaLabel ?? `Area chart, ${label}`}
      className={cn(
        surface === "atmos"
          ? "rounded-[20px] bg-white/10 p-[14px] text-white/85"
          : "rounded-[16px] bg-(--ca-sunken)/45 p-[14px]",
        className
      )}
      {...props}
    />
  )
}

export { AreaChart }
