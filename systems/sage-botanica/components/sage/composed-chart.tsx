"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { ChartLegend, chartColor } from "@/components/sage/donut-chart"
import { chartDomain } from "@/components/sage/line-chart"
import { ChartTooltip } from "@/components/sage/chart-tooltip"

/**
 * Composed Chart · Sage Botanica
 * Dual-axis botanical plot seated on a soft `--sb-dew` leaf-cut stage (`rounded-[14px] rounded-bl-[24px]`):
 * borderless `10px`-top `--sb-scoop` bars (`--chart-1` on the active column), curved-cap SVG lines over dashed
 * `--sb-vein` guides, Outfit uppercase ticks, `--sb-leaf` active column bay, and a leaf-cut canopy `ChartTooltip`.
 *   <ComposedChart labels={months} yAxis series={[{ type: "bar", label: "Revenue", data: rev, muted: true },
 *     { type: "line", label: "Orders", data: orders, axis: "right" }]} />
 */

type ComposedChartSeries = {
  type: "bar" | "line"
  label: string
  data: number[]
  /** Any CSS colour; defaults to the next chart colour. */
  color?: string
  /** Line only: dashed stroke for previous period / target. */
  dashed?: boolean
  /** Bar only: `--sb-scoop` bars with the active (or last) column in `--chart-1`. */
  muted?: boolean
  axis?: "left" | "right"
  /** Formats this series in the tooltip and right axis. */
  format?: (value: number) => string
}

const compactNum = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 })
const fmtCompact = (v: number) => compactNum.format(v)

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
  formatValue = fmtCompact,
  tooltip = true,
  total = false,
  "aria-label": ariaLabel,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  series: ComposedChartSeries[]
  /** X labels, one per column. Thinned automatically when crowded. */
  labels?: string[]
  /** Height of the plot area in px. */
  height?: number
  legend?: boolean
  /** Tick values on the left (and on the right when a series uses axis="right"). */
  yAxis?: boolean
  grid?: boolean
  ticks?: number
  min?: number
  max?: number
  formatValue?: (value: number) => string
  tooltip?: boolean
  /** Adds a "Total" row (sum of the bar series) to the tooltip. */
  total?: boolean
}) {
  const [cursor, setCursor] = React.useState<number | null>(null)
  const plotRef = React.useRef<HTMLDivElement>(null)

  const colCount = Math.max(0, labels?.length ?? 0, ...series.map((s) => s.data.length))
  const isRight = (s: ComposedChartSeries) => s.axis === "right"
  const leftAxis = chartDomain(series.filter((s) => !isRight(s)).flatMap((s) => s.data), ticks, min, max, true)
  const rightList = series.filter(isRight)
  const rightVals = rightList.flatMap((s) => s.data)
  const spans = leftAxis.tickValues.length - 1
  const rightZero = rightList.some((s) => s.type === "bar")
  const rightAxis = rightVals.length
    ? chartDomain(rightVals, spans, chartDomain(rightVals, spans, undefined, undefined, rightZero).lo, undefined, rightZero)
    : null

  const scaleOf = (s: ComposedChartSeries) => (isRight(s) && rightAxis ? rightAxis : leftAxis)
  const yPct = (v: number, s: ComposedChartSeries) => {
    const d = scaleOf(s)
    return (1 - (v - d.lo) / (d.hi - d.lo)) * 100
  }
  const xMid = (i: number) => (colCount ? ((i + 0.5) / colCount) * 100 : 50)
  const fmtOf = (s: ComposedChartSeries) => s.format ?? formatValue
  const rightFmt = rightList[0] ? fmtOf(rightList[0]) : formatValue

  let slot = series.some((s) => s.type === "bar" && s.muted) ? 1 : 0
  const shades = series.map((s) => (s.type === "bar" && s.muted ? "var(--sb-scoop)" : s.color ?? chartColor(slot++)))
  const barSeries = series.map((s, i) => ({ s, i })).filter(({ s }) => s.type === "bar")
  const lineSeries = series.map((s, i) => ({ s, i })).filter(({ s }) => s.type === "line")
  const focusCol = cursor ?? colCount - 1

  const traceLine = (s: ComposedChartSeries) =>
    s.data.map((v, i) => (Number.isFinite(v) ? `${i === 0 ? "M" : "L"}${xMid(i).toFixed(2)} ${yPct(v, s).toFixed(2)}` : "")).join(" ")

  const xStride = labels ? Math.max(1, Math.ceil(labels.length / 8)) : 1
  const colReadout = (i: number) =>
    [labels?.[i], ...series.map((s) => `${s.label} ${fmtOf(s)(s.data[i] ?? NaN)}`)].filter(Boolean).join(", ")
  const summary = ariaLabel ?? `Composed chart, ${series.map((s) => `${s.label} (${s.type})`).join(", ")}`

  function pickCol(clientX: number) {
    const box = plotRef.current?.getBoundingClientRect()
    if (!box || colCount === 0) return
    setCursor(Math.min(colCount - 1, Math.max(0, Math.floor(((clientX - box.left) / box.width) * colCount))))
  }

  function handleKey(e: React.KeyboardEvent) {
    if (!tooltip || colCount === 0) return
    const end = colCount - 1
    const next =
      e.key === "ArrowRight" ? Math.min(end, (cursor ?? -1) + 1)
      : e.key === "ArrowLeft" ? Math.max(0, (cursor ?? colCount) - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? end
      : e.key === "Escape" ? null
      : undefined
    if (next === undefined) return
    e.preventDefault()
    setCursor(next)
  }

  const renderAxis = (values: number[], fmt: (v: number) => string, s: ComposedChartSeries | null, side: "left" | "right") => (
    <div
      aria-hidden
      className="sb-spec-label relative font-sb-display text-[10px] font-semibold uppercase tracking-[0.05em] leading-none text-(--sb-mist) tabular-nums"
    >
      <div className="invisible h-0 overflow-hidden">
        {values.map((t) => <div key={t}>{fmt(t)}</div>)}
      </div>
      {values.map((t) => (
        <span
          key={t}
          className={cn("absolute -translate-y-1/2 whitespace-nowrap", side === "left" ? "right-0" : "left-0")}
          style={{ top: `${s ? yPct(t, s) : (1 - (t - leftAxis.lo) / (leftAxis.hi - leftAxis.lo)) * 100}%` }}
        >
          {fmt(t)}
        </span>
      ))}
    </div>
  )

  const cursorX = cursor !== null ? xMid(cursor) : 0
  const gridCols = cn(
    "grid min-w-0 gap-x-[12px]",
    yAxis && rightAxis ? "grid-cols-[auto_minmax(0,1fr)_auto]" : yAxis ? "grid-cols-[auto_minmax(0,1fr)]" : "grid-cols-1"
  )

  return (
    <div
      data-slot="composed-chart"
      className={cn(
        "grid w-full min-w-0 gap-[14px] rounded-[14px] rounded-bl-[24px] bg-(--sb-dew)/50 p-[14px]",
        className
      )}
      {...props}
    >
      {legend && (
        <ChartLegend
          orientation="horizontal"
          items={series.map((s, i) => ({
            label: s.label,
            color: s.type === "bar" && s.muted ? "var(--chart-1)" : shades[i],
            shape: s.type === "bar" ? "square" : s.dashed ? "dashed" : "line",
          }))}
        />
      )}
      <div className={gridCols}>
        {yAxis && renderAxis(leftAxis.tickValues, formatValue, null, "left")}
        <div
          ref={plotRef}
          role="img"
          aria-label={summary}
          tabIndex={tooltip ? 0 : undefined}
          onPointerMove={tooltip ? (e) => pickCol(e.clientX) : undefined}
          onPointerLeave={tooltip ? () => setCursor(null) : undefined}
          onKeyDown={handleKey}
          onBlur={() => setCursor(null)}
          className="relative rounded-[12px] bg-card/75 outline-none focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring"
          style={{ height }}
        >
          {grid &&
            leftAxis.tickValues.map((t) => (
              <i
                key={t}
                aria-hidden
                className="pointer-events-none absolute inset-x-0 block border-t border-dashed border-(--sb-vein)"
                style={{ top: `${(1 - (t - leftAxis.lo) / (leftAxis.hi - leftAxis.lo)) * 100}%` }}
              />
            ))}
          {cursor !== null && (
            <i
              aria-hidden
              className="pointer-events-none absolute inset-y-0 block rounded-[12px] bg-(--sb-leaf)/75"
              style={{ left: `${(cursor / colCount) * 100}%`, width: `${100 / colCount}%` }}
            />
          )}
          {Array.from({ length: colCount }, (_, c) => (
            <div
              key={c}
              aria-hidden
              className="pointer-events-none absolute inset-y-0 flex justify-center"
              style={{ left: `${(c / colCount) * 100}%`, width: `${100 / colCount}%` }}
            >
              <div className="flex h-full w-[68%] gap-[4px]">
                {barSeries.map(({ s, i }) => {
                  const v = s.data[c]
                  if (!Number.isFinite(v)) return <div key={i} className="flex-1" />
                  const top = yPct(Math.max(v, 0), s)
                  const bottom = 100 - yPct(Math.min(v, 0), s)
                  return (
                    <div key={i} className="relative h-full min-w-0 flex-1">
                      <div
                        data-slot="composed-chart-bar"
                        className={cn(
                          "absolute inset-x-0 min-h-[3px] rounded-t-[10px] border-0 transition-colors duration-[180ms] ease-(--sb-ease) motion-reduce:transition-none",
                          s.muted && c === focusCol && "bg-(--chart-1)!"
                        )}
                        style={{ top: `${top}%`, bottom: `${bottom}%`, background: shades[i] }}
                      />
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 size-full overflow-visible" aria-hidden>
            {lineSeries.map(({ s, i }) => (
              <path
                key={i}
                d={traceLine(s)}
                fill="none"
                stroke={shades[i]}
                strokeWidth={2.2}
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeDasharray={s.dashed ? "4 3" : undefined}
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>
          {cursor !== null && (
            <>
              {lineSeries.map(({ s, i }) =>
                Number.isFinite(s.data[cursor]) ? (
                  <i
                    key={i}
                    aria-hidden
                    className="pointer-events-none absolute block size-[10px] -translate-1/2 rounded-full border-2 border-card"
                    style={{ left: `${cursorX}%`, top: `${yPct(s.data[cursor], s)}%`, background: shades[i] }}
                  />
                ) : null
              )}
              <ChartTooltip
                aria-hidden
                className="pointer-events-none absolute top-[6px] z-10"
                style={
                  cursorX < 60
                    ? { left: `${((cursor + 1) / colCount) * 100}%`, transform: "translateX(8px)" }
                    : { left: `${(cursor / colCount) * 100}%`, transform: "translateX(calc(-100% - 8px))" }
                }
                title={labels?.[cursor]}
                rows={series.map((s, i) => ({
                  label: s.label,
                  value: fmtOf(s)(s.data[cursor] ?? NaN),
                  color: s.type === "bar" && s.muted ? "var(--chart-1)" : shades[i],
                  shape: s.type === "bar" ? "square" : s.dashed ? "dashed" : "line",
                }))}
                total={
                  total && barSeries.length
                    ? formatValue(barSeries.reduce((sum, { s }) => sum + (Number.isFinite(s.data[cursor]) ? s.data[cursor] : 0), 0))
                    : undefined
                }
              />
            </>
          )}
        </div>
        {yAxis && rightAxis && renderAxis(rightAxis.tickValues, rightFmt, rightList[0], "right")}
        {labels && labels.length > 0 && (
          <div
            aria-hidden
            className={cn(
              "sb-spec-label relative mt-[8px] h-[16px] font-sb-display text-[10px] font-semibold uppercase tracking-[0.05em] whitespace-nowrap text-(--sb-mist)",
              yAxis && "col-start-2"
            )}
          >
            {labels.map((label, i) =>
              i % xStride === 0 ? (
                <span
                  key={i}
                  className={cn("absolute top-0 -translate-x-1/2 transition-colors", i === focusCol && "text-(--sb-brand-text)")}
                  style={{ left: `${xMid(i)}%` }}
                >
                  {label}
                </span>
              ) : null
            )}
          </div>
        )}
      </div>
      <span className="sr-only" aria-live="polite">
        {cursor !== null ? colReadout(cursor) : ""}
      </span>
    </div>
  )
}

export { ComposedChart }
export type { ComposedChartSeries }
