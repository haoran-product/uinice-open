import * as React from "react"

import { cn } from "@/lib/utils"
import { ChartLegend, chartColor } from "@/components/carbon/donut-chart"

/**
 * Radial Chart · Carbon Edge
 * Square-cut IBM Carbon concentric progress rings and half-gauge: flat butt-ended arcs over --ce-rule tracks in --chart-1…5 order, IBM Plex Light center figure (.ce-display .ce-num), and square-key mono ChartLegend.
 *   <RadialChart data={[{ label: "Move", value: 420, max: 600 }]} value="78%" caption="of goal" legend />
 */

type RadialChartDatum = { label: string; value: number; max?: number; color?: string }

const percentFormat = new Intl.NumberFormat("en-US", { style: "percent", maximumFractionDigits: 0 })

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
  size?: number
  thickness?: number
  gap?: number
  value?: React.ReactNode
  caption?: React.ReactNode
  legend?: boolean
  formatValue?: (d: RadialChartDatum) => string
}) {
  const ratio = (d: RadialChartDatum) => Math.min(1, Math.max(0, d.max ? d.value / d.max : d.value / 100))
  const items = (variant === "gauge" ? data.slice(0, 1) : data.slice(0, 5)).map((d, i) => ({
    ...d,
    ratio: ratio(d),
    color: d.color ?? (variant === "gauge" ? "var(--chart-1)" : chartColor(i)),
  }))
  const t = thickness ?? (variant === "gauge" ? 14 : 10)
  const fmt = formatValue ?? ((d: RadialChartDatum) => percentFormat.format(ratio(d)))
  const centre = value === undefined ? (items[0] ? fmt(items[0]) : null) : value
  const summary = ariaLabel ?? items.map((d) => `${d.label} ${fmt(d)}`).join(", ")
  const arc = "transition-[stroke-dasharray] duration-300 ease-ce motion-reduce:transition-none"

  const legendEl = legend && (
    <ChartLegend
      className={variant === "gauge" ? "w-full max-w-48" : "min-w-36 flex-1"}
      items={items.map((d) => ({ label: d.label, value: fmt(d), color: d.color }))}
    />
  )

  if (variant === "gauge") {
    const r = (size - t) / 2
    const h = size / 2 + t / 2
    const d = items[0]
    return (
      <div data-slot="radial-chart" data-variant="gauge" className={cn("inline-grid justify-items-center gap-3", className)} {...props}>
        <div role="img" aria-label={summary || "Gauge, no data"} className="relative" style={{ width: size, height: h }}>
          <svg viewBox={`0 0 ${size} ${h}`} width={size} height={h} aria-hidden className="absolute inset-0">
            <path
              d={`M ${t / 2} ${size / 2} A ${r} ${r} 0 0 1 ${size - t / 2} ${size / 2}`}
              fill="none"
              stroke="var(--ce-rule)"
              strokeWidth={t}
              strokeLinecap="butt"
            />
            {d && d.ratio > 0 && (
              <path
                d={`M ${t / 2} ${size / 2} A ${r} ${r} 0 0 1 ${size - t / 2} ${size / 2}`}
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
            <div aria-hidden className="ce-meta absolute inset-x-0 bottom-0 grid text-center font-ce-mono text-[11px] leading-[16px] tracking-[0.32px] text-(--ce-ink-helper)">
              {centre !== null && <b className="ce-display ce-num block font-ce-sans text-[28px] leading-[32px] font-light text-foreground">{centre}</b>}
              {caption}
            </div>
          )}
        </div>
        {legendEl}
      </div>
    )
  }

  return (
    <div data-slot="radial-chart" data-variant="rings" className={cn("flex flex-wrap items-center gap-6 rounded-none", className)} {...props}>
      <div
        role="img"
        aria-label={summary || "Radial chart, no data"}
        className="relative grid shrink-0 place-items-center"
        style={{ width: size, height: size }}
      >
        <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} aria-hidden className="absolute inset-0 -rotate-90">
          {items.map((d, i) => {
            const r = size / 2 - t / 2 - i * (t + gap)
            if (r <= t / 2) return null
            return (
              <g key={d.label}>
                <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--ce-rule)" strokeWidth={t} />
                {d.ratio > 0 && (
                  <circle
                    cx={size / 2}
                    cy={size / 2}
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
          <div aria-hidden className="ce-meta relative grid text-center font-ce-mono text-[11px] leading-[16px] tracking-[0.32px] text-(--ce-ink-helper)">
            {centre !== null && <b className="ce-display ce-num block font-ce-sans text-[20px] leading-[24px] font-light text-foreground">{centre}</b>}
            {caption}
          </div>
        )}
      </div>
      {legendEl}
    </div>
  )
}

export { RadialChart }
export type { RadialChartDatum }
