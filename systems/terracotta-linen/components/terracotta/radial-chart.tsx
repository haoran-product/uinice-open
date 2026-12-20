import * as React from "react"

import { cn } from "@/lib/utils"
import { ChartLegend, chartColor } from "@/components/terracotta/donut-chart"

/**
 * Radial Chart · Terracotta Linen
 * Concentric progress rings (`rings`) or a half-circle arc (`gauge`) set on warm-stone tracks with a 0.5px gauge
 * baseline, tabular monospace center numerals, `.tl-meta` captions, and optional editorial legend.
 *   <RadialChart data={[{ label: "Move", value: 420, max: 600 }, { label: "Exercise", value: 24, max: 30 }]} value="78%" caption="of goal" legend />
 */
type RadialChartDatum = { label: string; value: number; max?: number; color?: string }

const pctFmt = new Intl.NumberFormat("en-US", { style: "percent", maximumFractionDigits: 0 })

function RadialChart({
  className,
  data,
  variant = "rings",
  size = 148,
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
  /** Arc width in px. Defaults to 8 (rings) / 12 (gauge). */
  thickness?: number
  /** Space between concentric rings in px. */
  gap?: number
  /** Centre readout; defaults to the first item's percentage. Pass null for empty. */
  value?: React.ReactNode
  caption?: React.ReactNode
  /** Editorial legend to the right (rings) or below (gauge). */
  legend?: boolean
  formatValue?: (d: RadialChartDatum) => string
}) {
  const ratioOf = (d: RadialChartDatum) => Math.min(1, Math.max(0, d.max ? d.value / d.max : d.value / 100))
  const list = (variant === "gauge" ? data.slice(0, 1) : data.slice(0, 5)).map((d, i) => ({
    ...d,
    ratio: ratioOf(d),
    ink: d.color ?? (variant === "gauge" ? "var(--chart-1)" : chartColor(i)),
  }))
  const strokeW = thickness ?? (variant === "gauge" ? 12 : 8)
  const fmt = formatValue ?? ((d: RadialChartDatum) => pctFmt.format(ratioOf(d)))
  const centre = value === undefined ? (list[0] ? fmt(list[0]) : null) : value
  const summary = ariaLabel ?? list.map((d) => `${d.label} ${fmt(d)}`).join(", ")
  const sweepClass = "transition-[stroke-dasharray] duration-500 ease-(--tl-ease) motion-reduce:transition-none"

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
        className={cn("tl-folio-well inline-grid justify-items-center gap-(--tl-gap-md) rounded-(--tl-r-card) border-(length:--tl-hair-w) border-(--tl-hair) bg-card p-[14px]", className)}
        {...props}
      >
        <div
          role="img"
          aria-label={summary || "Gauge, no data"}
          className="relative border-b-(length:--tl-hair-w) border-(--tl-hair)"
          style={{ width: size, height: h }}
        >
          <svg viewBox={`0 0 ${size} ${h}`} width={size} height={h} aria-hidden className="absolute inset-0">
            <path d={arcPath} fill="none" stroke="var(--tl-stone)" strokeWidth={strokeW} strokeLinecap="round" />
            {lead && lead.ratio > 0 && (
              <path
                d={arcPath}
                fill="none"
                stroke={lead.ink}
                strokeWidth={strokeW}
                strokeLinecap="round"
                pathLength={100}
                strokeDasharray={`${lead.ratio * 100} 100`}
                className={sweepClass}
              />
            )}
          </svg>
          {(centre !== null || caption) && (
            <div aria-hidden className="tl-donut-readout absolute inset-x-0 bottom-[6px] gap-[2px]">
              {centre !== null && (
                <b className="tl-display block font-tl-mono text-[24px] text-foreground tabular-nums">
                  {centre}
                </b>
              )}
              {caption && <span className="tl-meta">{caption}</span>}
            </div>
          )}
        </div>
        {legendBlock}
      </div>
    )
  }

  return (
    <div data-slot="radial-chart" data-variant="rings" className={cn("tl-folio-well flex flex-wrap items-center gap-[20px] rounded-(--tl-r-card) border-(length:--tl-hair-w) border-(--tl-hair) bg-card p-[14px]", className)} {...props}>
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
                <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--tl-stone)" strokeWidth={strokeW} />
                {d.ratio > 0 && (
                  <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={r}
                    fill="none"
                    stroke={d.ink}
                    strokeWidth={strokeW}
                    strokeLinecap="round"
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
          <div aria-hidden className="tl-donut-readout gap-[2px]">
            {centre !== null && (
              <b className="tl-display block font-tl-mono text-[18px] text-foreground tabular-nums">
                {centre}
              </b>
            )}
            {caption && <span className="tl-meta">{caption}</span>}
          </div>
        )}
      </div>
      {legendBlock}
    </div>
  )
}

export { RadialChart }
export type { RadialChartDatum }
