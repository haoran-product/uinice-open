"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { ChartLegend, chartColor } from "@/components/cerulean/donut-chart"
import { chartDomain } from "@/components/cerulean/line-chart"
import { ChartTooltip } from "@/components/cerulean/chart-tooltip"

/**
 * Composed Chart · Cerulean Air
 * Combines Cerulean Air's soft pill-capped columns (--ca-well muted bars highlighted in chart-1, or white over .ca-atmos)
 * with crisp 1.75px curves inside a 24px --ca-sunken sky-mist bed, a floating .ca-nav-rail capsule legend strip
 * with active column pill, 10px Micro axis ticks, and a 20px .ca-float interactive ChartTooltip.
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
  surface = "default",
  height = 180,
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
  surface?: "default" | "atmos"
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
  const atmos = surface === "atmos"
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
  const colours = series.map((s) =>
    s.type === "bar" && s.muted
      ? atmos
        ? "rgb(255 255 255 / 0.36)"
        : "var(--ca-well)"
      : s.color ?? (atmos ? "#ffffff" : chartColor(colourIndex++))
  )
  const bars = series.map((s, i) => ({ s, i })).filter(({ s }) => s.type === "bar")
  const lines = series.map((s, i) => ({ s, i })).filter(({ s }) => s.type === "line")
  const hiColumn = active ?? count - 1

  const pathOf = (s: ComposedChartSeries) =>
    s.data.map((v, i) => (Number.isFinite(v) ? `${i === 0 ? "M" : "L"}${x(i).toFixed(2)} ${y(v, s).toFixed(2)}` : "")).join(" ")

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
    <div
      aria-hidden
      className={cn(
        "relative font-ca-mono text-[11px] leading-none tabular-nums",
        atmos ? "text-white/75" : "text-(--ca-muted-2)"
      )}
    >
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
    "grid min-w-0 gap-x-[14px]",
    yAxis && right ? "grid-cols-[auto_minmax(0,1fr)_auto]" : yAxis ? "grid-cols-[auto_minmax(0,1fr)]" : "grid-cols-1"
  )

  return (
    <div
      data-slot="composed-chart"
      data-surface={surface}
      className={cn("grid w-full min-w-0 gap-[14px]", className)}
      {...props}
    >
      {legend && (
        <div
          className={cn(
            "flex flex-wrap items-center justify-between gap-[10px] rounded-full px-[14px] py-[7px]",
            atmos ? "bg-white/14 text-white" : "ca-nav-rail h-auto"
          )}
        >
          <ChartLegend
            orientation="horizontal"
            items={series.map((s, i) => ({
              label: s.label,
              color: s.type === "bar" && s.muted ? (atmos ? "#ffffff" : "var(--chart-1)") : colours[i],
              shape: s.type === "bar" ? "square" : s.dashed ? "dashed" : "line",
            }))}
          />
          {active !== null && labels?.[active] && (
            <span
              className={cn(
                "ca-pill-tag h-[22px] text-[10px] font-medium tracking-[0.06em] uppercase tabular-nums",
                atmos ? "bg-white/18 text-white" : "bg-(--ca-tint) text-(--ca-tint-ink)"
              )}
            >
              {labels[active]}
            </span>
          )}
        </div>
      )}
      <div className={cn("rounded-[24px] px-[18px] py-[18px]", atmos ? "bg-white/10" : "bg-(--ca-sunken)/55")}>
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
            className="relative rounded-[14px] outline-none focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring"
            style={{ height }}
          >
            {grid &&
              left.tickValues.map((t) => (
                <i
                  key={t}
                  aria-hidden
                  className={cn("absolute inset-x-0 block h-px", atmos ? "bg-white/20" : "bg-border/70")}
                  style={{ top: `${(1 - (t - left.lo) / (left.hi - left.lo)) * 100}%` }}
                />
              ))}
            {active !== null && (
              <i
                aria-hidden
                className={cn(
                  "pointer-events-none absolute inset-y-0 block rounded-[14px]",
                  atmos ? "bg-white/14" : "bg-(--ca-tint)/65"
                )}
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
                <div className="flex h-full w-[56%] gap-[5px]">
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
                            "absolute inset-x-0 min-h-[6px] rounded-full transition-colors motion-reduce:transition-none",
                            s.muted && c === hiColumn && (atmos ? "bg-white!" : "bg-(--chart-1)!")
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
                  strokeWidth={1.75}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  strokeDasharray={s.dashed ? "4 4" : undefined}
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
                      className="pointer-events-none absolute block size-[10px] -translate-1/2 rounded-full ring-[3px] ring-card shadow-ca-soft"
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
            <div
              aria-hidden
              className={cn(
                "ca-micro relative mt-[12px] h-[16px] whitespace-nowrap uppercase tabular-nums",
                atmos && "text-white/75",
                yAxis && "col-start-2"
              )}
            >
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
      </div>
      <span className="sr-only" aria-live="polite">
        {active !== null ? pointText(active) : ""}
      </span>
    </div>
  )
}

export { ComposedChart }
export type { ComposedChartSeries }
