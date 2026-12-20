import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Sparkline · Citron Block
 * Sharp-cornered neo-brutal trend polyline (2.5px stroke, miter joins) anchored to a 2px black
 * bottom baseline with a black-outlined square terminal node. Uses semantic ok/destructive/ink-dim
 * strokes unless overridden by `trend` or `color`.
 */
function Sparkline({
  className,
  data,
  trend,
  color,
  fill = false,
  strokeWidth = 2.5,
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
  const x = (i: number) => (n <= 1 ? 50 : (i / (n - 1)) * 96 + 2)
  const y = (v: number) => 10 + (1 - (v - lo) / span) * 78
  const points = data.map((v, i) => `${x(i).toFixed(3)},${y(v).toFixed(3)}`).join(" ")
  const lastX = n > 0 ? x(n - 1) : 50
  const lastY = n > 0 ? y(data[n - 1]) : 50

  const direction =
    trend ??
    (n > 1 && data[n - 1] > data[0] ? "up" : n > 1 && data[n - 1] < data[0] ? "down" : "neutral")
  const stroke =
    color ??
    (direction === "up"
      ? "var(--cb-ok)"
      : direction === "down"
        ? "var(--destructive)"
        : "var(--cb-ink-dim)")

  return (
    <svg
      data-slot="sparkline"
      data-trend={direction}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      role="img"
      aria-label={ariaLabel ?? `Trend ${direction}${n > 1 ? `, from ${data[0]} to ${data[n - 1]}` : ""}`}
      className={cn(
        "block h-[38px] w-full overflow-visible border-b-2 border-border pb-[4px]",
        className
      )}
      {...props}
    >
      {fill && n > 1 && (
        <polygon points={`2,94 ${points} 98,94`} fill={stroke} fillOpacity={0.18} />
      )}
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
          x={lastX - 3}
          y={lastY - 5}
          width={6}
          height={10}
          fill="var(--primary)"
          stroke="var(--cb-line)"
          strokeWidth={1.6}
          vectorEffect="non-scaling-stroke"
        />
      )}
    </svg>
  )
}

export { Sparkline }
