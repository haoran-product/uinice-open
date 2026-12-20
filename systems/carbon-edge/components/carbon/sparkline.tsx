import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Sparkline · Carbon Edge
 * Inline IBM Carbon trend line: crisp 1.5px mitered polyline with a square terminal endpoint marker in Carbon Green (--ce-success), Carbon Red (--ce-danger), or neutral helper ink.
 * Usage: <Sparkline data={[8, 14, 12, 26, 22, 34, 40]} className="h-9" />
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
  const x = (i: number) => (n <= 1 ? 50 : (i / (n - 1)) * 100)
  const y = (v: number) => 6 + (1 - (v - lo) / span) * 88
  const points = data.map((v, i) => `${x(i).toFixed(3)},${y(v).toFixed(3)}`).join(" ")

  const direction =
    trend ?? (n > 1 && data[n - 1] > data[0] ? "up" : n > 1 && data[n - 1] < data[0] ? "down" : "neutral")
  const stroke =
    color ?? (direction === "up" ? "var(--ce-success)" : direction === "down" ? "var(--ce-danger)" : "var(--ce-ink-helper)")

  const lastX = n > 0 ? x(n - 1) : 50
  const lastY = n > 0 ? y(data[n - 1]) : 50

  return (
    <svg
      data-slot="sparkline"
      data-trend={direction}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      role="img"
      aria-label={ariaLabel ?? `Trend ${direction}${n > 1 ? `, from ${data[0]} to ${data[n - 1]}` : ""}`}
      className={cn("block h-9 w-full overflow-visible rounded-none border-b border-(--ce-rule) bg-transparent text-(--ce-ink-helper)", className)}
      {...props}
    >
      <line
        x1={0}
        y1={50}
        x2={100}
        y2={50}
        stroke="var(--ce-rule)"
        strokeWidth={1}
        strokeDasharray="2 2"
        vectorEffect="non-scaling-stroke"
      />
      <line
        x1={0}
        y1={100}
        x2={100}
        y2={100}
        stroke="var(--ce-rule-strong)"
        strokeWidth={1}
        vectorEffect="non-scaling-stroke"
      />
      {fill && n > 1 && <polygon points={`0,100 ${points} 100,100`} fill={stroke} fillOpacity={0.12} />}
      <polyline
        points={points}
        fill="none"
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinejoin="miter"
        strokeLinecap="square"
        vectorEffect="non-scaling-stroke"
      />
      {n > 0 && (
        <rect
          x={lastX - 1.8}
          y={lastY - 4}
          width={3.6}
          height={8}
          fill={stroke}
          stroke="var(--ce-layer-01)"
          strokeWidth={0.8}
          vectorEffect="non-scaling-stroke"
        />
      )}
    </svg>
  )
}

export { Sparkline }
