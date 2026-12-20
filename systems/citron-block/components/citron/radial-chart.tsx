import * as React from "react"

import { cn } from "@/lib/utils"
import { ChartLegend, chartColor } from "@/components/citron/donut-chart"

/**
 * Radial Chart · Citron Block
 * Square-capped neo-brutal concentric rings or half-circle gauge over paper-deep tracks outlined in pure black,
 * with extra-bold tabular centre figures (.cb-figure) and DM Mono uppercase captions.
 */

type RadialChartDatum = { label: string; value: number; max?: number; color?: string }

const percentFormat = new Intl.NumberFormat("en-US", { style: "percent", maximumFractionDigits: 0 })

function RadialChart({
  className,
  data,
  variant = "rings",
  size = 148,
  thickness,
  gap = 6,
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
  const t = thickness ?? (variant === "gauge" ? 16 : 12)
  const fmt = formatValue ?? ((d: RadialChartDatum) => percentFormat.format(ratio(d)))
  const centre = value === undefined ? (items[0] ? fmt(items[0]) : null) : value
  const summary = ariaLabel ?? items.map((d) => `${d.label} ${fmt(d)}`).join(", ")
  const arc = "transition-[stroke-dasharray] duration-500 ease-cb motion-reduce:transition-none"

  const legendEl = legend && (
    <ChartLegend
      className={variant === "gauge" ? "w-full max-w-[200px]" : "min-w-[140px] flex-1"}
      items={items.map((d) => ({ label: d.label, value: fmt(d), color: d.color }))}
    />
  )

  if (variant === "gauge") {
    const r = (size - t - 4) / 2
    const h = size / 2 + t / 2 + 4
    const d = items[0]
    return (
      <div data-slot="radial-chart" data-variant="gauge" className={cn("inline-grid justify-items-center gap-[12px]", className)} {...props}>
        <div role="img" aria-label={summary || "Gauge, no data"} className="relative" style={{ width: size, height: h }}>
          <svg viewBox={`0 0 ${size} ${h}`} width={size} height={h} aria-hidden className="absolute inset-0">
            <path
              d={`M ${t / 2 + 2} ${size / 2} A ${r} ${r} 0 0 1 ${size - t / 2 - 2} ${size / 2}`}
              fill="none"
              stroke="var(--cb-line)"
              strokeWidth={t + 4}
              strokeLinecap="butt"
            />
            <path
              d={`M ${t / 2 + 2} ${size / 2} A ${r} ${r} 0 0 1 ${size - t / 2 - 2} ${size / 2}`}
              fill="none"
              stroke="var(--cb-paper-deep)"
              strokeWidth={t}
              strokeLinecap="butt"
            />
            {d && d.ratio > 0 && (
              <path
                d={`M ${t / 2 + 2} ${size / 2} A ${r} ${r} 0 0 1 ${size - t / 2 - 2} ${size / 2}`}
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
              {centre !== null && <b className="cb-figure block text-[24px] leading-[28px] font-extrabold text-foreground">{centre}</b>}
              {caption && <span className="cb-mono-tag text-[10px] text-ink-dim">{caption}</span>}
            </div>
          )}
        </div>
        {legendEl}
      </div>
    )
  }

  return (
    <div data-slot="radial-chart" data-variant="rings" className={cn("flex flex-wrap items-center gap-[20px]", className)} {...props}>
      <div
        role="img"
        aria-label={summary || "Radial chart, no data"}
        className="relative grid shrink-0 place-items-center"
        style={{ width: size, height: size }}
      >
        <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} aria-hidden className="absolute inset-0 -rotate-90">
          {items.map((d, i) => {
            const r = size / 2 - t / 2 - 2 - i * (t + gap)
            if (r <= t / 2) return null
            return (
              <g key={d.label}>
                <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--cb-line)" strokeWidth={t + 3} />
                <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--cb-paper-deep)" strokeWidth={t} />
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
          <div aria-hidden className="relative grid text-center">
            {centre !== null && <b className="cb-figure block text-[18px] leading-[22px] font-extrabold text-foreground">{centre}</b>}
            {caption && <span className="cb-mono-tag text-[9px] text-ink-dim">{caption}</span>}
          </div>
        )}
      </div>
      {legendEl}
    </div>
  )
}

export { RadialChart }
export type { RadialChartDatum }
