import * as React from "react"

import { cn } from "@/lib/utils"
import { ChartLegend, chartColor } from "@/components/helios/donut-chart"

/**
 * Bar Chart · Helios HUD
 * Telemetry column meter inside a 1.5px bracketed frame (.hh-brackets + .hh-rail-top) with a mono header strip,
 * 1px dashed gridlines, sharp 0px-radius columns with LED top caps, tabular Azeret Mono axis ticks, and a readout footer.
 * Single series highlights the current column in chart-1; stacked bars layer chart-1…5 bottom up.
 * Usage: <BarChart data={[{ label: "Mon", value: 40 }, …]} height={120} />
 */

type BarChartDatum = { label?: string; value: number | number[] }

type BarChartSeries = { label: string; color?: string }

const numberFormat = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 })

function BarChart({
  className,
  data,
  series,
  height = 96,
  highlight = "last",
  gridLines = 3,
  max,
  barGap = 6,
  showLabels,
  legend,
  formatValue = (v: number) => numberFormat.format(v),
  "aria-label": ariaLabel,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  data: Array<number | BarChartDatum>
  series?: BarChartSeries[]
  height?: number
  highlight?: "last" | "all" | "none" | number
  gridLines?: number
  max?: number
  barGap?: number
  showLabels?: boolean
  legend?: boolean
  formatValue?: (value: number) => string
}) {
  const rows = data.map((d) => (typeof d === "number" ? { value: d } : d) as BarChartDatum)
  const totals = rows.map((d) => (Array.isArray(d.value) ? d.value.reduce((a, b) => a + Math.max(0, b), 0) : Math.max(0, d.value)))
  const top = max ?? Math.max(0, ...totals)
  const sum = totals.reduce((a, b) => a + b, 0)
  const avg = totals.length ? sum / totals.length : 0
  const pct = (v: number) => (top > 0 ? (Math.max(0, v) / top) * 100 : 0)
  const stacked = rows.some((d) => Array.isArray(d.value))
  const hiIndex = highlight === "last" ? rows.length - 1 : typeof highlight === "number" ? highlight : -1
  const labelsOn = showLabels ?? rows.some((d) => d.label)
  const legendOn = legend ?? Boolean(series?.length)
  const latestVal = totals.length ? totals[totals.length - 1] : 0

  const describe = (d: BarChartDatum, i: number) => {
    const name = d.label ?? `${i + 1}`
    if (!Array.isArray(d.value)) return `${name}: ${formatValue(d.value)}`
    return `${name}: ${d.value.map((v, k) => `${series?.[k]?.label ?? `series ${k + 1}`} ${formatValue(v)}`).join(", ")}`
  }

  return (
    <div
      data-slot="bar-chart"
      className={cn(
        "hh-brackets hh-rail-top grid w-full min-w-0 rounded-none border-(length:--hh-frame) border-(--hh-sheet-line) bg-card pt-(--hh-rail)",
        className
      )}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-(--hh-gap-led) border-b-(length:--hh-hair) border-border bg-surface-2 px-(--hh-pad-chip) py-(--hh-gap-led) font-hh-mono text-hh-micro tracking-[0.08em] uppercase">
        <span className="inline-flex items-center gap-(--hh-gap-led) text-foreground">
          <i aria-hidden className="hh-dot text-primary" />
          <span>CH-BAR // {rows.length} BINS</span>
        </span>
        <span className="hh-bracket-label font-bold text-(--hh-brand-text) tabular-nums">
          NOW {formatValue(latestVal)}
        </span>
      </div>

      <div className="grid gap-(--hh-gap-led) p-(--hh-pad-chip)">
        {legendOn && series && (
          <ChartLegend
            orientation="horizontal"
            items={series.map((s, k) => ({ label: s.label, color: s.color ?? chartColor(k) }))}
          />
        )}
        <div
          role="img"
          aria-label={ariaLabel ?? `Bar chart. ${rows.map(describe).join("; ")}`}
          className="relative flex items-end border-b-(length:--hh-frame) border-input pb-px"
          style={{ height, gap: barGap }}
        >
          {Array.from({ length: gridLines }, (_, k) => (
            <i
              key={k}
              aria-hidden
              className="pointer-events-none absolute inset-x-0 block border-t-(length:--hh-hair) border-dashed border-border"
              style={{ top: `${(k / gridLines) * 100}%` }}
            />
          ))}
          {rows.map((d, i) =>
            Array.isArray(d.value) ? (
              <div
                key={i}
                title={describe(d, i)}
                data-slot="bar"
                className="relative flex min-w-0 flex-1 flex-col-reverse overflow-hidden rounded-none border-(length:--hh-hair) border-border/60 motion-safe:transition-opacity hover:opacity-85"
                style={{ height: `${pct(totals[i])}%` }}
              >
                {d.value.map((v, k) => (
                  <div
                    key={k}
                    className="w-full shrink-0"
                    style={{
                      height: `${totals[i] ? (Math.max(0, v) / totals[i]) * 100 : 0}%`,
                      background: series?.[k]?.color ?? chartColor(k),
                    }}
                  />
                ))}
              </div>
            ) : (
              <div
                key={i}
                title={describe(d, i)}
                data-slot="bar"
                data-highlight={!stacked && (highlight === "all" || i === hiIndex) ? "" : undefined}
                className="relative min-h-[2px] min-w-0 flex-1 rounded-none border-t-(length:--hh-rail) border-t-input bg-surface-3 motion-safe:transition-colors hover:border-t-primary hover:bg-soft data-highlight:border-t-foreground data-highlight:bg-(--chart-1)"
                style={{ height: `${pct(d.value)}%` }}
              />
            )
          )}
        </div>
        {labelsOn && (
          <div
            aria-hidden
            className="flex font-hh-mono text-hh-micro tracking-[0.06em] uppercase text-muted-foreground tabular-nums"
            style={{ gap: barGap }}
          >
            {rows.map((d, i) => (
              <span key={i} className="min-w-0 flex-1 truncate text-center">
                {d.label}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-3 border-t-(length:--hh-hair) border-border bg-surface-2 font-hh-mono text-hh-micro uppercase">
        <div className="hh-cell border-l-0 py-(--hh-gap-led)">
          <span>PEAK</span>
          <b className="text-hh-label text-foreground tabular-nums">{formatValue(top)}</b>
        </div>
        <div className="hh-cell py-(--hh-gap-led)">
          <span>MEAN</span>
          <b className="text-hh-label text-cyan tabular-nums">{formatValue(avg)}</b>
        </div>
        <div className="hh-cell py-(--hh-gap-led)">
          <span>TOTAL</span>
          <b className="text-hh-label text-(--hh-brand-text) tabular-nums">{formatValue(sum)}</b>
        </div>
      </div>
    </div>
  )
}

export { BarChart }
export type { BarChartDatum, BarChartSeries }
