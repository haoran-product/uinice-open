import * as React from "react"

import { cn } from "@/lib/utils"
import { ChartLegend, chartColor } from "@/components/riso/donut-chart"

/**
 * Bar Chart · Riso Press
 * Square-cut Risograph column ledger: secondary bars print in a 6px halftone screen framed in 1px ink;
 * the highlighted bar floods solid drum-1 ink (`highlight="last"`) with a 2px ink outline over a 2px baseline rule and 9px mono x-labels.
 * <BarChart data={[{ label: "MON", value: 40 }, { label: "TUE", value: 68 }]} height={120} />
 */

type BarChartDatum = { label?: string; value: number | number[] }

type BarChartSeries = { label: string; color?: string }

const fmtDefault = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 })

function BarChart({
  className,
  data,
  series,
  height = 104,
  highlight = "last",
  gridLines = 3,
  max,
  barGap = 6,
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
  /** Horizontal 1px ink rules across the plot (0 to hide). */
  gridLines?: number
  max?: number
  /** Gap between bars in px. */
  barGap?: number
  /** 9px mono x-labels under the baseline. Defaults to true when any datum has a label. */
  showLabels?: boolean
  /** Spot-ink legend above stacked bars. Defaults to true when `series` is given. */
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
    return `${tag}: ${d.value.map((v, k) => `${series?.[k]?.label ?? `drum ${k + 1}`} ${formatValue(v)}`).join(", ")}`
  }

  return (
    <div data-slot="bar-chart" className={cn("grid w-full min-w-0 gap-[10px]", className)} {...props}>
      {hasLegend && series && (
        <ChartLegend
          orientation="horizontal"
          items={series.map((s, k) => ({ label: s.label, color: s.color ?? chartColor(k) }))}
        />
      )}
      <div
        role="img"
        aria-label={ariaLabel ?? `Bar chart. ${rows.map(summarize).join("; ")}`}
        className="relative flex items-end border-b-2 border-(--dr-rule)"
        style={{ height, gap: barGap }}
      >
        {Array.from({ length: gridLines }, (_, k) => (
          <i
            key={k}
            aria-hidden
            className="pointer-events-none absolute inset-x-0 block border-t border-foreground/30"
            style={{ top: `${(k / gridLines) * 100}%` }}
          />
        ))}
        {rows.map((d, i) =>
          Array.isArray(d.value) ? (
            <div
              key={i}
              title={summarize(d, i)}
              data-slot="bar"
              className="relative flex min-w-0 flex-1 flex-col-reverse overflow-hidden rounded-none border border-(--dr-rule) border-b-0 motion-safe:transition-opacity hover:opacity-85"
              style={{ height: `${heightPct(totals[i])}%` }}
            >
              {d.value.map((v, k) => (
                <div
                  key={k}
                  className="w-full shrink-0 border-t border-(--dr-rule)/35 first:border-t-0"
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
              className="dr-halftone relative min-h-[2px] min-w-0 flex-1 rounded-none border border-(--dr-rule) border-b-0 bg-surface-2 motion-safe:transition-opacity hover:opacity-85 data-highlight:border-2 data-highlight:border-(--dr-rule) data-highlight:border-b-0 data-highlight:bg-(--chart-1) data-highlight:[background-image:none] data-highlight:shadow-[2px_0_0_0_var(--dr-ink-blue)]"
              style={{ height: `${heightPct(d.value)}%` }}
            />
          )
        )}
      </div>
      {hasLabels && (
        <div aria-hidden className="-mt-[4px] flex text-muted-foreground" style={{ gap: barGap }}>
          {rows.map((d, i) => (
            <span key={i} className="dr-label min-w-0 flex-1 truncate text-center">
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
