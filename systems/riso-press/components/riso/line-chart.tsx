"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { ChartLegend, chartColor } from "@/components/riso/donut-chart"
import { ChartTooltip } from "@/components/riso/chart-tooltip"

/**
 * Line Chart · Riso Press
 * Crisp ink registration curves over 1px hairline rules and a 2px ink baseline.
 * Area series fill with a 5px SVG halftone dot screen instead of soft gradients; active points stamp square markers and open a .dr-overlay tooltip.
 * <LineChart labels={days} yAxis series={[{ label: "Current", data }, { label: "Prior", data: prev, dashed: true }]} />
 */

type LineChartSeries = {
  label: string
  data: number[]
  /** Any CSS colour; defaults to var(--chart-(i+1)). */
  color?: string
  /** Dashed stroke for comparison / baseline series. */
  dashed?: boolean
  /** Fill under the curve with a Risograph halftone dot pattern. */
  area?: boolean
}

type LineChartProps = Omit<React.ComponentProps<"div">, "children"> & {
  series: LineChartSeries[]
  /** X labels, one per data point. Thinned automatically when crowded. */
  labels?: string[]
  /** Height of the plot area in px. */
  height?: number
  /** Show the spot-ink legend above the plot. Defaults to true when more than one series. */
  legend?: boolean
  /** 1px horizontal ink rules across the plot. Defaults to `yAxis`. */
  grid?: boolean
  /** 9px mono tick values on the left. */
  yAxis?: boolean
  /** Number of gridline intervals. */
  ticks?: number
  min?: number
  max?: number
  /** Formats values in the tooltip and y axis. */
  formatValue?: (value: number) => string
  /** Crosshair + .dr-overlay readout on pointer hover or keyboard arrows. */
  tooltip?: boolean
}

const compactFmt = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 })
const formatCompact = (v: number) => compactFmt.format(v)

function niceStep(raw: number) {
  if (!Number.isFinite(raw) || raw <= 0) return 1
  const exp = 10 ** Math.floor(Math.log10(raw))
  const f = raw / exp
  return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * exp
}

/**
 * Shared axis domain rounded to clean tick intervals. Exported for ComposedChart and RadarChart.
 */
function chartDomain(values: number[], ticks: number, min?: number, max?: number, zero = true) {
  const finite = values.filter(Number.isFinite)
  const dataMin = finite.length ? Math.min(...finite) : 0
  const dataMax = finite.length ? Math.max(...finite) : 1
  const lo0 = min ?? (zero ? Math.min(0, dataMin) : dataMin)
  const step = niceStep(((max ?? dataMax) - lo0) / ticks)
  const lo = min ?? Math.floor(lo0 / step) * step
  const hi = max ?? lo + Math.max(1, Math.ceil((dataMax - lo) / step)) * step
  const spans = max !== undefined || min !== undefined ? ticks : Math.round((hi - lo) / step)
  const tickValues = Array.from({ length: spans + 1 }, (_, k) => lo + ((hi - lo) * k) / spans)
  return { lo, hi: hi === lo ? lo + 1 : hi, tickValues }
}

function LineChart({
  className,
  series,
  labels,
  height = 148,
  legend,
  yAxis = false,
  grid = yAxis,
  ticks = 3,
  min,
  max,
  formatValue = formatCompact,
  tooltip = true,
  "aria-label": ariaLabel,
  ...props
}: LineChartProps) {
  const [cursor, setCursor] = React.useState<number | null>(null)
  const plotRef = React.useRef<HTMLDivElement>(null)
  const screenId = React.useId().replace(/:/g, "")

  const total = Math.max(0, ...series.map((s) => s.data.length))
  const { lo, hi, tickValues } = chartDomain(
    series.flatMap((s) => s.data),
    ticks,
    min,
    max,
    series.some((s) => s.area)
  )
  const xPos = (i: number) => (total <= 1 ? 50 : (i / (total - 1)) * 100)
  const yPos = (v: number) => (1 - (v - lo) / (hi - lo)) * 100
  const inkOf = (s: LineChartSeries, i: number) => s.color ?? chartColor(i)
  const hasLegend = legend ?? series.length > 1

  const traceOf = (values: number[]) =>
    values.map((v, i) => (Number.isFinite(v) ? `${i === 0 ? "M" : "L"}${xPos(i).toFixed(2)} ${yPos(v).toFixed(2)}` : "")).join(" ")

  const stride = labels ? Math.max(1, Math.ceil(labels.length / 7)) : 1
  const readout = (i: number) =>
    [labels?.[i], ...series.map((s) => `${s.label} ${formatValue(s.data[i] ?? NaN)}`)].filter(Boolean).join(", ")

  const summary =
    ariaLabel ??
    `Line chart, ${series.map((s) => s.label).join(" vs ")}${labels?.length ? `, ${labels[0]} to ${labels[labels.length - 1]}` : ""}`

  function pickAt(clientX: number) {
    const box = plotRef.current?.getBoundingClientRect()
    if (!box || total === 0) return
    const ratio = Math.min(1, Math.max(0, (clientX - box.left) / box.width))
    setCursor(Math.round(ratio * (total - 1)))
  }

  function handleKey(e: React.KeyboardEvent) {
    if (!tooltip || total === 0) return
    const end = total - 1
    const next =
      e.key === "ArrowRight" ? Math.min(end, (cursor ?? -1) + 1)
      : e.key === "ArrowLeft" ? Math.max(0, (cursor ?? total) - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? end
      : e.key === "Escape" ? null
      : undefined
    if (next === undefined) return
    e.preventDefault()
    setCursor(next)
  }

  const cursorX = cursor !== null ? xPos(cursor) : 0

  return (
    <div data-slot="line-chart" className={cn("grid w-full min-w-0 gap-[10px]", className)} {...props}>
      {hasLegend && (
        <ChartLegend
          orientation="horizontal"
          items={series.map((s, i) => ({ label: s.label, color: inkOf(s, i), shape: s.dashed ? "dashed" : "line" }))}
        />
      )}
      <div className={cn("grid min-w-0", yAxis && "grid-cols-[auto_minmax(0,1fr)] gap-x-[10px]")}>
        {yAxis && (
          <div aria-hidden className="dr-label relative text-muted-foreground tabular-nums">
            <div className="invisible h-0 overflow-hidden">
              {tickValues.map((t) => (
                <div key={t}>{formatValue(t)}</div>
              ))}
            </div>
            {tickValues.map((t) => (
              <span key={t} className="absolute right-0 -translate-y-1/2 whitespace-nowrap" style={{ top: `${yPos(t)}%` }}>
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
          onPointerMove={tooltip ? (e) => pickAt(e.clientX) : undefined}
          onPointerLeave={tooltip ? () => setCursor(null) : undefined}
          onKeyDown={handleKey}
          onBlur={() => setCursor(null)}
          className="relative rounded-none border-b-2 border-(--dr-rule) outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--dr-ink-blue)"
          style={{ height }}
        >
          {grid &&
            tickValues.map((t) => (
              <i
                key={t}
                aria-hidden
                className="pointer-events-none absolute inset-x-0 block border-t border-foreground/30"
                style={{ top: `${yPos(t)}%` }}
              />
            ))}
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible" aria-hidden>
            <defs>
              {series.map((s, i) =>
                s.area ? (
                  <pattern
                    key={i}
                    id={`${screenId}-${i}`}
                    width={5}
                    height={5}
                    patternUnits="userSpaceOnUse"
                  >
                    <circle cx={2.5} cy={2.5} r={1.15} fill={inkOf(s, i)} fillOpacity={0.34} />
                  </pattern>
                ) : null
              )}
            </defs>
            {series.map((s, i) =>
              s.area && s.data.length > 1 ? (
                <path
                  key={`fill-${i}`}
                  d={`${traceOf(s.data)} L${xPos(s.data.length - 1)} 100 L${xPos(0)} 100 Z`}
                  fill={`url(#${screenId}-${i})`}
                />
              ) : null
            )}
            {series.map((s, i) => (
              <path
                key={`ink-${i}`}
                d={traceOf(s.data)}
                fill="none"
                stroke={inkOf(s, i)}
                strokeWidth={2}
                strokeLinejoin="miter"
                strokeLinecap="square"
                strokeDasharray={s.dashed ? "5 3" : undefined}
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>

          {cursor !== null && (
            <>
              <i
                aria-hidden
                className="pointer-events-none absolute inset-y-0 block border-l border-dashed border-(--dr-rule)"
                style={{ left: `${cursorX}%` }}
              />
              {series.map((s, i) =>
                Number.isFinite(s.data[cursor]) ? (
                  <i
                    key={i}
                    aria-hidden
                    className="pointer-events-none absolute block size-[8px] -translate-1/2 rounded-none border-2 border-card"
                    style={{ left: `${cursorX}%`, top: `${yPos(s.data[cursor])}%`, background: inkOf(s, i) }}
                  />
                ) : null
              )}
              <ChartTooltip
                aria-hidden
                className="pointer-events-none absolute top-[4px] z-10"
                style={{
                  left: `${cursorX}%`,
                  transform: cursorX < 60 ? "translateX(10px)" : "translateX(calc(-100% - 10px))",
                }}
                title={labels?.[cursor]}
                rows={series.map((s, i) => ({
                  label: s.label,
                  value: formatValue(s.data[cursor] ?? NaN),
                  color: inkOf(s, i),
                  shape: s.dashed ? "dashed" : "line",
                }))}
              />
            </>
          )}
        </div>
        {labels && labels.length > 0 && (
          <div
            aria-hidden
            className={cn("dr-label relative mt-[6px] h-[14px] whitespace-nowrap text-muted-foreground", yAxis && "col-start-2")}
          >
            {labels.map((label, i) =>
              i === labels.length - 1 || (i % stride === 0 && labels.length - 1 - i >= stride * 0.6) ? (
                <span
                  key={i}
                  className="absolute top-0"
                  style={{
                    left: `${xPos(i)}%`,
                    transform: total <= 1 ? "translateX(-50%)" : i === 0 ? "none" : i === total - 1 ? "translateX(-100%)" : "translateX(-50%)",
                  }}
                >
                  {label}
                </span>
              ) : null
            )}
          </div>
        )}
      </div>
      <span className="sr-only" aria-live="polite">
        {cursor !== null ? readout(cursor) : ""}
      </span>
    </div>
  )
}

export { LineChart, chartDomain }
export type { LineChartProps, LineChartSeries }
