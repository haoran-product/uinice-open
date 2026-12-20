/**
 * RadarChart · Linen Echo
 * Minimal spider/polar studio chart over 7.5% hairline web rings with Fragment Mono axis
 * labels, subtle 10% polygon fills, and square legend swatches.
 */

import * as React from "react"

import { ChartLegend, chartColor } from "@/components/linen/donut-chart"
import { cn } from "@/lib/utils"

type RadarSeries = {
  label: string
  values?: number[]
  data?: number[]
  color?: string
  dashed?: boolean
  fill?: boolean
}

function RadarChart({
  className,
  axes,
  series,
  rings = 4,
  grid = "polygon",
  dots = false,
  max: maxProp,
  size = 240,
  legend = true,
  formatValue: _formatValue,
  "aria-label": ariaLabel = "Radar chart",
  ...props
}: React.ComponentProps<"div"> & {
  axes: string[]
  series: RadarSeries[]
  rings?: number
  grid?: "polygon" | "circle"
  dots?: boolean
  max?: number
  size?: number
  legend?: boolean
  formatValue?: (v: number) => string
}) {
  const cx = size / 2
  const cy = size / 2
  const radius = size * 0.34
  const n = Math.max(3, axes.length)
  const vals = series.flatMap((s) => s.values ?? s.data ?? [])
  const maxVal = maxProp ?? Math.max(100, ...vals)

  const point = (index: number, ratio: number) => {
    const angle = (Math.PI * 2 * index) / n - Math.PI / 2
    return {
      x: cx + Math.cos(angle) * radius * ratio,
      y: cy + Math.sin(angle) * radius * ratio,
    }
  }

  return (
    <div
      data-slot="radar-chart"
      className={cn("le-chart-frame", className)}
      {...props}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={ariaLabel}>
        {Array.from({ length: rings }).map((_, rIdx) => {
          const ratio = (rIdx + 1) / rings
          if (grid === "circle") {
            return (
              <circle
                key={rIdx}
                cx={cx}
                cy={cy}
                r={radius * ratio}
                fill="none"
                stroke="var(--le-hair)"
                strokeWidth={1}
              />
            )
          }
          const pts = axes.map((_, i) => {
            const p = point(i, ratio)
            return `${p.x},${p.y}`
          })
          return (
            <polygon
              key={rIdx}
              points={pts.join(" ")}
              fill="none"
              stroke="var(--le-hair)"
              strokeWidth={1}
            />
          )
        })}

        {axes.map((axis, i) => {
          const edge = point(i, 1)
          const lbl = point(i, 1.2)
          return (
            <g key={axis}>
              <line x1={cx} y1={cy} x2={edge.x} y2={edge.y} stroke="var(--le-hair)" strokeWidth={1} />
              <text
                x={lbl.x}
                y={lbl.y + 3}
                textAnchor="middle"
                fill="var(--le-muted)"
                fontSize={10}
                fontFamily="var(--le-mono)"
              >
                {axis}
              </text>
            </g>
          )
        })}

        {series.map((s, si) => {
          const color = s.color ?? chartColor(si)
          const arr = s.values ?? s.data ?? []
          const pts = axes.map((_, i) => point(i, Math.min(1, (arr[i] ?? 0) / maxVal)))
          return (
            <g key={s.label}>
              <polygon
                points={pts.map((p) => `${p.x},${p.y}`).join(" ")}
                fill={s.fill === false ? "none" : color}
                fillOpacity={0.09}
                stroke={color}
                strokeWidth={1.75}
                strokeDasharray={s.dashed ? "4 3" : undefined}
              />
              {dots &&
                pts.map((p, pi) => (
                  <rect
                    key={pi}
                    x={p.x - 2.5}
                    y={p.y - 2.5}
                    width={5}
                    height={5}
                    rx={1.5}
                    fill={color}
                  />
                ))}
            </g>
          )
        })}
      </svg>

      {legend && (
        <ChartLegend
          items={series.map((s, si) => ({
            label: s.label,
            color: s.color ?? chartColor(si),
          }))}
        />
      )}
    </div>
  )
}

export { RadarChart, type RadarSeries }
