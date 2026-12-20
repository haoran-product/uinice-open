"use client"

/**
 * AreaChart · Linen Echo
 * Studio area visualization built on LineChart with subtle 7% ink wash fill and optional
 * 16px optical-ring card frame (.le-ring-card).
 */

import * as React from "react"

import { LineChart, type LineChartProps, type LineChartSeries } from "@/components/linen/line-chart"
import { cn } from "@/lib/utils"

function AreaChart({
  className,
  series,
  data,
  label = "Listening sessions",
  color = "var(--chart-1)",
  framed = false,
  ...props
}: Omit<LineChartProps, "series" | "area"> & {
  series?: LineChartSeries[]
  data?: number[]
  label?: string
  color?: string
  framed?: boolean
}) {
  const resolvedSeries: LineChartSeries[] = series ?? [{ label, data: data ?? [], color }]
  return (
    <div
      data-slot="area-chart"
      className={cn(framed && "le-ring-card p-[16px]", className)}
    >
      <LineChart series={resolvedSeries} area {...props} />
    </div>
  )
}

export { AreaChart }
