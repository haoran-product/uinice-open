import * as React from "react"

import { cn } from "@/lib/utils"
import { ChartLegend, chartColor } from "@/components/cyanotype/donut-chart"

/**
 * Radial Chart · Cyanotype Plan
 * Blueprint concentric telemetry rings or half-arc drafting gauge over recessed --hb-well-deep tracks,
 * framed with 0.5px dashed outer calibration arcs, bold Space Grotesk tabular center figures (.hb-num),
 * and  IBM Plex Mono coordinate captions (.hb-coord).
 *   <RadialChart data={[{ label: "Move", value: 420, max: 600 }, { label: "Exercise", value: 24, max: 30 }]} value="78%" caption="of goal" legend />
 *   <RadialChart variant="gauge" data={[{ label: "Uptime", value: 99.2, max: 100 }]} value="99.2%" caption="uptime" />
 */

type RadialChartDatum = { label: string; value: number; max?: number; color?: string }

const percentFormat = new Intl.NumberFormat("en-US", { style: "percent", maximumFractionDigits: 0 })

function RadialChart({
  className,
  data,
  variant = "rings",
  size = 152,
  thickness,
  gap = 5,
  value,
  caption,
  legend = false,
  formatValue,
  "aria-label": ariaLabel,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  data: RadialChartDatum[]
  variant?: "rings" | "gauge"
  /** Outer width in px. */
  size?: number
  /** Ring width in px. Defaults to 8 (rings) / 12 (gauge). */
  thickness?: number
  /** Space between rings in px. */
  gap?: number
  /** Big centre text. Defaults to the first item's percentage. Pass null to leave it empty. */
  value?: React.ReactNode
  caption?: React.ReactNode
  /** Legend to the right (rings) or below (gauge), with `formatValue` values. */
  legend?: boolean
  formatValue?: (d: RadialChartDatum) => string
}) {
  const ratio = (d: RadialChartDatum) => Math.min(1, Math.max(0, d.max ? d.value / d.max : d.value / 100))
  const items = (variant === "gauge" ? data.slice(0, 1) : data.slice(0, 5)).map((d, i) => ({
    ...d,
    ratio: ratio(d),
    color: d.color ?? (variant === "gauge" ? "var(--chart-1)" : chartColor(i)),
  }))
  const t = thickness ?? (variant === "gauge" ? 12 : 8)
  const fmt = formatValue ?? ((d: RadialChartDatum) => percentFormat.format(ratio(d)))
  const centre = value === undefined ? (items[0] ? fmt(items[0]) : null) : value
  const summary = ariaLabel ?? items.map((d) => `${d.label} ${fmt(d)}`).join(", ")
  const arc = "transition-[stroke-dasharray] duration-500 ease-(--hb-ease) motion-reduce:transition-none"
  const mid = size / 2

  const legendEl = legend && (
    <ChartLegend
      className={variant === "gauge" ? "w-full max-w-[204px]" : "min-w-[140px] flex-1"}
      items={items.map((d) => ({ label: d.label, value: fmt(d), color: d.color }))}
    />
  )

  if (variant === "gauge") {
    const r = (size - t - 8) / 2
    const h = mid + t / 2 + 4
    const d = items[0]
    const arcD = `M ${mid - r} ${mid} A ${r} ${r} 0 0 1 ${mid + r} ${mid}`
    const outerD = `M ${mid - (r + t / 2 + 3)} ${mid} A ${r + t / 2 + 3} ${r + t / 2 + 3} 0 0 1 ${mid + (r + t / 2 + 3)} ${mid}`
    return (
      <div data-slot="radial-chart" data-variant="gauge" className={cn("inline-grid justify-items-center gap-[12px]", className)} {...props}>
        <div role="img" aria-label={summary || "Blueprint gauge, no data"} className="relative" style={{ width: size, height: h }}>
          <svg viewBox={`0 0 ${size} ${h}`} width={size} height={h} aria-hidden className="absolute inset-0">
            <path d={outerD} fill="none" stroke="var(--hb-hair)" strokeWidth={0.75} strokeDasharray="3 3" />
            <path d={arcD} fill="none" stroke="var(--hb-well-deep)" strokeWidth={t} strokeLinecap="butt" />
            {d && d.ratio > 0 && (
              <path
                d={arcD}
                fill="none"
                stroke={d.color}
                strokeWidth={t}
                strokeLinecap="butt"
                pathLength={100}
                strokeDasharray={`${d.ratio * 100} 100`}
                className={arc}
              />
            )}
          </svg>
          {(centre !== null || caption) && (
            <div aria-hidden className="absolute inset-x-0 bottom-0 grid text-center">
              {centre !== null && (
                <b className="hb-num block text-[25px] leading-[1.08] font-bold text-foreground">{centre}</b>
              )}
              {caption && <span className="hb-coord mt-[2px] text-(--hb-ink-dim)">{caption}</span>}
            </div>
          )}
        </div>
        {legendEl}
      </div>
    )
  }

  return (
    <div data-slot="radial-chart" data-variant="rings" className={cn("flex flex-wrap items-center gap-(--hb-gap-block)", className)} {...props}>
      <div
        role="img"
        aria-label={summary || "Blueprint radial chart, no data"}
        className="relative grid shrink-0 place-items-center"
        style={{ width: size, height: size }}
      >
        <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} aria-hidden className="absolute inset-0 -rotate-90">
          <circle cx={mid} cy={mid} r={mid - 1} fill="none" stroke="var(--hb-hair)" strokeWidth={0.75} strokeDasharray="3 3" />
          {items.map((d, i) => {
            const r = mid - 5 - t / 2 - i * (t + gap)
            if (r <= t / 2) return null
            return (
              <g key={d.label}>
                <circle cx={mid} cy={mid} r={r} fill="none" stroke="var(--hb-well-deep)" strokeWidth={t} />
                {d.ratio > 0 && (
                  <circle
                    cx={mid}
                    cy={mid}
                    r={r}
                    fill="none"
                    stroke={d.color}
                    strokeWidth={t}
                    strokeLinecap="butt"
                    pathLength={100}
                    strokeDasharray={`${d.ratio * 100} 100`}
                    className={arc}
                  >
                    <title>{`${d.label}: ${fmt(d)}`}</title>
                  </circle>
                )}
              </g>
            )
          })}
        </svg>
        {(centre !== null || caption) && (
          <div aria-hidden className="relative grid text-center">
            {centre !== null && (
              <b className="hb-num block text-[20px] leading-[1.1] font-bold text-foreground">{centre}</b>
            )}
            {caption && <span className="hb-coord mt-[2px] text-(--hb-ink-dim)">{caption}</span>}
          </div>
        )}
      </div>
      {legendEl}
    </div>
  )
}

export { RadialChart }
export type { RadialChartDatum }
