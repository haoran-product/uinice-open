"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { ChartLegend, chartColor } from "@/components/terracotta/donut-chart"
import { chartDomain } from "@/components/terracotta/line-chart"
import { ChartTooltip } from "@/components/terracotta/chart-tooltip"

/**
 * Composed Chart · Terracotta Linen
 * Dual-axis editorial chart pairing 4px-top warm-parchment 0.5px-hairline bars (active bar in solid `--chart-1` terracotta)
 * with 1.75px line overlays, 0.5px dashed charcoal gridlines, 12px monospace axes, and a hairline ChartTooltip.
 *   <ComposedChart labels={months} yAxis series={[{ type: "bar", label: "Revenue", data: rev, muted: true },
 *     { type: "line", label: "Orders", data: orders, axis: "right" }]} />
 */
type ComposedChartSeries = {
  type: "bar" | "line"
  label: string
  data: number[]
  /** Any CSS colour; defaults to var(--chart-1…5). */
  color?: string
  /** Line only: dashed stroke for previous period / target. */
  dashed?: boolean
  /** Bar only: warm-parchment hairline bars, the active (or last) one in solid chart-1 terracotta. */
  muted?: boolean
  axis?: "left" | "right"
  /** Formats this series in the tooltip (and the right axis, for the first right series). */
  format?: (value: number) => string
}

const compactFmt = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 })
const fmtCompact = (v: number) => compactFmt.format(v)

function ComposedChart({
  className,
  series,
  labels,
  height = 164,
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
  /** X labels, one per column. */
  labels?: string[]
  /** Height of the plot area in px. */
  height?: number
  legend?: boolean
  /** 12px mono tick values on the left (and right when a series uses axis="right"). */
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
  const xCenter = (i: number) => (colCount ? ((i + 0.5) / colCount) * 100 : 50)
  const fmtOf = (s: ComposedChartSeries) => s.format ?? formatValue
  const rightFmt = rightList[0] ? fmtOf(rightList[0]) : formatValue

  let paletteIdx = series.some((s) => s.type === "bar" && s.muted) ? 1 : 0
  const inks = series.map((s) => (s.type === "bar" && s.muted ? "var(--tl-parchment)" : (s.color ?? chartColor(paletteIdx++))))
  const barSeries = series.map((s, i) => ({ s, i })).filter(({ s }) => s.type === "bar")
  const lineSeries = series.map((s, i) => ({ s, i })).filter(({ s }) => s.type === "line")
  const focusCol = cursor ?? colCount - 1

  const traceLine = (s: ComposedChartSeries) =>
    s.data.map((v, i) => (Number.isFinite(v) ? `${i === 0 ? "M" : "L"}${xCenter(i).toFixed(2)} ${yPct(v, s).toFixed(2)}` : "")).join(" ")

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
      e.key === "ArrowRight"
        ? Math.min(end, (cursor ?? -1) + 1)
        : e.key === "ArrowLeft"
          ? Math.max(0, (cursor ?? colCount) - 1)
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? end
              : e.key === "Escape"
                ? null
                : undefined
    if (next === undefined) return
    e.preventDefault()
    setCursor(next)
  }

  const renderAxis = (values: number[], fmt: (v: number) => string, s: ComposedChartSeries | null, side: "left" | "right") => (
    <div aria-hidden className="tl-chart-axis">
      <div className="invisible h-0 overflow-hidden">
        {values.map((t) => (
          <div key={t}>{fmt(t)}</div>
        ))}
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

  const cursorX = cursor !== null ? xCenter(cursor) : 0
  const gridCols = cn(
    "grid min-w-0 gap-x-[10px]",
    yAxis && rightAxis ? "grid-cols-[auto_minmax(0,1fr)_auto]" : yAxis ? "grid-cols-[auto_minmax(0,1fr)]" : "grid-cols-1"
  )

  return (
    <div
      data-slot="composed-chart"
      className={cn("tl-chart-frame tl-folio-well border-(length:--tl-hair-w) border-(--tl-hair) bg-card p-[14px] pt-[12px]", className)}
      {...props}
    >
      {legend && (
        <ChartLegend
          orientation="horizontal"
          items={series.map((s, i) => ({
            label: s.label,
            color: s.type === "bar" && s.muted ? "var(--chart-1)" : inks[i],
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
          className="tl-focus tl-chart-plot rounded-(--tl-r-ctrl) border-b-(length:--tl-hair-w) border-(--tl-hair-mid) bg-(--tl-linen)/45 px-[4px] outline-none"
          style={{ height }}
        >
          {grid &&
            leftAxis.tickValues.map((t) => (
              <i
                key={t}
                aria-hidden
                className="tl-chart-gridline"
                style={{ top: `${(1 - (t - leftAxis.lo) / (leftAxis.hi - leftAxis.lo)) * 100}%` }}
              />
            ))}
          {cursor !== null && (
            <i
              aria-hidden
              className="pointer-events-none absolute inset-y-0 block rounded-(--tl-r-xs) bg-(--tl-wash)/60"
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
              <div className="flex h-full w-[62%] gap-[3px]">
                {barSeries.map(({ s, i }) => {
                  const v = s.data[c]
                  if (!Number.isFinite(v)) return <div key={i} className="flex-1" />
                  const top = yPct(Math.max(v, 0), s)
                  const bottom = 100 - yPct(Math.min(v, 0), s)
                  const isHi = s.muted && c === focusCol
                  return (
                    <div key={i} className="relative h-full min-w-0 flex-1">
                      <div
                        data-slot="composed-chart-bar"
                        className={cn(
                          "tl-chart-bar rounded-t-[4px] border-(length:--tl-hair-w) border-(--tl-hair-mid) border-b-0 bg-(--tl-parchment) transition-[background-color,border-color] duration-(--tl-quick) ease-(--tl-ease)",
                          isHi && "border-primary/40 bg-(--chart-1)!"
                        )}
                        style={{ top: `${top}%`, bottom: `${bottom}%`, background: inks[i] }}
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
                stroke={inks[i]}
                strokeWidth={1.75}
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
                    className="pointer-events-none absolute block size-[7px] -translate-1/2 rounded-full ring-2 ring-card"
                    style={{ left: `${cursorX}%`, top: `${yPct(s.data[cursor], s)}%`, background: inks[i] }}
                  />
                ) : null
              )}
              <ChartTooltip
                aria-hidden
                className="pointer-events-none absolute top-[4px] z-10"
                style={
                  cursorX < 60
                    ? { left: `${((cursor + 1) / colCount) * 100}%`, transform: "translateX(8px)" }
                    : { left: `${(cursor / colCount) * 100}%`, transform: "translateX(calc(-100% - 8px))" }
                }
                title={labels?.[cursor]}
                rows={series.map((s, i) => ({
                  label: s.label,
                  value: fmtOf(s)(s.data[cursor] ?? NaN),
                  color: s.type === "bar" && s.muted ? "var(--chart-1)" : inks[i],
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
            className={cn("tl-chart-xlab tl-editorial-caption mt-[8px] h-[16px] text-(--tl-ink-3)", yAxis && "col-start-2")}
          >
            {labels.map((label, i) =>
              i % xStride === 0 ? (
                <span key={i} className="absolute top-0 -translate-x-1/2" style={{ left: `${xCenter(i)}%` }}>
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
