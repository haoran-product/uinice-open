/**
 * RadialChart · Linen Echo
 * Concentric acoustic studio rings and 270-degree dial gauge with round caps, Schibsted Grotesk
 * centered figure, and 8px square legend keys (.le-swatch-sq).
 */

import * as React from "react"

import { ChartLegend, chartColor } from "@/components/linen/donut-chart"
import { cn } from "@/lib/utils"

type RadialDatum = {
  label: string
  value: number
  max?: number
  color?: string
}

function RadialChart({
  className,
  data,
  variant = "rings",
  size = 188,
  thickness,
  value,
  label,
  caption,
  legend = true,
  formatValue = (v) => `${v}%`,
  "aria-label": ariaLabel = "Radial chart",
  ...props
}: React.ComponentProps<"div"> & {
  data?: RadialDatum[]
  variant?: "rings" | "gauge"
  size?: number
  thickness?: number
  value?: number | string | null
  label?: React.ReactNode
  caption?: React.ReactNode
  legend?: boolean
  formatValue?: (v: number) => string
}) {
  const rings: RadialDatum[] = data?.length
    ? data
    : [
        {
          label: typeof label === "string" ? label : "Completion",
          value: typeof value === "number" ? value : 74,
          max: 100,
        },
      ]
  const sw = thickness ?? (variant === "gauge" ? 12 : Math.max(7, Math.floor(38 / rings.length)))
  const cx = size / 2
  const cy = size / 2

  return (
    <div
      data-slot="radial-chart"
      className={cn("le-chart-frame", className)}
      {...props}
    >
      <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={ariaLabel}>
          {rings.map((ring, i) => {
            const r = Math.max(18, size / 2 - sw / 2 - i * (sw + 6))
            const c = 2 * Math.PI * r
            const arcSpan = variant === "gauge" ? c * 0.75 : c
            const rotate = variant === "gauge" ? 135 : -90
            const pct = Math.max(0, Math.min(1, ring.value / (ring.max ?? 100)))
            return (
              <g key={ring.label}>
                <circle
                  cx={cx}
                  cy={cy}
                  r={r}
                  fill="none"
                  stroke="var(--le-wash-strong)"
                  strokeWidth={sw}
                  strokeLinecap="round"
                  strokeDasharray={`${arcSpan} ${c}`}
                  transform={`rotate(${rotate} ${cx} ${cy})`}
                />
                <circle
                  cx={cx}
                  cy={cy}
                  r={r}
                  fill="none"
                  stroke={ring.color ?? chartColor(i)}
                  strokeWidth={sw}
                  strokeLinecap="round"
                  strokeDasharray={`${arcSpan * pct} ${c}`}
                  transform={`rotate(${rotate} ${cx} ${cy})`}
                />
              </g>
            )
          })}
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="le-figure font-le-display text-[22px] leading-[26px] font-normal tracking-[-0.15px] text-foreground">
            {typeof value === "string" ? value : formatValue(value ?? rings[0]?.value ?? 0)}
          </span>
          {(label || caption) && (
            <span className="mt-[2px] text-[11px] leading-[15px] text-(--le-muted)">
              {caption ?? label}
            </span>
          )}
        </div>
      </div>

      {legend && (
        <ChartLegend
          items={rings.map((r, i) => ({
            label: r.label,
            color: r.color ?? chartColor(i),
            value: formatValue(r.value),
          }))}
        />
      )}
    </div>
  )
}

export { RadialChart, type RadialDatum }
