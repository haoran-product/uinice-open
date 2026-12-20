import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Sparkline · Helios HUD
 * Micro oscilloscope strip (34px --hh-ctl) framed with corner hairline border, dashed mid-level reticle,
 * start/end boundary ticks, miter-joined signal line, optional area wash, and square start/end target markers.
 * Usage: <Sparkline data={[8, 14, 12, 26, 22, 34, 40]} className="h-(--hh-ctl)" />
 */
function Sparkline({
  className,
  data,
  trend,
  color,
  fill = false,
  strokeWidth = 1.75,
  "aria-label": ariaLabel,
  ...props
}: Omit<React.ComponentProps<"svg">, "fill"> & {
  data: number[]
  trend?: "up" | "down" | "neutral"
  color?: string
  fill?: boolean
  strokeWidth?: number
}) {
  const values = data.filter(Number.isFinite)
  const lo = values.length ? Math.min(...values) : 0
  const hi = values.length ? Math.max(...values) : 1
  const span = hi - lo || 1
  const n = data.length
  const x = (i: number) => (n <= 1 ? 50 : 3 + (i / (n - 1)) * 93)
  const y = (v: number) => 12 + (1 - (v - lo) / span) * 76
  const points = data.map((v, i) => `${x(i).toFixed(2)},${y(v).toFixed(2)}`).join(" ")
  const firstX = n > 0 ? x(0) : 50
  const firstY = n > 0 ? y(data[0]) : 50
  const lastX = n > 0 ? x(n - 1) : 50
  const lastY = n > 0 ? y(data[n - 1]) : 50

  const direction =
    trend ?? (n > 1 && data[n - 1] > data[0] ? "up" : n > 1 && data[n - 1] < data[0] ? "down" : "neutral")
  const stroke =
    color ?? (direction === "up" ? "var(--hh-success)" : direction === "down" ? "var(--destructive)" : "var(--primary)")

  return (
    <svg
      data-slot="sparkline"
      data-trend={direction}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      role="img"
      aria-label={ariaLabel ?? `Trend ${direction}${n > 1 ? `, from ${data[0]} to ${data[n - 1]}` : ""}`}
      className={cn(
        "hh-brackets block h-(--hh-ctl) w-full overflow-visible rounded-none border-(length:--hh-frame) border-border bg-surface-2/60",
        className
      )}
      {...props}
    >
      <line x1="0" y1="25" x2="100" y2="25" stroke="var(--border)" strokeWidth="1" strokeDasharray="1 5" vectorEffect="non-scaling-stroke" />
      <line x1="0" y1="50" x2="100" y2="50" stroke="var(--border)" strokeWidth="1" strokeDasharray="2 4" vectorEffect="non-scaling-stroke" />
      <line x1="0" y1="75" x2="100" y2="75" stroke="var(--border)" strokeWidth="1" strokeDasharray="1 5" vectorEffect="non-scaling-stroke" />
      <line x1={lastX} y1="0" x2={lastX} y2="100" stroke="var(--hh-cyan)" strokeWidth="1" strokeOpacity="0.45" strokeDasharray="2 3" vectorEffect="non-scaling-stroke" />
      {fill && n > 1 && <polygon points={`3,96 ${points} 96,96`} fill={stroke} fillOpacity={0.16} />}
      <polyline
        points={points}
        fill="none"
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinejoin="miter"
        strokeLinecap="square"
        vectorEffect="non-scaling-stroke"
      />
      {n > 1 && (
        <rect
          x={firstX - 1.5}
          y={firstY - 3.5}
          width={3}
          height={7}
          fill="var(--card)"
          stroke={stroke}
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
      )}
      {n > 0 && (
        <rect
          x={lastX - 2.2}
          y={lastY - 5}
          width={4.4}
          height={10}
          fill={stroke}
          stroke="var(--background)"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
      )}
    </svg>
  )
}

export { Sparkline }
