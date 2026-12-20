"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { ChartLegend, chartColor } from "@/components/helios/donut-chart"
import { chartDomain } from "@/components/helios/line-chart"
import { ChartTooltip } from "@/components/helios/chart-tooltip"

/**
 * Composed Chart · Helios HUD
 * Dual-axis bar + signal line telemetry monitor framed in a 1.5px bracketed bezel (.hh-brackets + .hh-rail-top)
 * with a `// DUAL-BUS` telemetry header showing L/R axis bounds, scanline plot bay (.hh-scan), 1px dashed
 * gridlines, 0px LED-capped columns, miter-joined signal traces with SVG square vertex markers, X-axis ruler ticks,
 * and a 3-cell HUD readout strip along the bottom.
 * Usage: <ComposedChart labels={months} yAxis series={[{ type: "bar", label: "Revenue", data: rev, muted: true }, { type: "line", label: "Orders", data: orders, axis: "right" }]} />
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
  height = 160,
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
  const colours = series.map((s) => (s.type === "bar" && s.muted ? "var(--hh-surface-3)" : s.color ?? chartColor(colourIndex++)))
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
    <div aria-hidden className="relative font-hh-mono text-hh-micro leading-none tracking-[0.04em] uppercase text-faint tabular-nums">
      <div className="invisible h-0 overflow-hidden">
        {values.map((t) => <div key={t}>{format(t)}</div>)}
      </div>
      {values.map((t) => (
        <span
          key={t}
          className={cn(
            "absolute -translate-y-1/2 whitespace-nowrap",
            side === "left" ? "right-0 pr-(--hh-gap-led)" : "left-0 pl-(--hh-gap-led)"
          )}
          style={{ top: `${s ? y(t, s) : (1 - (t - left.lo) / (left.hi - left.lo)) * 100}%` }}
        >
          {format(t)}
        </span>
      ))}
    </div>
  )

  const activeX = active !== null ? x(active) : 0
  const inspectCol = Math.max(0, Math.min(count - 1, hiColumn))
  const barVal = bars[0] ? fmt(bars[0].s)(bars[0].s.data[inspectCol] ?? NaN) : "—"
  const lineVal = lines[0] ? fmt(lines[0].s)(lines[0].s.data[inspectCol] ?? NaN) : "—"
  const scaleTag = right
    ? `L ${formatValue(left.lo)}..${formatValue(left.hi)} // R ${rightFormat(right.lo)}..${rightFormat(right.hi)}`
    : `L ${formatValue(left.lo)}..${formatValue(left.hi)}`
  const columns = cn(
    "grid min-w-0 gap-x-(--hh-gap-led)",
    yAxis && right ? "grid-cols-[auto_minmax(0,1fr)_auto]" : yAxis ? "grid-cols-[auto_minmax(0,1fr)]" : "grid-cols-1"
  )

  return (
    <div
      data-slot="composed-chart"
      className={cn(
        "hh-brackets hh-rail-top grid w-full min-w-0 rounded-none border-(length:--hh-frame) border-(--hh-sheet-line) bg-card pt-(--hh-rail)",
        className
      )}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-(--hh-gap-led) border-b-(length:--hh-hair) border-border bg-surface-2 px-(--hh-pad-chip) py-(--hh-gap-led) font-hh-mono text-hh-micro font-semibold tracking-[0.1em] uppercase">
        <span className="inline-flex items-center gap-(--hh-gap-led) text-foreground">
          <i aria-hidden className="hh-dot" style={{ ["--hh-dot-c" as string]: "var(--hh-cyan)" }} />
          <span>// DUAL-BUS TELEMETRY</span>
          <span className="text-faint">[{bars.length} BAR · {lines.length} TRACE]</span>
        </span>
        <span className="inline-flex items-center gap-(--hh-gap-led) tabular-nums">
          <span className="hidden text-muted-foreground sm:inline">{scaleTag}</span>
          <span className="border-(length:--hh-hair) border-border bg-card px-(--hh-gap-led) py-0.5 font-bold text-(--hh-brand-text)">
            {labels?.[inspectCol] ?? `CH-${String(inspectCol + 1).padStart(2, "0")}`}
          </span>
        </span>
      </div>

      <div className="hh-scan grid gap-(--hh-gap-chip) p-(--hh-pad-chip)">
        <div className="flex flex-wrap items-center justify-between gap-(--hh-gap-led) border-b-(length:--hh-hair) border-border pb-(--hh-gap-led)">
          {legend ? (
            <ChartLegend
              orientation="horizontal"
              items={series.map((s, i) => ({
                label: s.label,
                color: s.type === "bar" && s.muted ? "var(--chart-1)" : colours[i],
                shape: s.type === "bar" ? "square" : s.dashed ? "dashed" : "line",
              }))}
            />
          ) : (
            <span aria-hidden className="font-hh-mono text-hh-micro tracking-[0.08em] uppercase text-faint">
              // TELEMETRY PLOT
            </span>
          )}
          <span aria-hidden className="font-hh-mono text-hh-micro font-semibold tracking-[0.08em] uppercase text-muted-foreground tabular-nums">
            {active !== null ? `LOCK [X=${String(active + 1).padStart(2, "0")}/${String(count).padStart(2, "0")}]` : `LIVE [${count} SAMPLES]`}
          </span>
        </div>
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
            className="relative rounded-none border-(length:--hh-hair) border-border border-b-(length:--hh-frame) border-b-input bg-card/55 outline-none focus-visible:outline-(length:--hh-frame) focus-visible:outline-dashed focus-visible:outline-primary"
            style={{ height }}
          >
            {grid &&
              left.tickValues.map((t) => (
                <i
                  key={t}
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 block border-t-(length:--hh-hair) border-dashed border-border"
                  style={{ top: `${(1 - (t - left.lo) / (left.hi - left.lo)) * 100}%` }}
                />
              ))}
            {active !== null && (
              <>
                <i
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 block rounded-none bg-soft/35"
                  style={{ left: `${(active / count) * 100}%`, width: `${100 / count}%` }}
                />
                <i
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 block border-l-(length:--hh-hair) border-dashed border-primary"
                  style={{ left: `${activeX}%` }}
                />
              </>
            )}
            {Array.from({ length: count }, (_, c) => (
              <div
                key={c}
                aria-hidden
                className="pointer-events-none absolute inset-y-0 flex justify-center"
                style={{ left: `${(c / count) * 100}%`, width: `${100 / count}%` }}
              >
                <div className="flex h-full w-[62%] gap-[3px]">
                  {bars.map(({ s, i }) => {
                    const v = s.data[c]
                    if (!Number.isFinite(v)) return <div key={i} className="flex-1" />
                    const top = y(Math.max(v, 0), s)
                    const bottom = 100 - y(Math.min(v, 0), s)
                    const lit = c === hiColumn
                    return (
                      <div key={i} className="relative h-full min-w-0 flex-1">
                        <div
                          data-slot="composed-chart-bar"
                          className={cn(
                            "absolute inset-x-0 min-h-[2px] rounded-none border-t-(length:--hh-rail) border-t-input transition-colors duration-(--hh-quick) ease-hh motion-reduce:transition-none",
                            lit && "hh-led border-t-foreground",
                            s.muted && lit && "bg-(--chart-1)!"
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
                    <span
                      key={i}
                      aria-hidden
                      className="pointer-events-none absolute grid size-[10px] -translate-1/2 place-items-center border-(length:--hh-hair) border-primary bg-card"
                      style={{ left: `${activeX}%`, top: `${y(s.data[active], s)}%` }}
                    >
                      <span className="block size-[4px]" style={{ background: colours[i] }} />
                    </span>
                  ) : null
                )}
                <ChartTooltip
                  aria-hidden
                  className="pointer-events-none absolute top-0 z-10"
                  style={
                    activeX < 60
                      ? { left: `${((active + 1) / count) * 100}%`, transform: "translateX(6px)" }
                      : { left: `${(active / count) * 100}%`, transform: "translateX(calc(-100% - 6px))" }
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
            <div aria-hidden className={cn("relative mt-(--hh-gap-led) h-[18px] font-hh-mono text-hh-micro tracking-[0.06em] uppercase whitespace-nowrap text-muted-foreground tabular-nums", yAxis && "col-start-2")}>
              {labels.map((label, i) =>
                i % labelStep === 0 ? (
                  <span
                    key={i}
                    className={cn(
                      "absolute top-0 inline-flex -translate-x-1/2 flex-col items-center gap-[2px]",
                      i === inspectCol && "font-bold text-(--hh-brand-text)"
                    )}
                    style={{ left: `${x(i)}%` }}
                  >
                    <i className="block h-[4px] w-(--hh-hair) bg-input" />
                    <span>{label}</span>
                  </span>
                ) : null
              )}
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-3 border-t-(length:--hh-hair) border-border bg-surface-2 font-hh-mono text-hh-micro uppercase">
        <div className="hh-cell border-l-0 py-(--hh-gap-led)">
          <span className="inline-flex items-center gap-(--hh-gap-led) truncate">
            <i aria-hidden className="hh-dot text-primary" />
            <span className="truncate">{bars[0]?.s.label ?? "BAR CH"}</span>
          </span>
          <b className="text-hh-label font-bold text-(--hh-brand-text) tabular-nums">{barVal}</b>
        </div>
        <div className="hh-cell py-(--hh-gap-led)">
          <span className="inline-flex items-center gap-(--hh-gap-led) truncate">
            <i aria-hidden className="hh-dot text-cyan" />
            <span className="truncate">{lines[0]?.s.label ?? "TRACE CH"}</span>
          </span>
          <b className="text-hh-label font-bold text-cyan tabular-nums">{lineVal}</b>
        </div>
        <div className="hh-cell py-(--hh-gap-led)">
          <span>WINDOW</span>
          <b className="text-hh-label font-bold text-foreground tabular-nums">{count} PTS</b>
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
