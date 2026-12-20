import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Sparkline · Cerulean Air
 * Measured directly from Cerulean Air's 84×22px KPI Spark Bars: crisp hairline vertical micro-bars (rx=1) rising from a clean baseline,
 * coloured by semantic trend (--ca-up / --ca-down / --chart-1); pass `fill` to render a smooth washed line instead.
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

  const direction =
    trend ?? (n > 1 && data[n - 1] > data[0] ? "up" : n > 1 && data[n - 1] < data[0] ? "down" : "neutral")
  const stroke =
    color ?? (direction === "up" ? "var(--ca-up)" : direction === "down" ? "var(--ca-down)" : "var(--chart-1)")

  if (fill) {
    const x = (i: number) => (n <= 1 ? 50 : (i / (n - 1)) * 100)
    const y = (v: number) => 6 + (1 - (v - lo) / span) * 88
    const points = data.map((v, i) => `${x(i).toFixed(3)},${y(v).toFixed(3)}`).join(" ")
    return (
      <svg
        data-slot="sparkline"
        data-trend={direction}
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        role="img"
        aria-label={ariaLabel ?? `Trend ${direction}${n > 1 ? `, from ${data[0]} to ${data[n - 1]}` : ""}`}
        className={cn("block h-[24px] w-[88px] overflow-visible", className)}
        {...props}
      >
        {n > 1 && <polygon points={`0,100 ${points} 100,100`} fill={stroke} fillOpacity={0.14} />}
        <polyline
          points={points}
          fill="none"
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    )
  }

  const step = n > 0 ? 100 / n : 100
  const barW = Math.max(1.8, Math.min(4.5, step * 0.48))

  return (
    <svg
      data-slot="sparkline"
      data-trend={direction}
      viewBox="0 0 100 28"
      preserveAspectRatio="none"
      role="img"
      aria-label={ariaLabel ?? `Spark bars ${direction}${n > 1 ? `, from ${data[0]} to ${data[n - 1]}` : ""}`}
      className={cn("block h-[24px] w-[88px] overflow-visible", className)}
      {...props}
    >
      {data.map((v, i) => {
        const ratio = Number.isFinite(v) ? (v - lo) / span : 0
        const h = Math.max(3.5, 4 + ratio * 23)
        const bx = i * step + (step - barW) / 2
        return (
          <rect
            key={i}
            x={bx.toFixed(2)}
            y={(28 - h).toFixed(2)}
            width={barW.toFixed(2)}
            height={h.toFixed(2)}
            rx={1.2}
            fill={stroke}
            fillOpacity={0.38 + (i / Math.max(1, n - 1)) * 0.62}
          />
        )
      })}
    </svg>
  )
}

export { Sparkline }
