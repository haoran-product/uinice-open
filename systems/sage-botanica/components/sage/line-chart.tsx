"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { ChartLegend, chartColor } from "@/components/sage/donut-chart"

/**
 * Line Chart · Sage Botanica
 * Hand-written botanical SVG line plot over dashed `--sb-vein` gridlines with 10px uppercase Outfit ticks,
 * `--sb-stem` crosshair, and a leaf-cut canopy tooltip (`rounded-[14px] rounded-bl-[24px] shadow-sb-canopy`).
 * Hover or focus + arrow keys inspect each point.
 * Usage: <LineChart labels={days} series={[{ label: "This month", data }, { label: "Last month", data: prev, dashed: true }]} />
 */

type LineChartSeries = {
  label: string
  data: number[]
  /** Any CSS colour; defaults to var(--chart-(i+1)). */
  color?: string
  /** Dashed stroke, for comparison / previous-period series. */
  dashed?: boolean
  /** Fill the area under the line with a fading gradient. */
  area?: boolean
}

type LineChartProps = Omit<React.ComponentProps<"div">, "children"> & {
  series: LineChartSeries[]
  /** X labels, one per data point. Thinned automatically when crowded. */
  labels?: string[]
  /** Height of the plot area in px (legend and x labels are extra). */
  height?: number
  /** Show the legend above the plot. Defaults to true when there is more than one series. */
  legend?: boolean
  /** Dashed horizontal gridlines. Defaults to `yAxis`. */
  grid?: boolean
  /** Tick values on the left, in Outfit tabular figures. */
  yAxis?: boolean
  /** Number of gridline intervals. */
  ticks?: number
  min?: number
  max?: number
  /** Formats values in the tooltip and y axis. Defaults to compact numbers (12.4k). */
  formatValue?: (value: number) => string
  /** Crosshair + canopy value card on hover / keyboard focus. */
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

/** Shared scale rounded to nice ticks. Exported for custom charts. */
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
  height = 148,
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
  const { lo, hi, tickValues } = chartDomain(
    series.flatMap((s) => s.data),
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

  return (
    <div data-slot="line-chart" className={cn("grid w-full min-w-0 gap-[10px]", className)} {...props}>
      {showLegend && (
        <ChartLegend
          orientation="horizontal"
          items={series.map((s, i) => ({ label: s.label, color: colorOf(s, i), shape: s.dashed ? "dashed" : "line" }))}
        />
      )}
      <div className={cn("grid min-w-0", yAxis && "grid-cols-[auto_minmax(0,1fr)] gap-x-[10px]")}>
        {yAxis && (
          <div
            aria-hidden
            className="relative font-sb-display text-[10px] font-semibold uppercase tracking-[0.04em] leading-none text-(--sb-mist) tabular-nums"
          >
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
          className="relative rounded-[10px] outline-none focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring"
          style={{ height }}
        >
          {grid &&
            tickValues.map((t) => (
              <i
                key={t}
                aria-hidden
                className="absolute inset-x-0 block border-t border-dashed border-(--sb-vein)"
                style={{ top: `${y(t)}%` }}
              />
            ))}
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible" aria-hidden>
            <defs>
              {series.map((s, i) =>
                s.area ? (
                  <linearGradient key={i} id={`${gradientId}-${i}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor={colorOf(s, i)} stopOpacity={0.24} />
                    <stop offset="1" stopColor={colorOf(s, i)} stopOpacity={0.01} />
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
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeDasharray={s.dashed ? "4 3" : undefined}
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>

          {active !== null && (
            <>
              <i
                aria-hidden
                className="pointer-events-none absolute inset-y-0 block w-px bg-(--sb-stem)"
                style={{ left: `${activeX}%` }}
              />
              {series.map((s, i) =>
                Number.isFinite(s.data[active]) ? (
                  <i
                    key={i}
                    aria-hidden
                    className="pointer-events-none absolute block size-[9px] -translate-1/2 rounded-full border-2 border-card"
                    style={{ left: `${activeX}%`, top: `${y(s.data[active])}%`, background: colorOf(s, i) }}
                  />
                ) : null
              )}
              <div
                aria-hidden
                data-slot="chart-tooltip"
                className="sb-canopy pointer-events-none absolute top-0 z-10 grid min-w-[128px] gap-[5px] rounded-[14px] rounded-bl-[24px] border border-(--sb-vein) bg-popover px-[12px] py-[10px] text-[12px] text-popover-foreground shadow-sb-canopy"
                style={{
                  left: `${activeX}%`,
                  transform: activeX < 60 ? "translateX(10px)" : "translateX(calc(-100% - 10px))",
                }}
              >
                {labels?.[active] && (
                  <span className="sb-spec-label text-[9px] font-semibold uppercase tracking-[0.06em] text-(--sb-mist)">
                    {labels[active]}
                  </span>
                )}
                {series.map((s, i) => (
                  <span key={i} className="flex items-center gap-[8px] whitespace-nowrap">
                    <i
                      className={cn("inline-block h-0 w-[10px] border-t-2", s.dashed && "border-dashed")}
                      style={{ borderColor: colorOf(s, i) }}
                    />
                    <span className="flex-1 text-(--sb-mist)">{s.label}</span>
                    <b className="font-sb-display tabular-nums font-semibold text-foreground">
                      {formatValue(s.data[active] ?? NaN)}
                    </b>
                  </span>
                ))}
              </div>
            </>
          )}
        </div>
        {labels && labels.length > 0 && (
          <div
            aria-hidden
            className={cn(
              "relative mt-[6px] h-[16px] font-sb-display text-[10px] font-semibold uppercase tracking-[0.04em] whitespace-nowrap text-(--sb-mist)",
              yAxis && "col-start-2"
            )}
          >
            {labels.map((label, i) =>
              i === labels.length - 1 || (i % labelStep === 0 && labels.length - 1 - i >= labelStep * 0.6) ? (
                <span
                  key={i}
                  className="absolute top-0"
                  style={{
                    left: `${x(i)}%`,
                    transform:
                      count <= 1
                        ? "translateX(-50%)"
                        : i === 0
                          ? "none"
                          : i === count - 1
                            ? "translateX(-100%)"
                            : "translateX(-50%)",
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
        {active !== null ? pointText(active) : ""}
      </span>
    </div>
  )
}

export { LineChart, chartDomain }
export type { LineChartProps, LineChartSeries }
