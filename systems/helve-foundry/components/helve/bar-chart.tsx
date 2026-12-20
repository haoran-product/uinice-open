import * as React from "react"

import { cn } from "@/lib/utils"
import { ChartLegend, chartColor } from "@/components/helve/donut-chart"

/**
 * Bar Chart · Helve Foundry
 * Square-cut (0px radius) Swiss specimen bars anchored on a 1px hairline baseline beneath --ha-hair horizontal
 * guides. Highlighted bars carry a 2px carbon cap over cadmium chart-1; IBM Plex Mono labels align underneath
 * with 4px baseline tick marks.
 *   <BarChart data={[{ label: "Mon", value: 40 }, …]} height={120} />
 */

type BarChartDatum = { label?: string; value: number | number[] }

type BarChartSeries = { label: string; color?: string }

const numberFormat = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 })

function BarChart({
  className,
  data,
  series,
  height = 116,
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
  /** Layer names (and optional colours) for stacked bars, bottom to top. */
  series?: BarChartSeries[]
  /** Height of the bar area in px. */
  height?: number
  /** Which bar takes chart-1. "last" (default), "all", "none", or an index. Ignored for stacked bars. */
  highlight?: "last" | "all" | "none" | number
  /** Hairline horizontal gridlines (0 to hide). */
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
  const peak = max ?? Math.max(0, ...totals)
  const scalePct = (v: number) => (peak > 0 ? (Math.max(0, v) / peak) * 100 : 0)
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
    <div data-slot="bar-chart" className={cn("ha-tnum font-ha-sans", "grid w-full min-w-0 gap-[10px]", className)} {...props}>
      {legendOn && series && (
        <ChartLegend
          orientation="horizontal"
          items={series.map((s, k) => ({ label: s.label, color: s.color ?? chartColor(k) }))}
        />
      )}
      <div
        role="img"
        aria-label={ariaLabel ?? `Bar chart. ${rows.map(describe).join("; ")}`}
        className="relative flex items-end border-y border-(--ha-hair) pt-[4px]"
        style={{ height, gap: barGap }}
      >
        {Array.from({ length: gridLines }, (_, k) =>
          k === 0 ? null : (
            <i
              key={k}
              aria-hidden
              className="pointer-events-none absolute inset-x-0 block h-px bg-(--ha-hair)"
              style={{ top: `${(k / gridLines) * 100}%` }}
            />
          )
        )}
        {rows.map((d, i) =>
          Array.isArray(d.value) ? (
            <div
              key={i}
              title={describe(d, i)}
              data-slot="bar"
              className="relative flex min-w-0 flex-1 flex-col-reverse overflow-hidden rounded-none transition-opacity duration-(--ha-quick) hover:opacity-85"
              style={{ height: `${scalePct(totals[i])}%` }}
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
              className="relative min-h-px min-w-0 flex-1 rounded-none bg-(--ha-well) transition-opacity duration-(--ha-quick) hover:opacity-85 data-highlight:bg-(--chart-1)"
              style={{ height: `${scalePct(d.value)}%` }}
            />
          )
        )}
      </div>
      {labelsOn && (
        <div aria-hidden className="-mt-[6px] flex" style={{ gap: barGap }}>
          {rows.map((d, i) => (
            <span key={i} className="ha-meta flex min-w-0 flex-1 flex-col items-center gap-[3px] truncate text-(--ha-dim)">
              <i className="block h-[4px] w-px bg-(--ha-ink-line)/40" />
              <span className="max-w-full truncate">{d.label}</span>
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

export { BarChart }
export type { BarChartDatum, BarChartSeries }
