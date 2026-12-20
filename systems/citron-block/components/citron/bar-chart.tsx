import * as React from "react"

import { cn } from "@/lib/utils"
import { ChartLegend, chartColor } from "@/components/citron/donut-chart"

/**
 * Bar Chart · Citron Block
 * Neo-brutal column chart: every bar carries a 2px solid black outline, 3px top radius, and 2px hard shadow.
 * Neutral bars fill with paper-deep; the highlighted column (`highlight="last"`) lights up in solid citron (--chart-1)
 * over crisp baseline rules and uppercase DM Mono x-axis labels.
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
    <div data-slot="bar-chart" className={cn("grid w-full min-w-0 gap-[10px]", className)} {...props}>
      {legendOn && series && (
        <ChartLegend
          orientation="horizontal"
          items={series.map((s, k) => ({ label: s.label, color: s.color ?? chartColor(k) }))}
        />
      )}
      <div
        role="img"
        aria-label={ariaLabel ?? `Bar chart. ${rows.map(describe).join("; ")}`}
        className="relative flex items-end border-b-2 border-border"
        style={{ height, gap: barGap }}
      >
        {Array.from({ length: gridLines }, (_, k) => (
          <i
            key={k}
            aria-hidden
            className="pointer-events-none absolute inset-x-0 block border-t border-dashed border-border/35"
            style={{ top: `${(k / gridLines) * 100}%` }}
          />
        ))}
        {rows.map((d, i) =>
          Array.isArray(d.value) ? (
            <div
              key={i}
              title={describe(d, i)}
              data-slot="bar"
              className="relative flex min-w-0 flex-1 flex-col-reverse overflow-hidden rounded-t-[3px] border-2 border-b-0 border-border shadow-cb-tight motion-safe:transition-transform hover:-translate-y-[2px]"
              style={{ height: `${pct(totals[i])}%` }}
            >
              {d.value.map((v, k) => (
                <div
                  key={k}
                  className="w-full shrink-0 border-t border-border last:border-t-0"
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
              className="relative min-h-[2px] min-w-0 flex-1 rounded-t-[3px] border-2 border-b-0 border-border bg-paper-deep shadow-cb-tight motion-safe:transition-transform hover:-translate-y-[2px] data-highlight:bg-(--chart-1)"
              style={{ height: `${pct(d.value)}%` }}
            />
          )
        )}
      </div>
      {labelsOn && (
        <div aria-hidden className="cb-mono-tag flex text-[10px] text-ink-dim" style={{ gap: barGap }}>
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
