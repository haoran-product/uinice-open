"use client"

/**
 * LineChart · Linen Echo
 * Minimalist studio line/area telemetry chart over 7.5% black horizontal hairlines with
 * Fragment Mono tick labels, crisp interactive hover guideline, and 6-layer floating tooltip.
 */

import * as React from "react"

import { ChartTooltip } from "@/components/linen/chart-tooltip"
import { ChartLegend, chartColor } from "@/components/linen/donut-chart"
import { cn } from "@/lib/utils"

type LineChartSeries = {
  label: string
  data: number[]
  color?: string
  dashed?: boolean
}

type LineChartProps = React.ComponentProps<"div"> & {
  series: LineChartSeries[]
  labels?: string[]
  height?: number
  min?: number
  max?: number
  ticks?: number
  legend?: boolean
  area?: boolean
  footer?: React.ReactNode
  formatValue?: (v: number) => string
}

function niceStep(raw: number) {
  if (!Number.isFinite(raw) || raw <= 0) return 1
  const exp = Math.floor(Math.log10(raw))
  const f = raw / 10 ** exp
  const nice = f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10
  return nice * 10 ** exp
}

function chartDomain(values: number[], minProp?: number, maxProp?: number, ticks = 4) {
  const finite = values.filter(Number.isFinite)
  const rawMin = minProp ?? Math.min(0, ...(finite.length ? finite : [0]))
  const rawMax = maxProp ?? Math.max(10, ...(finite.length ? finite : [10]))
  const step = niceStep((rawMax - rawMin || 1) / Math.max(1, ticks - 1))
  const lo = minProp ?? Math.floor(rawMin / step) * step
  const hi = maxProp ?? Math.ceil(rawMax / step) * step
  const tickValues: number[] = []
  for (let v = lo; v <= hi + step * 0.001; v += step) {
    tickValues.push(Number(v.toFixed(4)))
  }
  return { min: lo, max: hi === lo ? lo + 1 : hi, ticks: tickValues }
}

function LineChart({
  className,
  series,
  labels,
  height = 200,
  min: minProp,
  max: maxProp,
  ticks = 4,
  legend = true,
  area = false,
  footer,
  formatValue = (v) => String(v),
  "aria-label": ariaLabel = "Line chart",
  ...props
}: LineChartProps) {
  const [hoverIdx, setHoverIdx] = React.useState<number | null>(null)
  const allVals = series.flatMap((s) => s.data)
  const domain = chartDomain(allVals, minProp, maxProp, ticks)
  const count = Math.max(2, ...series.map((s) => s.data.length))
  const padL = 38
  const padR = 12
  const padT = 12
  const padB = 26
  const vw = 560
  const vh = height
  const plotW = vw - padL - padR
  const plotH = vh - padT - padB
  const xAt = (i: number) => padL + (i / Math.max(1, count - 1)) * plotW
  const yAt = (v: number) => padT + (1 - (v - domain.min) / (domain.max - domain.min)) * plotH

  return (
    <div data-slot="line-chart" className={cn("flex w-full flex-col gap-[10px] font-le-sans", className)} {...props}>
      <div className="relative w-full">
        <svg
          viewBox={`0 0 ${vw} ${vh}`}
          className="w-full overflow-visible"
          style={{ height }}
          role="img"
          aria-label={ariaLabel}
          onMouseLeave={() => setHoverIdx(null)}
        >
          {domain.ticks.map((t) => {
            const y = yAt(t)
            return (
              <g key={t}>
                <line x1={padL} y1={y} x2={vw - padR} y2={y} stroke="var(--le-hair)" strokeWidth={1} />
                <text
                  x={padL - 8}
                  y={y + 3}
                  textAnchor="end"
                  fill="var(--le-faint)"
                  fontSize={10}
                  fontFamily="var(--le-mono)"
                >
                  {formatValue(t)}
                </text>
              </g>
            )
          })}

          {series.map((s, si) => {
            const color = s.color ?? chartColor(si)
            const pts = s.data.map((v, i) => `${xAt(i)},${yAt(v)}`)
            const linePath = `M ${pts.join(" L ")}`
            const areaPath = `${linePath} L ${xAt(s.data.length - 1)},${padT + plotH} L ${xAt(0)},${padT + plotH} Z`
            return (
              <g key={s.label}>
                {area && <path d={areaPath} fill={color} fillOpacity={0.07} />}
                <path
                  d={linePath}
                  fill="none"
                  stroke={color}
                  strokeWidth={1.75}
                  strokeDasharray={s.dashed ? "4 4" : undefined}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            )
          })}

          {hoverIdx !== null && (
            <line
              x1={xAt(hoverIdx)}
              y1={padT}
              x2={xAt(hoverIdx)}
              y2={padT + plotH}
              stroke="var(--le-edge-strong)"
              strokeWidth={1}
              strokeDasharray="3 3"
            />
          )}

          {Array.from({ length: count }).map((_, i) => (
            <rect
              key={i}
              x={xAt(i) - plotW / (count * 2)}
              y={padT}
              width={plotW / count}
              height={plotH}
              fill="transparent"
              onMouseEnter={() => setHoverIdx(i)}
            />
          ))}

          {labels?.map((lbl, i) => {
            const step = Math.max(1, Math.ceil(labels.length / 7))
            if (i % step !== 0 && i !== labels.length - 1) return null
            return (
              <text
                key={`${lbl}-${i}`}
                x={xAt(i)}
                y={vh - 6}
                textAnchor="middle"
                fill="var(--le-faint)"
                fontSize={10}
                fontFamily="var(--le-mono)"
              >
                {lbl}
              </text>
            )
          })}
        </svg>

        {hoverIdx !== null && (
          <div className="pointer-events-none absolute top-[8px] right-[8px] z-10">
            <ChartTooltip
              title={labels?.[hoverIdx] ?? `#${hoverIdx + 1}`}
              rows={series.map((s, si) => ({
                label: s.label,
                value: formatValue(s.data[hoverIdx] ?? 0),
                color: s.color ?? chartColor(si),
                shape: s.dashed ? "dashed" : "line",
              }))}
            />
          </div>
        )}
      </div>

      {legend && (
        <ChartLegend
          items={series.map((s, i) => ({
            label: s.label,
            color: s.color ?? chartColor(i),
            shape: s.dashed ? "dashed" : "line",
          }))}
        />
      )}
      {footer}
    </div>
  )
}

export { LineChart, chartDomain, type LineChartSeries, type LineChartProps }
