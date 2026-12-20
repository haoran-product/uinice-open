import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Sparkline · Sage Botanica
 * Compact 40px botanical trend curve seated in a soft `--sb-dew` rounded track (`rounded-[10px]`) with a dashed
 * `--sb-vein` midline guide, optional fading dew wash, and a double-ring botanical blossom terminal marker.
 * Usage: <Sparkline data={[8, 14, 12, 26, 22, 34, 40]} fill />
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
  /** Any CSS colour; overrides the semantic trend colour. */
  color?: string
  /** Soft botanical dew wash under the polyline. */
  fill?: boolean
  strokeWidth?: number
}) {
  const gradId = React.useId().replace(/:/g, "")
  const finite = data.filter(Number.isFinite)
  const low = finite.length ? Math.min(...finite) : 0
  const high = finite.length ? Math.max(...finite) : 1
  const range = high - low || 1
  const len = data.length
  const xAt = (i: number) => (len <= 1 ? 50 : 3 + (i / (len - 1)) * 94)
  const yAt = (v: number) => 12 + (1 - (v - low) / range) * 76
  const coords = data.map((v, i) => `${xAt(i).toFixed(2)},${yAt(v).toFixed(2)}`).join(" ")

  const dir =
    trend ?? (len > 1 && data[len - 1] > data[0] ? "up" : len > 1 && data[len - 1] < data[0] ? "down" : "neutral")
  const ink =
    color ?? (dir === "up" ? "var(--sb-brand)" : dir === "down" ? "var(--destructive)" : "var(--sb-mist)")
  const lastX = len > 0 ? xAt(len - 1) : 50
  const lastY = len > 0 && Number.isFinite(data[len - 1]) ? yAt(data[len - 1]) : 50

  return (
    <svg
      data-slot="sparkline"
      data-trend={dir}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      role="img"
      aria-label={ariaLabel ?? `Sage Botanica trend ${dir}${len > 1 ? `, ${data[0]} to ${data[len - 1]}` : ""}`}
      className={cn("block h-[40px] w-full overflow-visible rounded-[10px] bg-(--sb-dew)/55 px-[4px]", className)}
      {...props}
    >
      <line
        x1={3}
        y1={50}
        x2={97}
        y2={50}
        stroke="var(--sb-vein)"
        strokeWidth={1}
        strokeDasharray="3 3"
        vectorEffect="non-scaling-stroke"
      />
      {fill && len > 1 && (
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={ink} stopOpacity={0.24} />
            <stop offset="1" stopColor={ink} stopOpacity={0.02} />
          </linearGradient>
        </defs>
      )}
      {fill && len > 1 && <polygon points={`3,96 ${coords} 97,96`} fill={`url(#${gradId})`} />}
      <polyline
        points={coords}
        fill="none"
        stroke={ink}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
      {len > 0 && (
        <>
          <ellipse cx={lastX} cy={lastY} rx={3.6} ry={9.5} fill={ink} fillOpacity={0.22} />
          <ellipse
            cx={lastX}
            cy={lastY}
            rx={1.9}
            ry={5}
            fill={ink}
            stroke="var(--card)"
            strokeWidth={1.35}
            vectorEffect="non-scaling-stroke"
          />
        </>
      )}
    </svg>
  )
}

export { Sparkline }
