import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Sparkline · Helve Foundry
 * Axis-free Swiss trend hairline (1.5px mitered polyline, 35px height) seated on a 1px carbon baseline with a
 * dashed ceiling hairline and a crisp square terminal block at the latest datum.
 *   <Sparkline data={[8, 14, 12, 26, 22, 34, 40]} className="h-[35px]" />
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
  color?: string
  fill?: boolean
  strokeWidth?: number
}) {
  const finite = data.filter(Number.isFinite)
  const lo = finite.length ? Math.min(...finite) : 0
  const hi = finite.length ? Math.max(...finite) : 1
  const span = hi - lo || 1
  const n = data.length
  const xAt = (i: number) => (n <= 1 ? 50 : (i / (n - 1)) * 100)
  const yAt = (v: number) => 8 + (1 - (v - lo) / span) * 84
  const points = data.map((v, i) => `${xAt(i).toFixed(3)},${yAt(v).toFixed(3)}`).join(" ")

  const direction =
    trend ?? (n > 1 && data[n - 1] > data[0] ? "up" : n > 1 && data[n - 1] < data[0] ? "down" : "neutral")
  const ink =
    color ?? (direction === "up" ? "var(--ha-success)" : direction === "down" ? "var(--destructive)" : "var(--muted-foreground)")
  const endX = n > 0 ? xAt(n - 1) : 50
  const endY = n > 0 && Number.isFinite(data[n - 1]) ? yAt(data[n - 1]) : 50

  return (
    <svg
      data-slot="sparkline"
      data-trend={direction}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      role="img"
      aria-label={ariaLabel ?? `Specimen trend ${direction}${n > 1 ? `, ${data[0]} to ${data[n - 1]}` : ""}`}
      className={cn("block h-(--ha-ctl-sm) w-full overflow-visible", className)}
      {...props}
    >
      <line x1="0" y1="6" x2="100" y2="6" stroke="var(--ha-hair)" strokeWidth={1} strokeDasharray="2 2" vectorEffect="non-scaling-stroke" />
      <line x1="0" y1="98" x2="100" y2="98" stroke="var(--ha-ink-line)" strokeWidth={1} vectorEffect="non-scaling-stroke" />
      {fill && n > 1 && <polygon points={`0,98 ${points} 100,98`} fill={ink} fillOpacity={0.12} />}
      <polyline
        points={points}
        fill="none"
        stroke={ink}
        strokeWidth={strokeWidth}
        strokeLinejoin="miter"
        strokeLinecap="butt"
        vectorEffect="non-scaling-stroke"
      />
      {n > 0 && <rect x={endX - 1.8} y={endY - 3.6} width={3.6} height={7.2} fill={ink} />}
    </svg>
  )
}

export { Sparkline }
