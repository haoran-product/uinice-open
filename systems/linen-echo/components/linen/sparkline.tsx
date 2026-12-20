/**
 * Sparkline · Linen Echo
 * Minimal crisp inline SVG studio trend line with restrained 6% area tint and solid end cap.
 */

import * as React from "react"

import { cn } from "@/lib/utils"

function Sparkline({
  className,
  data,
  trend,
  color,
  height = 28,
  width = 88,
  "aria-label": ariaLabel = "Trend sparkline",
  ...props
}: React.ComponentProps<"svg"> & {
  data: number[]
  trend?: "up" | "down" | "neutral"
  color?: string
  height?: number
  width?: number
}) {
  const stroke =
    color ??
    (trend === "up"
      ? "var(--le-ok)"
      : trend === "down"
        ? "var(--le-bad)"
        : "var(--chart-1)")

  const pts = data.length > 1 ? data : [0, data[0] ?? 0]
  const lo = Math.min(...pts)
  const hi = Math.max(...pts)
  const span = hi - lo || 1
  const pad = 3
  const coords = pts.map((v, i) => ({
    x: pad + (i / (pts.length - 1)) * (width - pad * 2),
    y: pad + (1 - (v - lo) / span) * (height - pad * 2),
  }))
  const line = coords.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ")
  const fill = `${line} L ${coords[coords.length - 1].x.toFixed(1)},${height - pad} L ${coords[0].x.toFixed(1)},${height - pad} Z`

  return (
    <svg
      data-slot="sparkline"
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={ariaLabel}
      className={cn("inline-block shrink-0 overflow-visible", className)}
      {...props}
    >
      <path d={fill} fill={stroke} fillOpacity={0.08} />
      <path d={line} fill="none" stroke={stroke} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export { Sparkline }
