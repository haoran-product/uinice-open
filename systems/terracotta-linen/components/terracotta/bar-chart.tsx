import * as React from "react"

import { cn } from "@/lib/utils"
import { ChartLegend, chartColor } from "@/components/terracotta/donut-chart"

/**
 * Bar Chart · Terracotta Linen
 * Warm-parchment bars edged in 0.5px hairlines with a 4px editorial top radius over 0.5px dashed charcoal gridlines;
 * the highlighted bar fills solid `--chart-1` terracotta above 12px monospace axis labels.
 *   <BarChart data={[{ label: "Mon", value: 40 }, …]} height={120} />
 */
type BarChartDatum = { label?: string; value: number | number[] }

type BarChartSeries = { label: string; color?: string }

const fmtNum = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 })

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
  formatValue = (v: number) => fmtNum.format(v),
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
  /** 0.5px dashed horizontal hairlines (0 to hide). */
  gridLines?: number
  max?: number
  /** Gap between bars in px. */
  barGap?: number
  /** 12px mono X labels under the baseline. Defaults to true when any datum has a label. */
  showLabels?: boolean
  /** Colour key above stacked bars. Defaults to true when `series` is given. */
  legend?: boolean
  formatValue?: (value: number) => string
}) {
  const rows = data.map((d) => (typeof d === "number" ? { value: d } : d) as BarChartDatum)
  const sums = rows.map((d) => (Array.isArray(d.value) ? d.value.reduce((a, b) => a + Math.max(0, b), 0) : Math.max(0, d.value)))
  const ceiling = max ?? Math.max(0, ...sums)
  const ratio = (v: number) => (ceiling > 0 ? (Math.max(0, v) / ceiling) * 100 : 0)
  const isStacked = rows.some((d) => Array.isArray(d.value))
  const hiIdx = highlight === "last" ? rows.length - 1 : typeof highlight === "number" ? highlight : -1
  const hasLabels = showLabels ?? rows.some((d) => d.label)
  const hasLegend = legend ?? Boolean(series?.length)

  const summarize = (d: BarChartDatum, i: number) => {
    const tag = d.label ?? `${i + 1}`
    if (!Array.isArray(d.value)) return `${tag}: ${formatValue(d.value)}`
    return `${tag}: ${d.value.map((v, k) => `${series?.[k]?.label ?? `series ${k + 1}`} ${formatValue(v)}`).join(", ")}`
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
        className="relative flex items-end border-b-(length:--tl-hair-w) border-(--tl-hair-mid)"
        style={{ height, gap: barGap }}
      >
        {Array.from({ length: gridLines }, (_, k) => (
          <i
            key={k}
            aria-hidden
            className="pointer-events-none absolute inset-x-0 block border-t-(length:--tl-hair-w) border-dashed border-(--tl-hair)"
            style={{ top: `${(k / gridLines) * 100}%` }}
          />
        ))}
        {rows.map((d, i) =>
          Array.isArray(d.value) ? (
            <div
              key={i}
              title={summarize(d, i)}
              data-slot="bar"
              className="relative flex min-w-0 flex-1 flex-col-reverse overflow-hidden rounded-t-[4px] border-(length:--tl-hair-w) border-(--tl-hair) border-b-0 transition-opacity duration-(--tl-quick) hover:opacity-85 motion-reduce:transition-none"
              style={{ height: `${ratio(sums[i])}%` }}
            >
              {d.value.map((v, k) => (
                <div
                  key={k}
                  className="w-full shrink-0 border-t-(length:--tl-hair-w) border-card/50 first:border-t-0"
                  style={{ height: `${sums[i] ? (Math.max(0, v) / sums[i]) * 100 : 0}%`, background: series?.[k]?.color ?? chartColor(k) }}
                />
              ))}
            </div>
          ) : (
            <div
              key={i}
              title={summarize(d, i)}
              data-slot="bar"
              data-highlight={!isStacked && (highlight === "all" || i === hiIdx) ? "" : undefined}
              className="relative min-h-[2px] min-w-0 flex-1 rounded-t-[4px] border-(length:--tl-hair-w) border-(--tl-hair) border-b-0 bg-(--tl-parchment) transition-[opacity,background-color] duration-(--tl-quick) hover:opacity-85 data-highlight:border-transparent data-highlight:bg-(--chart-1) motion-reduce:transition-none"
              style={{ height: `${ratio(d.value)}%` }}
            />
          )
        )}
      </div>
      {hasLabels && (
        <div
          aria-hidden
          className="-mt-[4px] flex font-tl-mono text-(length:--tl-text-xs) leading-(--tl-leading) text-(--tl-ink-3) tabular-nums"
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
  )
}

export { BarChart }
export type { BarChartDatum, BarChartSeries }
