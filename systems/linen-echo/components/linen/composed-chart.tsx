"use client"

/**
 * ComposedChart · Linen Echo
 * Dual-mode studio chart layering 5px-rounded neutral/ink bars under crisp line trajectories
 * with 7.5% hairline gridlines, square/line legend keys, and 6-layer interactive tooltips.
 */

import * as React from "react"

import { ChartTooltip } from "@/components/linen/chart-tooltip"
import { ChartLegend, chartColor } from "@/components/linen/donut-chart"
import { cn } from "@/lib/utils"

type ComposedSeries = {
  label: string
  type: "bar" | "line"
  data: number[]
  color?: string
  dashed?: boolean
  muted?: boolean
  axis?: "left" | "right"
  format?: (v: number) => string
}

function ComposedChart({
  className,
  series,
  labels,
  height = 210,
  legend = true,
  yAxis = true,
  total = false,
  tooltip = true,
  formatValue = (v) => String(v),
  "aria-label": ariaLabel = "Composed chart",
  ...props
}: React.ComponentProps<"div"> & {
  series: ComposedSeries[]
  labels?: string[]
  height?: number
  legend?: boolean
  yAxis?: boolean
  total?: boolean
  tooltip?: boolean
  formatValue?: (v: number) => string
}) {
  const [hoverIdx, setHoverIdx] = React.useState<number | null>(null)
  const bars = series.filter((s) => s.type === "bar")
  const lines = series.filter((s) => s.type === "line")
  const count = Math.max(2, ...series.map((s) => s.data.length))
  const cats = labels ?? Array.from({ length: count }, (_, i) => `#${i + 1}`)
  const maxVal = Math.max(1, ...series.flatMap((s) => s.data))

  const vw = 560
  const vh = height
  const padL = yAxis ? 38 : 12
  const padR = 12
  const padT = 14
  const padB = 26
  const plotW = vw - padL - padR
  const plotH = vh - padT - padB
  const slotW = plotW / count
  const xCenter = (i: number) => padL + i * slotW + slotW / 2
  const yAt = (v: number) => padT + (1 - v / maxVal) * plotH

  return (
    <div data-slot="composed-chart" className={cn("flex w-full flex-col gap-[10px] font-le-sans", className)} {...props}>
      <div className="relative w-full">
        <svg
          viewBox={`0 0 ${vw} ${vh}`}
          className="w-full overflow-visible"
          style={{ height }}
          role="img"
          aria-label={ariaLabel}
          onMouseLeave={() => setHoverIdx(null)}
        >
          {[0, 0.5, 1].map((ratio) => {
            const y = padT + plotH * (1 - ratio)
            return (
              <g key={ratio}>
                <line x1={padL} y1={y} x2={vw - padR} y2={y} stroke="var(--le-hair)" strokeWidth={1} />
                {yAxis && (
                  <text
                    x={padL - 8}
                    y={y + 3}
                    textAnchor="end"
                    fill="var(--le-faint)"
                    fontSize={10}
                    fontFamily="var(--le-mono)"
                  >
                    {formatValue(Math.round(maxVal * ratio))}
                  </text>
                )}
              </g>
            )
          })}

          {cats.map((cat, ci) => {
            const groupW = slotW * 0.62
            const barW = groupW / Math.max(1, bars.length)
            const startX = padL + ci * slotW + (slotW - groupW) / 2
            return (
              <g key={cat}>
                {bars.map((s, bi) => {
                  const v = s.data[ci] ?? 0
                  const bh = (v / maxVal) * plotH
                  return (
                    <rect
                      key={s.label}
                      x={startX + bi * barW + 1}
                      y={padT + plotH - bh}
                      width={Math.max(4, barW - 2)}
                      height={Math.max(0, bh)}
                      rx={5}
                      fill={s.color ?? (s.muted ? "var(--le-wash-strong)" : chartColor(bi))}
                    />
                  )
                })}
                <text
                  x={xCenter(ci)}
                  y={vh - 6}
                  textAnchor="middle"
                  fill="var(--le-faint)"
                  fontSize={10}
                  fontFamily="var(--le-mono)"
                >
                  {cat}
                </text>
              </g>
            )
          })}

          {lines.map((s, li) => {
            const color = s.color ?? chartColor(bars.length + li)
            const path = s.data.map((v, i) => `${i === 0 ? "M" : "L"} ${xCenter(i)},${yAt(v)}`).join(" ")
            return (
              <path
                key={s.label}
                d={path}
                fill="none"
                stroke={color}
                strokeWidth={1.75}
                strokeDasharray={s.dashed ? "4 4" : undefined}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )
          })}

          {cats.map((_, ci) => (
            <rect
              key={ci}
              x={padL + ci * slotW}
              y={padT}
              width={slotW}
              height={plotH}
              fill="transparent"
              onMouseEnter={() => setHoverIdx(ci)}
            />
          ))}
        </svg>

        {tooltip && hoverIdx !== null && (
          <div className="pointer-events-none absolute top-[8px] right-[8px] z-10">
            <ChartTooltip
              title={cats[hoverIdx]}
              rows={series.map((s, si) => {
                const raw = s.data[hoverIdx] ?? 0
                return {
                  label: s.label,
                  value: s.format ? s.format(raw) : formatValue(raw),
                  color: s.color ?? chartColor(si),
                  shape: s.type === "line" ? (s.dashed ? "dashed" : "line") : "square",
                }
              })}
              total={
                total
                  ? formatValue(series.reduce((sum, s) => sum + (s.data[hoverIdx] ?? 0), 0))
                  : undefined
              }
            />
          </div>
        )}
      </div>

      {legend && (
        <ChartLegend
          items={series.map((s, si) => ({
            label: s.label,
            color: s.color ?? chartColor(si),
            shape: s.type === "line" ? (s.dashed ? "dashed" : "line") : "square",
          }))}
        />
      )}
    </div>
  )
}

export { ComposedChart, type ComposedSeries }
