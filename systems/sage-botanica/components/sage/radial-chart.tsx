import * as React from "react"

import { cn } from "@/lib/utils"
import { ChartLegend, chartColor } from "@/components/sage/donut-chart"

/**
 * Radial Chart · Sage Botanica
 * Concentric botanical progress rings (`rings`) or a half-circle canopy gauge (`gauge`) on `--sb-leaf` tracks,
 * framing Outfit tabular center figures (`26px` gauge / `20px` rings) with 9px uppercase spec captions and a soft
 * `--sb-dew` botanical legend panel when `legend` is enabled.
 *   <RadialChart data={[{ label: "Hydration", value: 420, max: 600 }, { label: "Light", value: 24, max: 30 }]} value="78%" caption="of goal" legend />
 *   <RadialChart variant="gauge" data={[{ label: "Uptime", value: 99.2, max: 100 }]} value="99.2%" caption="uptime" />
 */

type RadialChartDatum = { label: string; value: number; max?: number; color?: string }

const pctFmt = new Intl.NumberFormat("en-US", { style: "percent", maximumFractionDigits: 0 })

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
  /** Ring width in px. Defaults to 10 (rings) / 14 (gauge). */
  thickness?: number
  /** Space between rings in px. */
  gap?: number
  /** Big centre text. Defaults to the first item's percentage. Pass null to leave it empty. */
  value?: React.ReactNode
  caption?: React.ReactNode
  /** Botanical legend panel to the right (rings) or below (gauge). */
  legend?: boolean
  formatValue?: (d: RadialChartDatum) => string
}) {
  const ratioOf = (d: RadialChartDatum) => Math.min(1, Math.max(0, d.max ? d.value / d.max : d.value / 100))
  const ringsList = (variant === "gauge" ? data.slice(0, 1) : data.slice(0, 5)).map((d, i) => ({
    ...d,
    ratio: ratioOf(d),
    color: d.color ?? (variant === "gauge" ? "var(--chart-1)" : chartColor(i)),
  }))
  const strokeW = thickness ?? (variant === "gauge" ? 14 : 10)
  const fmt = formatValue ?? ((d: RadialChartDatum) => pctFmt.format(ratioOf(d)))
  const centre = value === undefined ? (ringsList[0] ? fmt(ringsList[0]) : null) : value
  const summary = ariaLabel ?? ringsList.map((d) => `${d.label} ${fmt(d)}`).join(", ")
  const arcMotion = "transition-[stroke-dasharray] duration-[440ms] ease-(--sb-ease) motion-reduce:transition-none"

  const legendPanel = legend && (
    <div className={cn("rounded-[14px] bg-(--sb-dew)/65 px-[14px] py-[12px]", variant === "gauge" ? "w-full max-w-[216px]" : "min-w-[144px] flex-1")}>
      <ChartLegend items={ringsList.map((d) => ({ label: d.label, value: fmt(d), color: d.color }))} />
    </div>
  )

  if (variant === "gauge") {
    const r = (size - strokeW) / 2
    const h = size / 2 + strokeW / 2
    const topItem = ringsList[0]
    return (
      <div
        data-slot="radial-chart"
        data-variant="gauge"
        className={cn("inline-grid justify-items-center gap-[14px]", className)}
        {...props}
      >
        <div role="img" aria-label={summary || "Gauge, no data"} className="relative" style={{ width: size, height: h }}>
          <svg viewBox={`0 0 ${size} ${h}`} width={size} height={h} aria-hidden className="absolute inset-0">
            <path
              d={`M ${strokeW / 2} ${size / 2} A ${r} ${r} 0 0 1 ${size - strokeW / 2} ${size / 2}`}
              fill="none"
              stroke="var(--sb-leaf)"
              strokeWidth={strokeW}
              strokeLinecap="round"
            />
            {topItem && topItem.ratio > 0 && (
              <path
                d={`M ${strokeW / 2} ${size / 2} A ${r} ${r} 0 0 1 ${size - strokeW / 2} ${size / 2}`}
                fill="none"
                stroke={topItem.color}
                strokeWidth={strokeW}
                strokeLinecap="round"
                pathLength={100}
                strokeDasharray={`${topItem.ratio * 100} 100`}
                className={arcMotion}
              />
            )}
          </svg>
          {(centre !== null || caption) && (
            <div aria-hidden className="absolute inset-x-0 bottom-0 grid gap-[3px] text-center">
              {centre !== null && (
                <b className="sb-banner-title block font-sb-display text-[26px] leading-[30px] font-semibold tracking-[-0.02em] text-foreground tabular-nums">
                  {centre}
                </b>
              )}
              {caption && (
                <span className="sb-spec-label text-[9px] font-semibold uppercase tracking-[0.06em] text-(--sb-brand-text)">
                  {caption}
                </span>
              )}
            </div>
          )}
        </div>
        {legendPanel}
      </div>
    )
  }

  return (
    <div
      data-slot="radial-chart"
      data-variant="rings"
      className={cn("flex flex-wrap items-center gap-[20px]", className)}
      {...props}
    >
      <div
        role="img"
        aria-label={summary || "Radial chart, no data"}
        className="relative grid shrink-0 place-items-center"
        style={{ width: size, height: size }}
      >
        <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} aria-hidden className="absolute inset-0 -rotate-90">
          {ringsList.map((d, i) => {
            const r = size / 2 - strokeW / 2 - i * (strokeW + gap)
            if (r <= strokeW / 2) return null
            return (
              <g key={d.label}>
                <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--sb-leaf)" strokeWidth={strokeW} />
                {d.ratio > 0 && (
                  <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={r}
                    fill="none"
                    stroke={d.color}
                    strokeWidth={strokeW}
                    strokeLinecap="round"
                    pathLength={100}
                    strokeDasharray={`${d.ratio * 100} 100`}
                    className={arcMotion}
                  >
                    <title>{`${d.label}: ${fmt(d)}`}</title>
                  </circle>
                )}
              </g>
            )
          })}
        </svg>
        {(centre !== null || caption) && (
          <div
            aria-hidden
            className="relative grid place-items-center gap-[2px] rounded-full bg-(--sb-dew)/70 px-[10px] py-[6px] text-center"
          >
            {centre !== null && (
              <b className="block font-sb-display text-[20px] leading-[24px] font-semibold tracking-[-0.015em] text-foreground tabular-nums">
                {centre}
              </b>
            )}
            {caption && (
              <span className="sb-spec-label text-[9px] font-semibold uppercase tracking-[0.06em] text-(--sb-brand-text)">
                {caption}
              </span>
            )}
          </div>
        )}
      </div>
      {legendPanel}
    </div>
  )
}

export { RadialChart }
export type { RadialChartDatum }
