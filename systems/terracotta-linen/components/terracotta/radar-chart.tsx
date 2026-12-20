"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { ChartLegend, chartColor } from "@/components/terracotta/donut-chart"
import { chartDomain } from "@/components/terracotta/line-chart"
import { ChartTooltip } from "@/components/terracotta/chart-tooltip"

/**
 * Radar Chart · Terracotta Linen
 * Multi-axis editorial spider plot with a 0.75px outer charcoal perimeter, dashed 0.5px inner hairlines,
 * 1.75px terracotta/charcoal series strokes with warm translucent fills, 11px monospace axis labels, and hairline tooltip.
 *   <RadarChart axes={["Speed", "Price", "Support", "Docs", "Uptime"]} series={[{ label: "Us", data: [8, 6, 9, 7, 9] }]} />
 */
type RadarChartSeries = {
  label: string
  data: number[]
  color?: string
  dashed?: boolean
  /** Warm translucent fill inside the polygon (default true). */
  fill?: boolean
}

const fmtOne = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 })

function RadarChart({
  className,
  axes,
  series,
  size = 264,
  rings = 4,
  grid = "polygon",
  max,
  legend,
  dots = false,
  tooltip = true,
  formatValue = (v: number) => fmtOne.format(v),
  "aria-label": ariaLabel,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  /** Axis names, clockwise from the top. */
  axes: string[]
  series: RadarChartSeries[]
  /** Max square width in px. */
  size?: number
  rings?: number
  grid?: "polygon" | "circle"
  /** Outer ring value. */
  max?: number
  legend?: boolean
  /** Dots on every vertex (otherwise only on the active axis). */
  dots?: boolean
  tooltip?: boolean
  formatValue?: (value: number) => string
}) {
  const [axisIdx, setAxisIdx] = React.useState<number | null>(null)
  const svgRef = React.useRef<SVGSVGElement>(null)

  const count = axes.length
  const box = 248
  const mid = box / 2
  const radius = box / 2 - 38
  const peak = max ?? chartDomain(series.flatMap((s) => s.data), rings, 0).hi
  const rad = (k: number) => -Math.PI / 2 + (k * 2 * Math.PI) / count
  const pt = (k: number, ratio: number) => [mid + radius * ratio * Math.cos(rad(k)), mid + radius * ratio * Math.sin(rad(k))] as const
  const inkOf = (s: RadarChartSeries, i: number) => s.color ?? chartColor(i)
  const hasLegend = legend ?? series.length > 1
  const norm = (v: number) => (peak > 0 ? Math.min(1, Math.max(0, v / peak)) : 0)
  const polyPoints = (s: RadarChartSeries) => axes.map((_, k) => pt(k, norm(s.data[k] ?? 0)).join(",")).join(" ")

  function pickSpoke(clientX: number, clientY: number) {
    const rect = svgRef.current?.getBoundingClientRect()
    if (!rect || count === 0) return
    const dx = clientX - (rect.left + rect.width / 2)
    const dy = clientY - (rect.top + rect.height / 2)
    if (Math.hypot(dx, dy) < rect.width * 0.06) return
    const theta = Math.atan2(dy, dx) + Math.PI / 2
    setAxisIdx(((Math.round((theta / (2 * Math.PI)) * count) % count) + count) % count)
  }

  function handleKey(e: React.KeyboardEvent) {
    if (!tooltip || count === 0) return
    const next =
      e.key === "ArrowRight" || e.key === "ArrowDown"
        ? ((axisIdx ?? -1) + 1) % count
        : e.key === "ArrowLeft" || e.key === "ArrowUp"
          ? ((axisIdx ?? 0) - 1 + count) % count
          : e.key === "Escape"
            ? null
            : undefined
    if (next === undefined) return
    e.preventDefault()
    setAxisIdx(next)
  }

  const summary =
    ariaLabel ??
    `Radar chart, ${series.map((s) => `${s.label}: ${axes.map((a, k) => `${a} ${formatValue(s.data[k] ?? NaN)}`).join(", ")}`).join("; ")}`
  const tipPt = axisIdx !== null ? pt(axisIdx, 1) : null
  const onRightHalf = tipPt ? tipPt[0] >= mid - 1 : true

  return (
    <div data-slot="radar-chart" className={cn("tl-chart-frame justify-items-center", className)} {...props}>
      {hasLegend && (
        <ChartLegend
          orientation="horizontal"
          className="justify-center"
          items={series.map((s, i) => ({ label: s.label, color: inkOf(s, i), shape: s.dashed ? "dashed" : "square" }))}
        />
      )}
      <div
        role="img"
        aria-label={summary}
        tabIndex={tooltip ? 0 : undefined}
        onPointerMove={tooltip ? (e) => pickSpoke(e.clientX, e.clientY) : undefined}
        onPointerLeave={tooltip ? () => setAxisIdx(null) : undefined}
        onKeyDown={handleKey}
        onBlur={() => setAxisIdx(null)}
        className="tl-focus tl-folio-well relative aspect-square w-full border-0 bg-transparent outline-none"
        style={{ maxWidth: size }}
      >
        <svg ref={svgRef} viewBox={`0 0 ${box} ${box}`} className="size-full overflow-visible" aria-hidden>
          {Array.from({ length: rings }, (_, r) => {
            const ratio = (r + 1) / rings
            const isOuter = r === rings - 1
            return grid === "circle" ? (
              <circle
                key={r}
                cx={mid}
                cy={mid}
                r={radius * ratio}
                fill="none"
                stroke={isOuter ? "var(--tl-hair-mid)" : "var(--tl-hair)"}
                strokeWidth={isOuter ? 0.75 : 0.5}
                strokeDasharray={isOuter ? undefined : "2 2"}
              />
            ) : (
              <polygon
                key={r}
                points={axes.map((_, k) => pt(k, ratio).join(",")).join(" ")}
                fill="none"
                stroke={isOuter ? "var(--tl-hair-mid)" : "var(--tl-hair)"}
                strokeWidth={isOuter ? 0.75 : 0.5}
                strokeDasharray={isOuter ? undefined : "2 2"}
              />
            )
          })}
          {axes.map((_, k) => {
            const [x2, y2] = pt(k, 1)
            return (
              <line
                key={k}
                x1={mid}
                y1={mid}
                x2={x2}
                y2={y2}
                stroke={k === axisIdx ? "var(--tl-brand)" : "var(--tl-hair)"}
                strokeWidth={k === axisIdx ? 1 : 0.5}
              />
            )
          })}
          {series.map((s, i) => (
            <polygon
              key={i}
              points={polyPoints(s)}
              fill={s.fill === false ? "none" : inkOf(s, i)}
              fillOpacity={s.fill === false ? undefined : 0.14}
              stroke={inkOf(s, i)}
              strokeWidth={1.75}
              strokeLinejoin="round"
              strokeDasharray={s.dashed ? "4 3" : undefined}
            />
          ))}
          {series.map((s, i) =>
            axes.map((_, k) => {
              if (!dots && k !== axisIdx) return null
              const [vx, vy] = pt(k, norm(s.data[k] ?? 0))
              return (
                <circle
                  key={`${i}-${k}`}
                  cx={vx}
                  cy={vy}
                  r={k === axisIdx ? 3.5 : 2.5}
                  fill={inkOf(s, i)}
                  stroke="var(--card)"
                  strokeWidth={1.5}
                />
              )
            })
          )}
          {axes.map((label, k) => {
            const [lx, ly] = pt(k, 1)
            const cos = Math.cos(rad(k))
            const sin = Math.sin(rad(k))
            return (
              <text
                key={k}
                x={lx + cos * 11}
                y={ly + sin * 11}
                textAnchor={cos > 0.3 ? "start" : cos < -0.3 ? "end" : "middle"}
                dominantBaseline={sin > 0.3 ? "hanging" : sin < -0.3 ? "auto" : "middle"}
                className={cn(
                  "tl-editorial-caption transition-colors duration-(--tl-quick)",
                  k === axisIdx ? "fill-(--tl-brand-text)" : "fill-(--tl-ink-3)"
                )}
              >
                {label}
              </text>
            )
          })}
        </svg>
        {tipPt && axisIdx !== null && (
          <ChartTooltip
            aria-hidden
            className="pointer-events-none absolute z-10"
            style={{
              left: `${(tipPt[0] / box) * 100}%`,
              top: `${(tipPt[1] / box) * 100}%`,
              transform: `translate(${onRightHalf ? "12px" : "calc(-100% - 12px)"}, -50%)`,
            }}
            title={axes[axisIdx]}
            rows={series.map((s, i) => ({
              label: s.label,
              value: formatValue(s.data[axisIdx] ?? NaN),
              color: inkOf(s, i),
              shape: s.dashed ? "dashed" : "square",
            }))}
          />
        )}
      </div>
      <span className="sr-only" aria-live="polite">
        {axisIdx !== null ? `${axes[axisIdx]}: ${series.map((s) => `${s.label} ${formatValue(s.data[axisIdx] ?? NaN)}`).join(", ")}` : ""}
      </span>
    </div>
  )
}

export { RadarChart }
export type { RadarChartSeries }
