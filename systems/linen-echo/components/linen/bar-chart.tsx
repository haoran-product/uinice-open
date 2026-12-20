"use client"

/**
 * BarChart · Linen Echo
 * Clean vertical bar chart with 6px-radius top corners, 7.5% hairline gridlines, Fragment Mono
 * axis ticks, and near-black (#0F0F10) highlight bar contrast over soft neutral bars.
 */

import * as React from "react"

import { ChartLegend, chartColor } from "@/components/linen/donut-chart"
import { cn } from "@/lib/utils"

type BarDatum = { label: string; value: number; color?: string }
type BarSeries = { label: string; data: number[]; color?: string }

function BarChart({
  className,
  data,
  series,
  labels,
  height = 200,
  highlight = "last",
  legend = false,
  formatValue = (v) => String(v),
  "aria-label": ariaLabel = "Bar chart",
  ...props
}: React.ComponentProps<"div"> & {
  data?: BarDatum[]
  series?: BarSeries[]
  labels?: string[]
  height?: number
  highlight?: "last" | "max" | "none"
  legend?: boolean
  formatValue?: (v: number) => string
}) {
  const items = data ?? []
  const multi = Boolean(series && series.length > 0)
  const categories = multi
    ? labels ?? (series?.[0]?.data.map((_, i) => `#${i + 1}`) ?? [])
    : items.map((d) => d.label)
  const allVals = multi ? series!.flatMap((s) => s.data) : items.map((d) => d.value)
  const maxVal = Math.max(1, ...allVals)
  const peakIdx = items.reduce((best, d, i, arr) => (d.value > (arr[best]?.value ?? -Infinity) ? i : best), 0)

  const vw = 560
  const vh = height
  const padL = 36
  const padR = 10
  const padT = 14
  const padB = 26
  const plotW = vw - padL - padR
  const plotH = vh - padT - padB
  const slotW = plotW / Math.max(1, categories.length)

  return (
    <div data-slot="bar-chart" className={cn("flex w-full flex-col gap-[10px] font-le-sans", className)} {...props}>
      <svg
        viewBox={`0 0 ${vw} ${vh}`}
        className="w-full overflow-visible"
        style={{ height }}
        role="img"
        aria-label={ariaLabel}
      >
        {[0, 0.5, 1].map((ratio) => {
          const y = padT + plotH * (1 - ratio)
          const val = Math.round(maxVal * ratio)
          return (
            <g key={ratio}>
              <line x1={padL} y1={y} x2={vw - padR} y2={y} stroke="var(--le-hair)" strokeWidth={1} />
              <text
                x={padL - 8}
                y={y + 3}
                textAnchor="end"
                fill="var(--le-faint)"
                fontSize={10}
                fontFamily="var(--le-mono)"
              >
                {formatValue(val)}
              </text>
            </g>
          )
        })}

        {multi
          ? categories.map((cat, ci) => {
              const groupW = slotW * 0.68
              const barW = groupW / Math.max(1, series!.length)
              const startX = padL + ci * slotW + (slotW - groupW) / 2
              return (
                <g key={cat}>
                  {series!.map((s, si) => {
                    const v = s.data[ci] ?? 0
                    const bh = (v / maxVal) * plotH
                    const x = startX + si * barW + 1
                    const y = padT + plotH - bh
                    return (
                      <rect
                        key={s.label}
                        x={x}
                        y={y}
                        width={Math.max(4, barW - 2)}
                        height={Math.max(0, bh)}
                        rx={5}
                        fill={s.color ?? chartColor(si)}
                      />
                    )
                  })}
                  <text
                    x={padL + ci * slotW + slotW / 2}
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
            })
          : items.map((d, i) => {
              const barW = Math.min(34, slotW * 0.56)
              const bh = (d.value / maxVal) * plotH
              const x = padL + i * slotW + (slotW - barW) / 2
              const y = padT + plotH - bh
              const isHot =
                highlight !== "none" &&
                ((highlight === "last" && i === items.length - 1) ||
                  (highlight === "max" && i === peakIdx))
              return (
                <g key={d.label}>
                  <rect
                    x={x}
                    y={y}
                    width={barW}
                    height={Math.max(0, bh)}
                    rx={6}
                    fill={d.color ?? (isHot ? "var(--chart-1)" : "var(--le-wash-strong)")}
                  />
                  <text
                    x={x + barW / 2}
                    y={vh - 6}
                    textAnchor="middle"
                    fill="var(--le-faint)"
                    fontSize={10}
                    fontFamily="var(--le-mono)"
                  >
                    {d.label}
                  </text>
                </g>
              )
            })}
      </svg>

      {legend && multi && (
        <ChartLegend
          items={series!.map((s, i) => ({
            label: s.label,
            color: s.color ?? chartColor(i),
          }))}
        />
      )}
    </div>
  )
}

export { BarChart, type BarDatum, type BarSeries }
