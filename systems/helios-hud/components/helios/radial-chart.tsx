import * as React from "react"

import { cn } from "@/lib/utils"
import { ChartLegend, chartColor } from "@/components/helios/donut-chart"

/**
 * Radial Chart · Helios HUD
 * Telemetry arc meter inside a 1.5px bracketed frame (.hh-brackets + .hh-rail-top) with a mono status header bar,
 * calibrated tick marks, butt-capped concentric rings or half-arc gauge, Chakra Petch tabular center readout, and mono legend.
 * Usage: <RadialChart data={[{ label: "Move", value: 420, max: 600 }]} value="78%" caption="of goal" legend />
 */

type RadialChartDatum = { label: string; value: number; max?: number; color?: string }

const percentFormat = new Intl.NumberFormat("en-US", { style: "percent", maximumFractionDigits: 0 })

function RadialChart({
  className,
  data,
  variant = "rings",
  size = 140,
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
  const arc = "transition-[stroke-dasharray] duration-300 ease-hh motion-reduce:transition-none"

  const legendEl = legend && (
    <ChartLegend
      className={variant === "gauge" ? "w-full max-w-[208px]" : "min-w-[140px] flex-1"}
      items={items.map((d) => ({ label: d.label, value: fmt(d), color: d.color }))}
    />
  )

  if (variant === "gauge") {
    const r = (size - t) / 2
    const h = size / 2 + t / 2
    const d = items[0]
    return (
      <div
        data-slot="radial-chart"
        data-variant="gauge"
        className={cn(
          "hh-brackets hh-rail-top inline-grid justify-items-center rounded-none border-(length:--hh-frame) border-(--hh-sheet-line) bg-card pt-(--hh-rail)",
          className
        )}
        {...props}
      >
        <div className="flex w-full items-center justify-between gap-(--hh-gap-led) border-b-(length:--hh-hair) border-border bg-surface-2 px-(--hh-pad-chip) py-(--hh-gap-led) font-hh-mono text-hh-micro tracking-[0.08em] uppercase">
          <span className="inline-flex items-center gap-(--hh-gap-led) text-foreground">
            <i aria-hidden className="hh-dot text-primary" />
            <span>GAUGE // {d?.label ?? "CH-0"}</span>
          </span>
          <span className="text-cyan tabular-nums">{d ? fmt(d) : "0%"}</span>
        </div>

        <div className="grid justify-items-center gap-(--hh-gap-chip) p-(--hh-pad-tile)">
          <div role="img" aria-label={summary || "Gauge, no data"} className="relative" style={{ width: size, height: h }}>
            <svg viewBox={`0 0 ${size} ${h}`} width={size} height={h} aria-hidden className="absolute inset-0">
              <path
                d={`M ${t / 2} ${size / 2} A ${r} ${r} 0 0 1 ${size - t / 2} ${size / 2}`}
                fill="none"
                stroke="var(--hh-surface-3)"
                strokeWidth={t}
                strokeLinecap="butt"
              />
              {[0, 0.25, 0.5, 0.75, 1].map((p) => {
                const ang = Math.PI * (1 - p)
                const x1 = size / 2 + (r - t / 2 - 4) * Math.cos(ang)
                const y1 = size / 2 - (r - t / 2 - 4) * Math.sin(ang)
                const x2 = size / 2 + (r - t / 2) * Math.cos(ang)
                const y2 = size / 2 - (r - t / 2) * Math.sin(ang)
                return <line key={p} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--hh-faint)" strokeWidth={1.25} />
              })}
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
              <div aria-hidden className="absolute inset-x-0 bottom-0 grid gap-0.5 text-center font-hh-mono text-hh-micro tracking-[0.06em] uppercase text-muted-foreground">
                {centre !== null && (
                  <b className="block font-hh-display text-hh-h2 leading-none font-bold text-foreground tabular-nums">
                    {centre}
                  </b>
                )}
                {caption}
              </div>
            )}
          </div>
          {legendEl}
        </div>
      </div>
    )
  }

  return (
    <div
      data-slot="radial-chart"
      data-variant="rings"
      className={cn(
        "hh-brackets hh-rail-top grid rounded-none border-(length:--hh-frame) border-(--hh-sheet-line) bg-card pt-(--hh-rail)",
        className
      )}
      {...props}
    >
      <div className="flex items-center justify-between gap-(--hh-gap-led) border-b-(length:--hh-hair) border-border bg-surface-2 px-(--hh-pad-chip) py-(--hh-gap-led) font-hh-mono text-hh-micro tracking-[0.08em] uppercase">
        <span className="inline-flex items-center gap-(--hh-gap-led) text-foreground">
          <i aria-hidden className="hh-dot text-cyan" />
          <span>RINGS // {items.length} CH</span>
        </span>
        <span className="hh-bracket-label font-bold text-(--hh-brand-text) tabular-nums">
          {items[0] ? fmt(items[0]) : "IDLE"}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-(--hh-gap-btn) p-(--hh-pad-tile)">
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
                  <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--hh-surface-3)" strokeWidth={t} />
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
            <div aria-hidden className="relative grid gap-0.5 text-center font-hh-mono text-hh-micro tracking-[0.06em] uppercase text-muted-foreground">
              {centre !== null && (
                <b className="block font-hh-display text-hh-read leading-none font-bold text-foreground tabular-nums">
                  {centre}
                </b>
              )}
              {caption}
            </div>
          )}
        </div>
        {legendEl}
      </div>
    </div>
  )
}

export { RadialChart }
export type { RadialChartDatum }
