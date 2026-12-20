import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Sparkline · Riso Press
 * Compact 34px print trace over a 1px ink baseline, square miter line, optional 4px halftone dot fill,
 * and a square ink end-stamp on the latest figure. Colour follows semantic `trend` (spark / destructive / muted) or custom `color`.
 * <Sparkline data={[8, 14, 12, 26, 22, 34, 40]} fill />
 */
function Sparkline({
  className,
  data,
  trend,
  color,
  fill = false,
  strokeWidth = 2,
  "aria-label": ariaLabel,
  ...props
}: Omit<React.ComponentProps<"svg">, "fill"> & {
  data: number[]
  trend?: "up" | "down" | "neutral"
  /** Any CSS colour; overrides the semantic trend ink. */
  color?: string
  /** Halftone dot screen under the trace. */
  fill?: boolean
  strokeWidth?: number
}) {
  const screenId = React.useId().replace(/:/g, "")
  const valid = data.filter(Number.isFinite)
  const low = valid.length ? Math.min(...valid) : 0
  const high = valid.length ? Math.max(...valid) : 1
  const range = high - low || 1
  const len = data.length
  const xAt = (i: number) => (len <= 1 ? 50 : (i / (len - 1)) * 100)
  const yAt = (v: number) => 6 + (1 - (v - low) / range) * 86
  const coords = data.map((v, i) => `${xAt(i).toFixed(2)},${yAt(v).toFixed(2)}`).join(" ")

  const dir =
    trend ?? (len > 1 && data[len - 1] > data[0] ? "up" : len > 1 && data[len - 1] < data[0] ? "down" : "neutral")
  const ink =
    color ?? (dir === "up" ? "var(--dr-spark)" : dir === "down" ? "var(--destructive)" : "var(--muted-foreground)")
  const lastX = len > 0 ? xAt(len - 1) : 50
  const lastY = len > 0 && Number.isFinite(data[len - 1]) ? yAt(data[len - 1]) : 50

  return (
    <svg
      data-slot="sparkline"
      data-trend={dir}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      role="img"
      aria-label={ariaLabel ?? `Sparkline ${dir}${len > 1 ? `, ${data[0]} to ${data[len - 1]}` : ""}`}
      className={cn("block h-(--dr-row-h) w-full overflow-visible border-b border-foreground/40", className)}
      {...props}
    >
      {fill && len > 1 && (
        <defs>
          <pattern id={screenId} width={4} height={4} patternUnits="userSpaceOnUse">
            <circle cx={2} cy={2} r={0.95} fill={ink} fillOpacity={0.34} />
          </pattern>
        </defs>
      )}
      {fill && len > 1 && <polygon points={`0,100 ${coords} 100,100`} fill={`url(#${screenId})`} />}
      <polyline
        points={coords}
        fill="none"
        stroke={ink}
        strokeWidth={strokeWidth}
        strokeLinejoin="miter"
        strokeLinecap="square"
        vectorEffect="non-scaling-stroke"
      />
      {len > 0 && (
        <rect
          x={lastX - 1.4}
          y={lastY - 4}
          width={2.8}
          height={8}
          fill={ink}
        />
      )}
    </svg>
  )
}

export { Sparkline }
