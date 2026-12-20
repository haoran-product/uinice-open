import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Sparkline · Terracotta Linen
 * Compact 30px axis-free editorial trend line rendered with a 1.5px non-scaling stroke over a 0.5px hairline baseline,
 * optional flat translucent paper wash (zero gradients), and monochrome terracotta/charcoal or semantic trend colouring.
 *   <Sparkline data={[64, 68, 71, 74, 72, 77, 79]} fill />
 */
function Sparkline({
  className,
  data,
  trend,
  color,
  fill = false,
  strokeWidth = 1.5,
  "aria-label": ariaLabel,
  ...props
}: Omit<React.ComponentProps<"svg">, "fill"> & {
  data: number[]
  trend?: "up" | "down" | "neutral"
  /** Any CSS colour; overrides the default trend stroke. */
  color?: string
  /** Flat low-opacity wash under the polyline (zero gradients). */
  fill?: boolean
  strokeWidth?: number
}) {
  const valid = data.filter(Number.isFinite)
  const low = valid.length ? Math.min(...valid) : 0
  const high = valid.length ? Math.max(...valid) : 1
  const span = high - low || 1
  const len = data.length
  const xAt = (i: number) => (len <= 1 ? 50 : (i / (len - 1)) * 100)
  const yAt = (v: number) => 8 + (1 - (v - low) / span) * 84
  const coords = data.map((v, i) => `${xAt(i).toFixed(2)},${yAt(v).toFixed(2)}`).join(" ")

  const dir =
    trend ?? (len > 1 && data[len - 1] > data[0] ? "up" : len > 1 && data[len - 1] < data[0] ? "down" : "neutral")
  const ink =
    color ?? (dir === "up" ? "var(--chart-1)" : dir === "down" ? "var(--destructive)" : "var(--tl-ink-3)")

  return (
    <svg
      data-slot="sparkline"
      data-trend={dir}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      role="img"
      aria-label={ariaLabel ?? `Sparkline ${dir}${len > 1 ? `, from ${data[0]} to ${data[len - 1]}` : ""}`}
      className={cn("tl-spark-plot tl-folio-well block h-(--tl-h-md) w-full overflow-visible rounded-(--tl-r-tag) border-(length:--tl-hair-w) border-(--tl-hair) bg-(--tl-linen)/55 px-[4px] py-[2px]", className)}
      {...props}
    >
      {fill && len > 1 && <polygon points={`0,100 ${coords} 100,100`} fill={ink} fillOpacity={0.11} />}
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
