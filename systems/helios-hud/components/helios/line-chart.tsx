"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { ChartLegend, chartColor } from "@/components/helios/donut-chart"

/**
 * Line Chart · Helios HUD
 * Telemetry signal oscilloscope inside a 1.5px bracketed HUD frame (.hh-brackets + .hh-rail-top) with a live channel header,
 * 1px dashed horizontal gridlines, miter-joined signal paths, cyan dashed crosshair cursor, square active vertices,
 * unclipped bracketed popover tooltip, and a 3-cell min/max/latest readout strip.
 * Usage: <LineChart labels={days} series={[{ label: "This month", data }, { label: "Last month", data: prev, dashed: true }]} />
 */

type LineChartSeries = {
  label: string
  data: number[]
  color?: string
  dashed?: boolean
  area?: boolean
}

type LineChartProps = Omit<React.ComponentProps<"div">, "children"> & {
  series: LineChartSeries[]
  labels?: string[]
  height?: number
  legend?: boolean
  grid?: boolean
  yAxis?: boolean
  ticks?: number
  min?: number
  max?: number
  formatValue?: (value: number) => string
  tooltip?: boolean
}

const compact = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 })
const defaultFormat = (v: number) => compact.format(v)

function niceStep(raw: number) {
  if (!Number.isFinite(raw) || raw <= 0) return 1
  const exp = 10 ** Math.floor(Math.log10(raw))
  const f = raw / exp
  return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * exp
}

function chartDomain(values: number[], ticks: number, min?: number, max?: number, zero = true) {
  const finite = values.filter(Number.isFinite)
  const dataMin = finite.length ? Math.min(...finite) : 0
  const dataMax = finite.length ? Math.max(...finite) : 1
  const lo0 = min ?? (zero ? Math.min(0, dataMin) : dataMin)
  const step = niceStep(((max ?? dataMax) - lo0) / ticks)
  const lo = min ?? Math.floor(lo0 / step) * step
  const hi = max ?? lo + Math.max(1, Math.ceil((dataMax - lo) / step)) * step
  const count = max !== undefined || min !== undefined ? ticks : Math.round((hi - lo) / step)
  const tickValues = Array.from({ length: count + 1 }, (_, k) => lo + ((hi - lo) * k) / count)
  return { lo, hi: hi === lo ? lo + 1 : hi, tickValues }
}

function LineChart({
  className,
  series,
  labels,
  height = 140,
  legend,
  yAxis = false,
  grid = yAxis,
  ticks = 3,
  min,
  max,
  formatValue = defaultFormat,
  tooltip = true,
  "aria-label": ariaLabel,
  ...props
}: LineChartProps) {
  const [active, setActive] = React.useState<number | null>(null)
  const plotRef = React.useRef<HTMLDivElement>(null)
  const gradientId = React.useId().replace(/:/g, "")

  const count = Math.max(0, ...series.map((s) => s.data.length))
  const allVals = series.flatMap((s) => s.data).filter(Number.isFinite)
  const { lo, hi, tickValues } = chartDomain(
    allVals,
    ticks,
    min,
    max,
    series.some((s) => s.area)
  )
  const x = (i: number) => (count <= 1 ? 50 : (i / (count - 1)) * 100)
  const y = (v: number) => (1 - (v - lo) / (hi - lo)) * 100
  const colorOf = (s: LineChartSeries, i: number) => s.color ?? chartColor(i)
  const showLegend = legend ?? series.length > 1

  const pathOf = (data: number[]) =>
    data
      .map((v, i) => (Number.isFinite(v) ? `${i === 0 ? "M" : "L"}${x(i).toFixed(3)} ${y(v).toFixed(3)}` : ""))
      .join(" ")

  const labelStep = labels ? Math.max(1, Math.ceil(labels.length / 7)) : 1
  const pointText = (i: number) =>
    [labels?.[i], ...series.map((s) => `${s.label} ${formatValue(s.data[i] ?? NaN)}`)].filter(Boolean).join(", ")

  const summary =
    ariaLabel ??
    `Line chart, ${series.map((s) => s.label).join(" vs ")}${labels?.length ? `, ${labels[0]} to ${labels[labels.length - 1]}` : ""}`

  function pick(clientX: number) {
    const rect = plotRef.current?.getBoundingClientRect()
    if (!rect || count === 0) return
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width))
    setActive(Math.round(ratio * (count - 1)))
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

  const activeX = active !== null ? x(active) : 0
  const leadSeries = series[0]
  const leadIdx = active ?? count - 1
  const leadVal = leadSeries && leadIdx >= 0 ? leadSeries.data[leadIdx] : NaN
  const dataMin = allVals.length ? Math.min(...allVals) : 0
  const dataMax = allVals.length ? Math.max(...allVals) : 0

  return (
    <div
      data-slot="line-chart"
      className={cn(
        "hh-brackets hh-rail-top grid w-full min-w-0 rounded-none border-(length:--hh-frame) border-(--hh-sheet-line) bg-card pt-(--hh-rail)",
        className
      )}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-(--hh-gap-led) border-b-(length:--hh-hair) border-border bg-surface-2 px-(--hh-pad-chip) py-(--hh-gap-led) font-hh-mono text-hh-micro tracking-[0.08em] uppercase">
        <span className="inline-flex items-center gap-(--hh-gap-led) text-foreground">
          <i aria-hidden className="hh-dot text-primary" />
          <span>TRACE // {series.length} CH</span>
        </span>
        <span className="hh-bracket-label font-bold text-(--hh-brand-text) tabular-nums">
          {Number.isFinite(leadVal)
            ? `${labels?.[leadIdx] ? `${labels[leadIdx]} · ` : ""}${formatValue(leadVal)}`
            : `PTS ${count}`}
        </span>
      </div>

      <div className="grid gap-(--hh-gap-chip) p-(--hh-pad-chip)">
        {showLegend && (
          <ChartLegend
            orientation="horizontal"
            items={series.map((s, i) => ({ label: s.label, color: colorOf(s, i), shape: s.dashed ? "dashed" : "line" }))}
          />
        )}

        <div className={cn("grid min-w-0", yAxis && "grid-cols-[auto_minmax(0,1fr)] gap-x-(--hh-gap-led)")}>
          {yAxis && (
            <div aria-hidden className="relative font-hh-mono text-hh-micro leading-none uppercase text-muted-foreground tabular-nums">
              <div className="invisible h-0 overflow-hidden">
                {tickValues.map((t) => (
                  <div key={t}>{formatValue(t)}</div>
                ))}
              </div>
              {tickValues.map((t) => (
                <span key={t} className="absolute right-0 -translate-y-1/2 whitespace-nowrap" style={{ top: `${y(t)}%` }}>
                  {formatValue(t)}
                </span>
              ))}
            </div>
          )}
          <div
            ref={plotRef}
            role="img"
            aria-label={summary}
            tabIndex={tooltip ? 0 : undefined}
            onPointerMove={tooltip ? (e) => pick(e.clientX) : undefined}
            onPointerLeave={tooltip ? () => setActive(null) : undefined}
            onKeyDown={onKeyDown}
            onBlur={() => setActive(null)}
            className="relative rounded-none border-b-(length:--hh-frame) border-input outline-none focus-visible:outline-(length:--hh-frame) focus-visible:outline-dashed focus-visible:outline-primary"
            style={{ height }}
          >
            {grid &&
              tickValues.map((t) => (
                <i
                  key={t}
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 block border-t-(length:--hh-hair) border-dashed border-border"
                  style={{ top: `${y(t)}%` }}
                />
              ))}
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible" aria-hidden>
              <defs>
                {series.map((s, i) =>
                  s.area ? (
                    <linearGradient key={i} id={`${gradientId}-${i}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor={colorOf(s, i)} stopOpacity={0.3} />
                      <stop offset="1" stopColor={colorOf(s, i)} stopOpacity={0} />
                    </linearGradient>
                  ) : null
                )}
              </defs>
              {series.map((s, i) =>
                s.area && s.data.length > 1 ? (
                  <path
                    key={`a${i}`}
                    d={`${pathOf(s.data)} L${x(s.data.length - 1)} 100 L${x(0)} 100 Z`}
                    fill={`url(#${gradientId}-${i})`}
                  />
                ) : null
              )}
              {series.map((s, i) => (
                <path
                  key={`l${i}`}
                  d={pathOf(s.data)}
                  fill="none"
                  stroke={colorOf(s, i)}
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
                <i
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 block border-l-(length:--hh-hair) border-dashed border-cyan"
                  style={{ left: `${activeX}%` }}
                />
                {series.map((s, i) =>
                  Number.isFinite(s.data[active]) ? (
                    <i
                      key={i}
                      aria-hidden
                      className="pointer-events-none absolute block size-(--hh-dot) -translate-1/2 rounded-none border-(length:--hh-hair) border-background"
                      style={{ left: `${activeX}%`, top: `${y(s.data[active])}%`, background: colorOf(s, i) }}
                    />
                  ) : null
                )}
                <div
                  aria-hidden
                  data-slot="chart-tooltip"
                  className="hh-brackets pointer-events-none absolute top-0 z-10 grid min-w-[136px] gap-(--hh-gap-led) rounded-none border-(length:--hh-frame) border-(--hh-sheet-line) bg-popover px-(--hh-pad-chip) py-(--hh-gap-led) font-hh-mono text-hh-meta text-popover-foreground shadow-hh-overlay"
                  style={{
                    left: `${activeX}%`,
                    transform: activeX < 60 ? "translateX(10px)" : "translateX(calc(-100% - 10px))",
                  }}
                >
                  {labels?.[active] && (
                    <span className="border-b-(length:--hh-hair) border-border pb-1 text-hh-micro tracking-[0.08em] uppercase text-(--hh-brand-text)">
                      // {labels[active]}
                    </span>
                  )}
                  {series.map((s, i) => (
                    <span key={i} className="flex items-center gap-(--hh-gap-led) whitespace-nowrap">
                      <i
                        className={cn("inline-block h-0 w-[10px] border-t-(length:--hh-frame)", s.dashed && "border-dashed")}
                        style={{ borderColor: colorOf(s, i) }}
                      />
                      <span className="flex-1 uppercase text-muted-foreground">{s.label}</span>
                      <b className="font-semibold text-foreground tabular-nums">{formatValue(s.data[active] ?? NaN)}</b>
                    </span>
                  ))}
                </div>
              </>
            )}
          </div>
          {labels && labels.length > 0 && (
            <div
              aria-hidden
              className={cn("relative mt-(--hh-gap-led) h-[14px] font-hh-mono text-hh-micro uppercase whitespace-nowrap text-muted-foreground tabular-nums", yAxis && "col-start-2")}
            >
              {labels.map((label, i) =>
                i === labels.length - 1 || (i % labelStep === 0 && labels.length - 1 - i >= labelStep * 0.6) ? (
                  <span
                    key={i}
                    className="absolute top-0"
                    style={{
                      left: `${x(i)}%`,
                      transform: count <= 1 ? "translateX(-50%)" : i === 0 ? "none" : i === count - 1 ? "translateX(-100%)" : "translateX(-50%)",
                    }}
                  >
                    {label}
                  </span>
                ) : null
              )}
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-3 border-t-(length:--hh-hair) border-border bg-surface-2 font-hh-mono text-hh-micro uppercase">
        <div className="hh-cell border-l-0 py-(--hh-gap-led)">
          <span>MIN</span>
          <b className="text-hh-label text-muted-foreground tabular-nums">{formatValue(dataMin)}</b>
        </div>
        <div className="hh-cell py-(--hh-gap-led)">
          <span>PEAK</span>
          <b className="text-hh-label text-cyan tabular-nums">{formatValue(dataMax)}</b>
        </div>
        <div className="hh-cell py-(--hh-gap-led)">
          <span>ACTIVE</span>
          <b className="text-hh-label text-(--hh-brand-text) tabular-nums">{Number.isFinite(leadVal) ? formatValue(leadVal) : "—"}</b>
        </div>
      </div>

      <span className="sr-only" aria-live="polite">
        {active !== null ? pointText(active) : ""}
      </span>
    </div>
  )
}

export { LineChart, chartDomain }
export type { LineChartProps, LineChartSeries }
