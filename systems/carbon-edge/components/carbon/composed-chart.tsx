"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { ChartLegend, chartColor } from "@/components/carbon/donut-chart"
import { chartDomain } from "@/components/carbon/line-chart"
import { ChartTooltip } from "@/components/carbon/chart-tooltip"

/**
 * Composed Chart · Carbon Edge
 * Dual-axis IBM Carbon bar-and-line plot: 0px sharp rectangular bars, 2px mitered strokes, square point markers, 1px --ce-rule gridlines, 12px IBM Plex Mono axes, and a 2px-blue-capped .ce-float ChartTooltip.
 *   <ComposedChart labels={months} yAxis series={[{ type: "bar", label: "Revenue", data: rev, muted: true },
 *     { type: "line", label: "Orders", data: orders, axis: "right" }]} />
 */

type ComposedChartSeries = {
  type: "bar" | "line"
  label: string
  data: number[]
  color?: string
  dashed?: boolean
  muted?: boolean
  axis?: "left" | "right"
  format?: (value: number) => string
}

const compact = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 })
const defaultFormat = (v: number) => compact.format(v)

function ComposedChart({
  className,
  series,
  labels,
  height = 176,
  legend = true,
  yAxis = false,
  grid = yAxis,
  ticks = 3,
  min,
  max,
  formatValue = defaultFormat,
  tooltip = true,
  total = false,
  "aria-label": ariaLabel,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  series: ComposedChartSeries[]
  labels?: string[]
  height?: number
  legend?: boolean
  yAxis?: boolean
  grid?: boolean
  ticks?: number
  min?: number
  max?: number
  formatValue?: (value: number) => string
  tooltip?: boolean
  total?: boolean
}) {
  const [active, setActive] = React.useState<number | null>(null)
  const plotRef = React.useRef<HTMLDivElement>(null)

  const count = Math.max(0, labels?.length ?? 0, ...series.map((s) => s.data.length))
  const onRight = (s: ComposedChartSeries) => s.axis === "right"
  const left = chartDomain(series.filter((s) => !onRight(s)).flatMap((s) => s.data), ticks, min, max, true)
  const rightSeries = series.filter(onRight)
  const rightValues = rightSeries.flatMap((s) => s.data)
  const intervals = left.tickValues.length - 1
  const rightZero = rightSeries.some((s) => s.type === "bar")
  const right = rightValues.length
    ? chartDomain(rightValues, intervals, chartDomain(rightValues, intervals, undefined, undefined, rightZero).lo, undefined, rightZero)
    : null

  const domainOf = (s: ComposedChartSeries) => (onRight(s) && right ? right : left)
  const y = (v: number, s: ComposedChartSeries) => {
    const d = domainOf(s)
    return (1 - (v - d.lo) / (d.hi - d.lo)) * 100
  }
  const x = (i: number) => (count ? ((i + 0.5) / count) * 100 : 50)
  const fmt = (s: ComposedChartSeries) => s.format ?? formatValue
  const rightFormat = rightSeries[0] ? fmt(rightSeries[0]) : formatValue

  let colourIndex = series.some((s) => s.type === "bar" && s.muted) ? 1 : 0
  const colours = series.map((s) => (s.type === "bar" && s.muted ? "var(--ce-layer-active)" : s.color ?? chartColor(colourIndex++)))
  const bars = series.map((s, i) => ({ s, i })).filter(({ s }) => s.type === "bar")
  const lines = series.map((s, i) => ({ s, i })).filter(({ s }) => s.type === "line")
  const hiColumn = active ?? count - 1

  const pathOf = (s: ComposedChartSeries) =>
    s.data.map((v, i) => (Number.isFinite(v) ? `${i === 0 ? "M" : "L"}${x(i).toFixed(3)} ${y(v, s).toFixed(3)}` : "")).join(" ")

  const labelStep = labels ? Math.max(1, Math.ceil(labels.length / 8)) : 1
  const pointText = (i: number) =>
    [labels?.[i], ...series.map((s) => `${s.label} ${fmt(s)(s.data[i] ?? NaN)}`)].filter(Boolean).join(", ")
  const summary = ariaLabel ?? `Composed chart, ${series.map((s) => `${s.label} (${s.type})`).join(", ")}`

  function pick(clientX: number) {
    const rect = plotRef.current?.getBoundingClientRect()
    if (!rect || count === 0) return
    setActive(Math.min(count - 1, Math.max(0, Math.floor(((clientX - rect.left) / rect.width) * count))))
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (!tooltip || count === 0) return
    const last = count - 1
    const next =
      e.key === "ArrowRight" ? Math.min(last, (active ?? -1) + 1)
      : e.key === "ArrowLeft" ? Math.max(0, (active ?? count) - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : e.key === "Escape" ? null
      : undefined
    if (next === undefined) return
    e.preventDefault()
    setActive(next)
  }

  const ticksColumn = (values: number[], format: (v: number) => string, s: ComposedChartSeries | null, side: "left" | "right") => (
    <div aria-hidden className="ce-meta ce-num relative font-ce-mono text-[11px] leading-[16px] tracking-[0.32px] text-(--ce-ink-helper)">
      <div className="invisible h-0 overflow-hidden">
        {values.map((t) => <div key={t}>{format(t)}</div>)}
      </div>
      {values.map((t) => (
        <span
          key={t}
          className={cn("absolute -translate-y-1/2 whitespace-nowrap", side === "left" ? "right-0" : "left-0")}
          style={{ top: `${s ? y(t, s) : (1 - (t - left.lo) / (left.hi - left.lo)) * 100}%` }}
        >
          {format(t)}
        </span>
      ))}
    </div>
  )

  const activeX = active !== null ? x(active) : 0
  const columns = cn(
    "grid min-w-0 gap-x-3",
    yAxis && right ? "grid-cols-[auto_minmax(0,1fr)_auto]" : yAxis ? "grid-cols-[auto_minmax(0,1fr)]" : "grid-cols-1"
  )

  return (
    <div data-slot="composed-chart" className={cn("ce-num grid w-full min-w-0 gap-3 rounded-none font-ce-sans", className)} {...props}>
      {legend && (
        <ChartLegend
          orientation="horizontal"
          className="border-b border-(--ce-rule) pb-2"
          items={series.map((s, i) => ({
            label: s.label,
            color: s.type === "bar" && s.muted ? "var(--chart-1)" : colours[i],
            shape: s.type === "bar" ? "square" : s.dashed ? "dashed" : "line",
          }))}
        />
      )}
      <div className={columns}>
        {yAxis && ticksColumn(left.tickValues, formatValue, null, "left")}
        <div
          ref={plotRef}
          role="img"
          aria-label={summary}
          tabIndex={tooltip ? 0 : undefined}
          onPointerMove={tooltip ? (e) => pick(e.clientX) : undefined}
          onPointerLeave={tooltip ? () => setActive(null) : undefined}
          onKeyDown={onKeyDown}
          onBlur={() => setActive(null)}
          className="ce-focus relative border-y border-l border-t-(--ce-rule) border-b-(--ce-rule-strong) border-l-(--ce-rule-strong) bg-(--ce-layer-01)/40 outline-none"
          style={{ height }}
        >
          {grid &&
            left.tickValues.map((t) => (
              <i
                key={t}
                aria-hidden
                className="absolute inset-x-0 block h-px bg-(--ce-rule)"
                style={{ top: `${(1 - (t - left.lo) / (left.hi - left.lo)) * 100}%` }}
              />
            ))}
          {active !== null && (
            <i
              aria-hidden
              className="pointer-events-none absolute inset-y-0 block rounded-none border-x border-(--ce-rule) bg-(--ce-layer-hover)/70 before:absolute before:inset-y-0 before:left-1/2 before:w-px before:bg-(--ce-brand)/50"
              style={{ left: `${(active / count) * 100}%`, width: `${100 / count}%` }}
            />
          )}
          {Array.from({ length: count }, (_, c) => (
            <div
              key={c}
              aria-hidden
              className="pointer-events-none absolute inset-y-0 flex justify-center"
              style={{ left: `${(c / count) * 100}%`, width: `${100 / count}%` }}
            >
              <div className="flex h-full w-[58%] gap-0.5">
                {bars.map(({ s, i }) => {
                  const v = s.data[c]
                  if (!Number.isFinite(v)) return <div key={i} className="flex-1" />
                  const top = y(Math.max(v, 0), s)
                  const bottom = 100 - y(Math.min(v, 0), s)
                  return (
                    <div key={i} className="relative h-full min-w-0 flex-1">
                      <div
                        data-slot="composed-chart-bar"
                        className={cn(
                          "ce-motion absolute inset-x-0 min-h-px rounded-none border-t-2 border-t-transparent",
                          s.muted && c === hiColumn && "border-t-(--ce-brand-active) bg-(--chart-1)!"
                        )}
                        style={{ top: `${top}%`, bottom: `${bottom}%`, background: colours[i] }}
                      />
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 size-full overflow-visible" aria-hidden>
            {lines.map(({ s, i }) => (
              <path
                key={i}
                d={pathOf(s)}
                fill="none"
                stroke={colours[i]}
                strokeWidth={2}
                strokeLinejoin="miter"
                strokeLinecap="square"
                strokeDasharray={s.dashed ? "4 3" : undefined}
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>
          {active !== null && (
            <>
              {lines.map(({ s, i }) =>
                Number.isFinite(s.data[active]) ? (
                  <i
                    key={i}
                    aria-hidden
                    className="pointer-events-none absolute block size-2 -translate-1/2 rounded-none outline-2 outline-(--ce-layer-01)"
                    style={{ left: `${activeX}%`, top: `${y(s.data[active], s)}%`, background: colours[i] }}
                  />
                ) : null
              )}
              <ChartTooltip
                aria-hidden
                className="pointer-events-none absolute top-0 z-10"
                style={
                  activeX < 60
                    ? { left: `${((active + 1) / count) * 100}%`, transform: "translateX(8px)" }
                    : { left: `${(active / count) * 100}%`, transform: "translateX(calc(-100% - 8px))" }
                }
                title={labels?.[active]}
                rows={series.map((s, i) => ({
                  label: s.label,
                  value: fmt(s)(s.data[active] ?? NaN),
                  color: s.type === "bar" && s.muted ? "var(--chart-1)" : colours[i],
                  shape: s.type === "bar" ? "square" : s.dashed ? "dashed" : "line",
                }))}
                total={
                  total && bars.length
                    ? formatValue(bars.reduce((sum, { s }) => sum + (Number.isFinite(s.data[active]) ? s.data[active] : 0), 0))
                    : undefined
                }
              />
            </>
          )}
        </div>
        {yAxis && right && ticksColumn(right.tickValues, rightFormat, rightSeries[0], "right")}
        {labels && labels.length > 0 && (
          <div aria-hidden className={cn("ce-meta relative mt-2 h-4 font-ce-mono text-[11px] leading-[16px] tracking-[0.32px] whitespace-nowrap text-(--ce-ink-helper)", yAxis && "col-start-2")}>
            {labels.map((label, i) =>
              i % labelStep === 0 ? (
                <span key={i} className="absolute top-0 -translate-x-1/2" style={{ left: `${x(i)}%` }}>
                  {label}
                </span>
              ) : null
            )}
          </div>
        )}
      </div>
      <span className="sr-only" aria-live="polite">
        {active !== null ? pointText(active) : ""}
      </span>
    </div>
  )
}

export { ComposedChart }
export type { ComposedChartSeries }
