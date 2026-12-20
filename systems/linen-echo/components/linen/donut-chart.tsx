/**
 * DonutChart · Linen Echo
 * Pure-SVG studio ring chart with monochrome-plus-signal-blue palette, Schibsted Grotesk
 * centered readout, and 8px 2px-radius square legend markers (.le-swatch-sq).
 */

import * as React from "react"

import { cn } from "@/lib/utils"

type DonutSegment = {
  label: string
  value: number
  color?: string
}

const CHART_PALETTE = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
]

function chartColor(index: number) {
  return CHART_PALETTE[index % CHART_PALETTE.length]
}

function donutSegments(segments: DonutSegment[], otherLabel = "Other") {
  const clean = segments.filter((s) => s.value > 0)
  if (clean.length <= 5) return clean
  const top = clean.slice(0, 4)
  const rest = clean.slice(4).reduce((sum, s) => sum + s.value, 0)
  return [...top, { label: otherLabel, value: rest, color: "var(--chart-4)" }]
}

function ChartLegend({
  items,
  className,
}: {
  items: Array<{
    label: React.ReactNode
    color: string
    value?: React.ReactNode
    shape?: "square" | "line" | "dashed"
  }>
  className?: string
}) {
  return (
    <div
      data-slot="chart-legend"
      className={cn("flex flex-wrap items-center gap-x-[14px] gap-y-[6px] font-le-sans text-[12px] leading-[16px]", className)}
    >
      {items.map((item, i) => (
        <div key={i} className="inline-flex items-center gap-[6px]">
          {item.shape === "line" || item.shape === "dashed" ? (
            <span
              aria-hidden="true"
              className="inline-block w-[12px] shrink-0"
              style={{
                borderTopWidth: 2,
                borderTopStyle: item.shape === "dashed" ? "dashed" : "solid",
                borderTopColor: item.color,
              }}
            />
          ) : (
            <span aria-hidden="true" className="le-swatch-sq" style={{ backgroundColor: item.color }} />
          )}
          <span className="text-(--le-muted)">{item.label}</span>
          {item.value !== undefined && (
            <span className="le-figure font-le-mono text-foreground">{item.value}</span>
          )}
        </div>
      ))}
    </div>
  )
}

function DonutChart({
  className,
  data,
  size = 176,
  thickness = 18,
  centerValue,
  centerLabel,
  legend = true,
  formatValue = (v) => String(v),
  "aria-label": ariaLabel = "Donut chart",
  ...props
}: React.ComponentProps<"div"> & {
  data: DonutSegment[]
  size?: number
  thickness?: number
  centerValue?: React.ReactNode
  centerLabel?: React.ReactNode
  legend?: boolean
  formatValue?: (v: number) => string
}) {
  const segs = donutSegments(data)
  const total = segs.reduce((sum, s) => sum + s.value, 0) || 1
  const r = (size - thickness) / 2
  const c = 2 * Math.PI * r
  let acc = 0

  return (
    <div
      data-slot="donut-chart"
      className={cn("le-chart-frame gap-[14px]", className)}
      {...props}
    >
      <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={ariaLabel}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke="var(--le-wash-strong)"
            strokeWidth={thickness}
          />
          {segs.map((seg, i) => {
            const len = (seg.value / total) * c
            const gap = segs.length > 1 ? 2 : 0
            const dash = Math.max(0, len - gap)
            const offset = -acc
            acc += len
            return (
              <circle
                key={seg.label}
                cx={size / 2}
                cy={size / 2}
                r={r}
                fill="none"
                stroke={seg.color ?? chartColor(i)}
                strokeWidth={thickness}
                strokeDasharray={`${dash} ${c - dash}`}
                strokeDashoffset={offset}
                transform={`rotate(-90 ${size / 2} ${size / 2})`}
              />
            )
          })}
        </svg>
        {(centerValue !== undefined || centerLabel !== undefined) && (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
            {centerValue !== undefined && (
              <span className="le-figure font-le-display text-[22px] leading-[26px] font-normal tracking-[-0.15px] text-foreground">
                {centerValue}
              </span>
            )}
            {centerLabel && (
              <span className="mt-[2px] text-[11px] leading-[14px] tracking-[0.03px] text-(--le-muted)">
                {centerLabel}
              </span>
            )}
          </div>
        )}
      </div>
      {legend && (
        <ChartLegend
          items={segs.map((s, i) => ({
            label: s.label,
            color: s.color ?? chartColor(i),
            value: formatValue(s.value),
          }))}
        />
      )}
    </div>
  )
}

export { DonutChart, ChartLegend, donutSegments, chartColor, type DonutSegment }
