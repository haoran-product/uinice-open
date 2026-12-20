import * as React from "react"

import { cn } from "@/lib/utils"
import { ChartLegend, chartColor } from "@/components/cerulean/donut-chart"

/**
 * Bar Chart · Cerulean Air
 * Measured from Cerulean Air's soft pill-capped columns and dense 1.5px micro-bar spectrum
 * (supporting surface="atmos" for white micro-bars inside .ca-atmos cerulean telemetry panels),
 * framed in a 24px --ca-sunken bed with a .ca-nav-rail capsule legend and 10px Micro axis labels.
 */

type BarChartDatum = { label?: string; value: number | number[] }

type BarChartSeries = { label: string; color?: string }

const numberFormat = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 })

function BarChart({
  className,
  data,
  series,
  surface = "default",
  variant,
  height = 140,
  highlight = "last",
  gridLines = 0,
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
  surface?: "default" | "atmos"
  variant?: "columns" | "spectrum"
  height?: number
  highlight?: "last" | "all" | "none" | number
  gridLines?: number
  max?: number
  barGap?: number
  showLabels?: boolean
  legend?: boolean
  formatValue?: (value: number) => string
}) {
  const atmos = surface === "atmos"
  const rows = data.map((d) => (typeof d === "number" ? { value: d } : d) as BarChartDatum)
  const totals = rows.map((d) => (Array.isArray(d.value) ? d.value.reduce((a, b) => a + Math.max(0, b), 0) : Math.max(0, d.value)))
  const top = max ?? Math.max(0, ...totals)
  const pct = (v: number) => (top > 0 ? (Math.max(0, v) / top) * 100 : 0)
  const stacked = rows.some((d) => Array.isArray(d.value))
  const spectrum = variant === "spectrum" || (variant === undefined && rows.length > 20)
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
      data-surface={surface}
      data-variant={spectrum ? "spectrum" : "columns"}
      className={cn("grid w-full min-w-0 gap-[12px]", className)}
      {...props}
    >
      {legendOn && series && (
        <div
          className={cn(
            "flex flex-wrap items-center gap-[10px] rounded-full px-[14px] py-[7px]",
            atmos ? "bg-white/14 text-white" : "ca-nav-rail h-auto"
          )}
        >
          <ChartLegend
            orientation="horizontal"
            items={series.map((s, k) => ({ label: s.label, color: s.color ?? chartColor(k) }))}
          />
        </div>
      )}
      <div className={cn("rounded-[24px] p-[16px]", atmos ? "bg-white/10" : "bg-(--ca-sunken)/55")}>
        <div
          role="img"
          aria-label={ariaLabel ?? `Bar chart. ${rows.map(describe).join("; ")}`}
          className="relative flex items-end"
          style={{ height, gap: spectrum ? Math.min(barGap, 3) : barGap }}
        >
          {Array.from({ length: gridLines }, (_, k) => (
            <i
              key={k}
              aria-hidden
              className={cn("pointer-events-none absolute inset-x-0 block h-px", atmos ? "bg-white/18" : "bg-border/65")}
              style={{ top: `${(k / gridLines) * 100}%` }}
            />
          ))}
          {rows.map((d, i) =>
            Array.isArray(d.value) ? (
              <div
                key={i}
                title={describe(d, i)}
                data-slot="bar"
                className={cn(
                  "relative flex min-w-0 flex-1 flex-col-reverse gap-[2px] overflow-hidden transition-opacity hover:opacity-85",
                  spectrum ? "rounded-[2px]" : "rounded-full"
                )}
                style={{ height: `${pct(totals[i])}%` }}
              >
                {d.value.map((v, k) => (
                  <div
                    key={k}
                    className={cn("w-full shrink-0", spectrum ? "rounded-[1.5px]" : "rounded-[4px]")}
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
                className={cn(
                  "relative min-h-[4px] min-w-0 flex-1 transition-opacity hover:opacity-90",
                  atmos
                    ? "bg-white/45 data-highlight:bg-white"
                    : "bg-(--ca-well) data-highlight:bg-(--chart-1)",
                  spectrum ? "rounded-[1.5px]" : "rounded-full"
                )}
                style={{ height: `${pct(d.value)}%` }}
              />
            )
          )}
        </div>
        {labelsOn && (
          <div
            aria-hidden
            className={cn(
              "ca-micro mt-[12px] flex uppercase tabular-nums",
              atmos && "text-white/75"
            )}
            style={{ gap: spectrum ? Math.min(barGap, 3) : barGap }}
          >
            {rows.map((d, i) => (
              <span key={i} className="min-w-0 flex-1 truncate text-center">
                {d.label}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export { BarChart }
export type { BarChartDatum, BarChartSeries }
