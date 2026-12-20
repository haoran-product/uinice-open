import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Sparkline · Cyanotype Plan
 * Blueprint 36px telemetry trace over a 0.5px dashed datum midline and solid baseline rule,
 * with optional fading blueprint gradient fill and a vertical dashed terminal datum line on the latest reading.
 * Usage: <Sparkline data={[8, 14, 12, 26, 22, 34, 40]} fill />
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
  /** Any CSS colour; overrides the semantic trend channel. */
  color?: string
  /** Translucent blueprint gradient under the trace. */
  fill?: boolean
  strokeWidth?: number
}) {
  const gradId = React.useId().replace(/:/g, "")
  const valid = data.filter(Number.isFinite)
  const low = valid.length ? Math.min(...valid) : 0
  const high = valid.length ? Math.max(...valid) : 1
  const span = high - low || 1
  const len = data.length
  const xAt = (i: number) => (len <= 1 ? 50 : (i / (len - 1)) * 100)
  const yAt = (v: number) => 8 + (1 - (v - low) / span) * 84
  const coords = data.map((v, i) => `${xAt(i).toFixed(2)},${yAt(v).toFixed(2)}`).join(" ")

  const direction =
    trend ?? (len > 1 && data[len - 1] > data[0] ? "up" : len > 1 && data[len - 1] < data[0] ? "down" : "neutral")
  const ink =
    color ?? (direction === "up" ? "var(--hb-success)" : direction === "down" ? "var(--destructive)" : "var(--muted-foreground)")
  const lastX = len > 0 ? xAt(len - 1) : 50

  return (
    <svg
      data-slot="sparkline"
      data-trend={direction}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      role="img"
      aria-label={ariaLabel ?? `Blueprint trend ${direction}${len > 1 ? `, ${data[0]} to ${data[len - 1]}` : ""}`}
      className={cn(
        "hb-zone block h-(--hb-h-ind) w-full overflow-visible rounded-(--hb-r-ctl) bg-(--hb-well)/30 px-[3px] py-[2px]",
        className
      )}
      {...props}
    >
      {fill && len > 1 && (
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={ink} stopOpacity={0.22} />
            <stop offset="100%" stopColor={ink} stopOpacity={0} />
          </linearGradient>
        </defs>
      )}
      <line
        x1={0}
        y1={50}
        x2={100}
        y2={50}
        stroke="var(--hb-hair)"
        strokeWidth={0.75}
        strokeDasharray="3 3"
        vectorEffect="non-scaling-stroke"
      />
      {len > 1 && (
        <line
          x1={lastX}
          y1={4}
          x2={lastX}
          y2={100}
          stroke="var(--hb-dash)"
          strokeWidth={0.75}
          strokeDasharray="2 2"
          vectorEffect="non-scaling-stroke"
        />
      )}
      {fill && len > 1 && <polygon points={`0,100 ${coords} 100,100`} fill={`url(#${gradId})`} />}
      <polyline
        points={coords}
        fill="none"
        stroke={ink}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}

export { Sparkline }
