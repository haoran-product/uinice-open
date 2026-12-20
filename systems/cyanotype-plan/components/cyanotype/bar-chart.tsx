import * as React from "react"

import { cn } from "@/lib/utils"
import { ChartLegend, chartColor } from "@/components/cyanotype/donut-chart"

/**
 * Bar Chart · Cyanotype Plan
 * Blueprint column diagram over a 28px drafting grid (.hb-grid) and solid baseline rule: 4px top-radius columns,
 * 0.5px dashed horizontal guide rails, primary chart-1 highlight on the active column, and  10px
 * IBM Plex Mono x-axis coordinates (.hb-coord).
 * Usage: <BarChart data={[{ label: "Mon", value: 40 }, …]} height={120} />
 */

type BarChartDatum = { label?: string; value: number | number[] }

type BarChartSeries = { label: string; color?: string }

const fmtDefault = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 })

function BarChart({
  className,
  data,
  series,
  height = 116,
  highlight = "last",
  gridLines = 3,
  max,
  barGap = 8,
  showLabels,
  legend,
  formatValue = (v: number) => fmtDefault.format(v),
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
  /** Dashed horizontal blueprint gridlines (0 to hide). */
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
  const ceiling = max ?? Math.max(0, ...totals)
  const heightPct = (v: number) => (ceiling > 0 ? (Math.max(0, v) / ceiling) * 100 : 0)
  const isStacked = rows.some((d) => Array.isArray(d.value))
  const activeIdx = highlight === "last" ? rows.length - 1 : typeof highlight === "number" ? highlight : -1
  const hasLabels = showLabels ?? rows.some((d) => d.label)
  const hasLegend = legend ?? Boolean(series?.length)

  const summarize = (d: BarChartDatum, i: number) => {
    const tag = d.label ?? `${i + 1}`
    if (!Array.isArray(d.value)) return `${tag}: ${formatValue(d.value)}`
    return `${tag}: ${d.value.map((v, k) => `${series?.[k]?.label ?? `series ${k + 1}`} ${formatValue(v)}`).join(", ")}`
  }

  return (
    <div data-slot="bar-chart" className={cn("hb-zone hb-grid grid w-full min-w-0 gap-(--hb-gap-item) p-(--hb-pad-zone)", className)} {...props}>
      {hasLegend && series && (
        <div className="hb-rule flex flex-wrap items-center justify-between gap-(--hb-gap-item) pb-(--hb-gap-item)">
          <span className="hb-coord text-(--hb-ink-dim)">COLUMN PLOT</span>
          <ChartLegend
            orientation="horizontal"
            items={series.map((s, k) => ({ label: s.label, color: s.color ?? chartColor(k) }))}
          />
        </div>
      )}
      <div
        role="img"
        aria-label={ariaLabel ?? `Blueprint bar plot. ${rows.map(summarize).join("; ")}`}
        className="relative flex items-end border-b border-(--hb-rule) pt-[6px]"
        style={{ height, gap: barGap }}
      >
        {Array.from({ length: gridLines }, (_, k) => (
          <i
            key={k}
            aria-hidden
            className="pointer-events-none absolute inset-x-0 block border-t-[0.5px] border-dashed border-(--hb-hair)"
            style={{ top: `${(k / gridLines) * 100}%` }}
          />
        ))}
        {rows.map((d, i) =>
          Array.isArray(d.value) ? (
            <div
              key={i}
              title={summarize(d, i)}
              data-slot="bar"
              className="relative flex min-w-0 flex-1 flex-col-reverse overflow-hidden rounded-t-(--hb-r-ctl) border border-b-0 border-(--hb-rule)/65 transition-opacity duration-(--hb-quick) ease-(--hb-ease) hover:opacity-85 motion-reduce:transition-none"
              style={{ height: `${heightPct(totals[i])}%` }}
            >
              {d.value.map((v, k) => (
                <div
                  key={k}
                  className="w-full shrink-0 border-t-[0.5px] border-card/40 first:border-t-0"
                  style={{ height: `${totals[i] ? (Math.max(0, v) / totals[i]) * 100 : 0}%`, background: series?.[k]?.color ?? chartColor(k) }}
                />
              ))}
            </div>
          ) : (
            <div
              key={i}
              title={summarize(d, i)}
              data-slot="bar"
              data-highlight={!isStacked && (highlight === "all" || i === activeIdx) ? "" : undefined}
              className="relative min-h-[2px] min-w-0 flex-1 rounded-t-(--hb-r-ctl) border border-b-0 border-(--hb-rule) bg-(--hb-well-deep) transition-[opacity,background-color,border-color] duration-(--hb-quick) ease-(--hb-ease) hover:border-primary hover:opacity-90 data-highlight:border-primary data-highlight:bg-(--chart-1) motion-reduce:transition-none"
              style={{ height: `${heightPct(d.value)}%` }}
            />
          )
        )}
      </div>
      {hasLabels && (
        <div aria-hidden className="flex pt-[2px] text-(--hb-ink-dim)" style={{ gap: barGap }}>
          {rows.map((d, i) => (
            <span key={i} className="hb-coord min-w-0 flex-1 truncate text-center">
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
