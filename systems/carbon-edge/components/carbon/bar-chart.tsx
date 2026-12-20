import * as React from "react"

import { cn } from "@/lib/utils"
import { ChartLegend, chartColor } from "@/components/carbon/donut-chart"

/**
 * Bar Chart · Carbon Edge
 * Swiss-industrial IBM Carbon bar chart: strictly 0px razor-sharp rectangular columns, 1px horizontal --ce-rule gridlines above a 1px --ce-rule-strong baseline, Carbon Blue highlight bar, and 12px IBM Plex Mono X-axis ticks.
 * Usage: <BarChart data={[{ label: "Mon", value: 40 }, …]} height={120} />
 */

type BarChartDatum = { label?: string; value: number | number[] }

type BarChartSeries = { label: string; color?: string }

const numberFormat = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 })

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
    <div data-slot="bar-chart" className={cn("grid w-full min-w-0 gap-2", className)} {...props}>
      {legendOn && series && (
        <ChartLegend
          orientation="horizontal"
          items={series.map((s, k) => ({ label: s.label, color: s.color ?? chartColor(k) }))}
        />
      )}
      <div
        role="img"
        aria-label={ariaLabel ?? `Bar chart. ${rows.map(describe).join("; ")}`}
        className="relative flex items-end border-b border-l border-(--ce-rule-strong) pl-2"
        style={{ height, gap: barGap }}
      >
        {Array.from({ length: gridLines }, (_, k) => (
          <i
            key={k}
            aria-hidden
            className="pointer-events-none absolute inset-x-0 block h-px bg-(--ce-rule)"
            style={{ top: `${(k / gridLines) * 100}%` }}
          />
        ))}
        {rows.map((d, i) =>
          Array.isArray(d.value) ? (
            <div
              key={i}
              title={describe(d, i)}
              data-slot="bar"
              className="ce-motion relative flex min-w-0 flex-1 flex-col-reverse overflow-hidden rounded-none border-t border-transparent hover:border-(--ce-rule-inverse)"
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
              className="ce-motion relative min-h-px min-w-0 flex-1 rounded-none border-t-2 border-t-transparent bg-(--ce-layer-active) hover:bg-(--ce-brand-hover) data-highlight:border-t-(--ce-brand-active) data-highlight:bg-(--chart-1)"
              style={{ height: `${pct(d.value)}%` }}
            />
          )
        )}
      </div>
      {labelsOn && (
        <div aria-hidden className="ce-meta flex pl-2 font-ce-mono text-[11px] leading-[16px] tracking-[0.32px] text-(--ce-ink-helper)" style={{ gap: barGap }}>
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
