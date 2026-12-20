import * as React from "react"

import { cn } from "@/lib/utils"
import { ChartLegend, chartColor } from "@/components/sage/donut-chart"

/**
 * Bar Chart · Sage Botanica
 * Botanical bar columns (`rounded-t-[10px]`) seated inside a soft `--sb-dew` tray (`rounded-[14px] rounded-bl-[24px]`)
 * over dashed `--sb-vein` leaf-vein gridlines: resting columns fill `--sb-scoop`, the highlighted column locks to
 * `--chart-1`, and the active x-axis label shifts into `--sb-brand-text`.
 * Usage: <BarChart data={[{ label: "Mon", value: 40 }, …]} height={120} />
 */

type BarChartDatum = { label?: string; value: number | number[] }

type BarChartSeries = { label: string; color?: string }

const numFmt = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 })

function BarChart({
  className,
  data,
  series,
  height = 112,
  highlight = "last",
  gridLines = 3,
  max,
  barGap = 8,
  showLabels,
  legend,
  formatValue = (v: number) => numFmt.format(v),
  "aria-label": ariaLabel,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  data: Array<number | BarChartDatum>
  /** Layer names (and optional colours) for stacked bars, bottom to top. */
  series?: BarChartSeries[]
  /** Height of the bar area in px. */
  height?: number
  /** Which bar takes chart-1. "last" (default), "all", "none", or an index. Ignored for stacked bars. */
  highlight?: "last" | "all" | "none" | number
  /** Dashed horizontal gridlines (0 to hide). */
  gridLines?: number
  max?: number
  /** Gap between bars in px. */
  barGap?: number
  /** X labels under the bars. Defaults to true when any datum has a label. */
  showLabels?: boolean
  /** Colour key above stacked bars. Defaults to true when `series` is given. */
  legend?: boolean
  formatValue?: (value: number) => string
}) {
  const rows = data.map((d) => (typeof d === "number" ? { value: d } : d) as BarChartDatum)
  const totals = rows.map((d) => (Array.isArray(d.value) ? d.value.reduce((a, b) => a + Math.max(0, b), 0) : Math.max(0, d.value)))
  const top = max ?? Math.max(0, ...totals)
  const pct = (v: number) => (top > 0 ? (Math.max(0, v) / top) * 100 : 0)
  const stacked = rows.some((d) => Array.isArray(d.value))
  const hiIndex = highlight === "last" ? rows.length - 1 : typeof highlight === "number" ? highlight : -1
  const labelsOn = showLabels ?? rows.some((d) => d.label)
  const legendOn = legend ?? Boolean(series?.length)

  const describe = (d: BarChartDatum, i: number) => {
    const name = d.label ?? `${i + 1}`
    if (!Array.isArray(d.value)) return `${name}: ${formatValue(d.value)}`
    return `${name}: ${d.value.map((v, k) => `${series?.[k]?.label ?? `series ${k + 1}`} ${formatValue(v)}`).join(", ")}`
  }

  return (
    <div
      data-slot="bar-chart"
      className={cn(
        "grid w-full min-w-0 gap-[10px] rounded-[14px] rounded-bl-[24px] bg-(--sb-dew)/50 px-[14px] py-[12px]",
        className
      )}
      {...props}
    >
      {legendOn && series && (
        <ChartLegend
          orientation="horizontal"
          items={series.map((s, k) => ({ label: s.label, color: s.color ?? chartColor(k) }))}
        />
      )}
      <div
        role="img"
        aria-label={ariaLabel ?? `Bar chart. ${rows.map(describe).join("; ")}`}
        className="relative flex items-end border-b border-(--sb-vein) pb-[3px]"
        style={{ height, gap: barGap }}
      >
        {Array.from({ length: gridLines }, (_, k) => (
          <i
            key={k}
            aria-hidden
            className="pointer-events-none absolute inset-x-0 block border-t border-dashed border-(--sb-vein)"
            style={{ top: `${(k / gridLines) * 100}%` }}
          />
        ))}
        {rows.map((d, i) =>
          Array.isArray(d.value) ? (
            <div
              key={i}
              title={describe(d, i)}
              data-slot="bar"
              className="relative flex min-w-0 flex-1 flex-col-reverse overflow-hidden rounded-t-[10px] transition-opacity duration-[180ms] ease-(--sb-ease) hover:opacity-85 motion-reduce:transition-none"
              style={{ height: `${pct(totals[i])}%` }}
            >
              {d.value.map((v, k) => (
                <div
                  key={k}
                  className="w-full shrink-0"
                  style={{ height: `${totals[i] ? (Math.max(0, v) / totals[i]) * 100 : 0}%`, background: series?.[k]?.color ?? chartColor(k) }}
                />
              ))}
            </div>
          ) : (
            <div
              key={i}
              title={describe(d, i)}
              data-slot="bar"
              data-highlight={!stacked && (highlight === "all" || i === hiIndex) ? "" : undefined}
              className="relative min-h-[3px] min-w-0 flex-1 rounded-t-[10px] bg-(--sb-scoop) transition-[opacity,background-color] duration-[180ms] ease-(--sb-ease) hover:opacity-85 data-highlight:bg-(--chart-1) motion-reduce:transition-none"
              style={{ height: `${pct(d.value)}%` }}
            />
          )
        )}
      </div>
      {labelsOn && (
        <div
          aria-hidden
          className="sb-spec-label flex font-sb-display text-[10px] font-semibold uppercase tracking-[0.05em] text-(--sb-mist)"
          style={{ gap: barGap }}
        >
          {rows.map((d, i) => (
            <span
              key={i}
              className={cn(
                "min-w-0 flex-1 truncate text-center",
                !stacked && (highlight === "all" || i === hiIndex) && "text-(--sb-brand-text)"
              )}
            >
              {d.label}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

export { BarChart }
export type { BarChartDatum, BarChartSeries }
