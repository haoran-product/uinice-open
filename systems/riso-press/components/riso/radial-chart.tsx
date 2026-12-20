import * as React from "react"

import { cn } from "@/lib/utils"
import { ChartLegend, chartColor } from "@/components/riso/donut-chart"

/**
 * Radial Chart · Riso Press
 * Flat-ended spot-ink calibration arcs (`strokeLinecap="butt"`) over paper-stock tracks with 1px ink hairlines.
 * Centre readout uses condensed Antonio numerals and a 9px mono caption; supports `rings` and half-circle `gauge`.
 * <RadialChart data={[{ label: "Carmine", value: 84, max: 100 }, { label: "Blue", value: 62, max: 100 }]} caption="ink" legend />
 */

type RadialChartDatum = { label: string; value: number; max?: number; color?: string }

const pctFmt = new Intl.NumberFormat("en-US", { style: "percent", maximumFractionDigits: 0 })

function RadialChart({
  className,
  data,
  variant = "rings",
  size = 148,
  thickness,
  gap = 4,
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
  /** Arc width in px. Defaults to 10 (rings) / 14 (gauge). */
  thickness?: number
  /** Space between concentric rings in px. */
  gap?: number
  /** Centre readout; defaults to the first item's formatted value. Pass null for empty. */
  value?: React.ReactNode
  caption?: React.ReactNode
  /** Spot-ink legend to the right (rings) or beneath (gauge). */
  legend?: boolean
  formatValue?: (d: RadialChartDatum) => string
}) {
  const ratioOf = (d: RadialChartDatum) => Math.min(1, Math.max(0, d.max ? d.value / d.max : d.value / 100))
  const list = (variant === "gauge" ? data.slice(0, 1) : data.slice(0, 5)).map((d, i) => ({
    ...d,
    ratio: ratioOf(d),
    ink: d.color ?? (variant === "gauge" ? "var(--chart-1)" : chartColor(i)),
  }))
  const strokeW = thickness ?? (variant === "gauge" ? 14 : 10)
  const fmt = formatValue ?? ((d: RadialChartDatum) => pctFmt.format(ratioOf(d)))
  const centre = value === undefined ? (list[0] ? fmt(list[0]) : null) : value
  const summary = ariaLabel ?? list.map((d) => `${d.label} ${fmt(d)}`).join(", ")
  const sweepClass = "transition-[stroke-dasharray] duration-(--dr-medium) ease-dr motion-reduce:transition-none"

  const legendBlock = legend && (
    <ChartLegend
      className={variant === "gauge" ? "w-full max-w-[200px]" : "min-w-[132px] flex-1"}
      items={list.map((d) => ({ label: d.label, value: fmt(d), color: d.ink }))}
    />
  )

  if (variant === "gauge") {
    const r = (size - strokeW) / 2
    const h = size / 2 + strokeW / 2
    const lead = list[0]
    const arcPath = `M ${strokeW / 2} ${size / 2} A ${r} ${r} 0 0 1 ${size - strokeW / 2} ${size / 2}`
    return (
      <div
        data-slot="radial-chart"
        data-variant="gauge"
        className={cn("inline-grid justify-items-center gap-[12px]", className)}
        {...props}
      >
        <div role="img" aria-label={summary || "Gauge, no data"} className="relative border-b-2 border-(--dr-rule)" style={{ width: size, height: h }}>
          <svg viewBox={`0 0 ${size} ${h}`} width={size} height={h} aria-hidden className="absolute inset-0">
            <path d={arcPath} fill="none" stroke="var(--dr-surface-3)" strokeWidth={strokeW} strokeLinecap="butt" />
            {lead && lead.ratio > 0 && (
              <path
                d={arcPath}
                fill="none"
                stroke={lead.ink}
                strokeWidth={strokeW}
                strokeLinecap="butt"
                pathLength={100}
                strokeDasharray={`${lead.ratio * 100} 100`}
                className={sweepClass}
              />
            )}
          </svg>
          {(centre !== null || caption) && (
            <div aria-hidden className="absolute inset-x-0 bottom-[6px] grid gap-[2px] text-center">
              {centre !== null && <b className="dr-display dr-ghost block text-[30px] leading-none text-foreground tabular-nums">{centre}</b>}
              {caption && <span className="dr-label text-muted-foreground">{caption}</span>}
            </div>
          )}
        </div>
        {legendBlock}
      </div>
    )
  }

  return (
    <div
      data-slot="radial-chart"
      data-variant="rings"
      className={cn("flex flex-wrap items-center gap-[18px]", className)}
      {...props}
    >
      <div
        role="img"
        aria-label={summary || "Radial chart, no data"}
        className="relative grid shrink-0 place-items-center"
        style={{ width: size, height: size }}
      >
        <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} aria-hidden className="absolute inset-0 -rotate-90">
          {list.map((d, i) => {
            const r = size / 2 - strokeW / 2 - i * (strokeW + gap)
            if (r <= strokeW / 2) return null
            return (
              <g key={d.label}>
                <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--dr-surface-3)" strokeWidth={strokeW} />
                {d.ratio > 0 && (
                  <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={r}
                    fill="none"
                    stroke={d.ink}
                    strokeWidth={strokeW}
                    strokeLinecap="butt"
                    pathLength={100}
                    strokeDasharray={`${d.ratio * 100} 100`}
                    className={sweepClass}
                  >
                    <title>{`${d.label}: ${fmt(d)}`}</title>
                  </circle>
                )}
              </g>
            )
          })}
        </svg>
        {(centre !== null || caption) && (
          <div aria-hidden className="relative grid gap-[2px] text-center">
            {centre !== null && <b className="dr-display block text-[22px] leading-none text-foreground tabular-nums">{centre}</b>}
            {caption && <span className="dr-label text-muted-foreground">{caption}</span>}
          </div>
        )}
      </div>
      {legendBlock}
    </div>
  )
}

export { RadialChart }
export type { RadialChartDatum }
