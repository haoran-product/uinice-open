import * as React from "react"

import { cn } from "@/lib/utils"
import { ChartLegend, chartColor } from "@/components/cerulean/donut-chart"

/**
 * Radial Chart · Cerulean Air
 * Measured from Cerulean Air's 130px Workspace Health ring and 300px Real-time Throughput semicircular gauge:
 * slender rounded arcs on --ca-well tracks (or crisp white arcs over .ca-atmos when surface="atmos")
 * inside a 24px sky-mist cradle with 0%/100% micro scale bounds, Outfit Light center figures, and .ca-sunken-row legends.
 */

type RadialChartDatum = { label: string; value: number; max?: number; color?: string }

const fmtPercent = new Intl.NumberFormat("en-US", { style: "percent", maximumFractionDigits: 0 })

function RadialChart({
  className,
  data,
  variant = "rings",
  surface = "default",
  size = 138,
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
  surface?: "default" | "atmos"
  size?: number
  thickness?: number
  gap?: number
  value?: React.ReactNode
  caption?: React.ReactNode
  legend?: boolean
  formatValue?: (d: RadialChartDatum) => string
}) {
  const atmos = surface === "atmos"
  const ratio = (d: RadialChartDatum) => Math.min(1, Math.max(0, d.max ? d.value / d.max : d.value / 100))
  const items = (variant === "gauge" ? data.slice(0, 1) : data.slice(0, 5)).map((d, i) => ({
    ...d,
    ratio: ratio(d),
    color: d.color ?? (atmos ? "#ffffff" : variant === "gauge" ? "var(--chart-1)" : chartColor(i)),
  }))
  const trackStroke = atmos ? "rgb(255 255 255 / 0.24)" : "var(--ca-well)"
  const t = thickness ?? (variant === "gauge" ? 10 : 8)
  const fmt = formatValue ?? ((d: RadialChartDatum) => fmtPercent.format(ratio(d)))
  const centre = value === undefined ? (items[0] ? fmt(items[0]) : null) : value
  const summary = ariaLabel ?? items.map((d) => `${d.label} ${fmt(d)}`).join(", ")
  const arcTransition = "transition-[stroke-dasharray] duration-500 ease-ca motion-reduce:transition-none"

  const legendBlock = legend && (
    <ChartLegend
      className={variant === "gauge" ? "w-full max-w-[228px]" : "min-w-[144px] flex-1"}
      items={items.map((d) => ({ label: d.label, value: fmt(d), color: d.color }))}
    />
  )

  if (variant === "gauge") {
    const r = (size - t) / 2
    const h = size / 2 + t / 2
    const d = items[0]
    const arcD = `M ${t / 2} ${size / 2} A ${r} ${r} 0 0 1 ${size - t / 2} ${size / 2}`
    return (
      <div
        data-slot="radial-chart"
        data-variant="gauge"
        data-surface={surface}
        className={cn(
          "inline-grid justify-items-center gap-[10px] rounded-[24px] px-[20px] pt-[18px] pb-[14px]",
          atmos ? "bg-white/12 text-white" : "bg-(--ca-sunken)/55",
          className
        )}
        {...props}
      >
        <div role="img" aria-label={summary || "Gauge, no data"} className="relative" style={{ width: size, height: h }}>
          <svg viewBox={`0 0 ${size} ${h}`} width={size} height={h} aria-hidden className="absolute inset-0">
            <path d={arcD} fill="none" stroke={trackStroke} strokeWidth={t} strokeLinecap="round" />
            {d && d.ratio > 0 && (
              <path
                d={arcD}
                fill="none"
                stroke={d.color}
                strokeWidth={t}
                strokeLinecap="round"
                pathLength={100}
                strokeDasharray={`${d.ratio * 100} 100`}
                className={arcTransition}
              />
            )}
          </svg>
          {(centre !== null || caption) && (
            <div aria-hidden className="absolute inset-x-0 bottom-0 grid gap-[2px] text-center">
              {centre !== null && (
                <b className={cn("ca-num-md block", atmos ? "text-white" : "text-foreground")}>{centre}</b>
              )}
              {caption && <span className={cn("ca-micro uppercase", atmos && "text-white/75")}>{caption}</span>}
            </div>
          )}
        </div>
        <div
          aria-hidden
          className={cn("ca-micro flex w-full justify-between px-[4px] tabular-nums", atmos && "text-white/65")}
          style={{ maxWidth: size }}
        >
          <span>0%</span>
          <span>100%</span>
        </div>
        {legendBlock}
      </div>
    )
  }

  return (
    <div
      data-slot="radial-chart"
      data-variant="rings"
      data-surface={surface}
      className={cn("flex flex-wrap items-center gap-[20px]", className)}
      {...props}
    >
      <div
        role="img"
        aria-label={summary || "Radial chart, no data"}
        className={cn(
          "relative grid shrink-0 place-items-center rounded-full",
          atmos ? "bg-white/12 ring-[6px] ring-white/10" : "bg-(--ca-sunken)/65 ring-[6px] ring-(--ca-sunken)/65"
        )}
        style={{ width: size, height: size }}
      >
        <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} aria-hidden className="absolute inset-0 -rotate-90">
          {items.map((d, i) => {
            const r = size / 2 - t / 2 - i * (t + gap)
            if (r <= t / 2) return null
            return (
              <g key={d.label}>
                <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={trackStroke} strokeWidth={t} />
                {d.ratio > 0 && (
                  <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={r}
                    fill="none"
                    stroke={d.color}
                    strokeWidth={t}
                    strokeLinecap="round"
                    pathLength={100}
                    strokeDasharray={`${d.ratio * 100} 100`}
                    className={arcTransition}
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
            className={cn(
              "relative grid place-items-center gap-[2px] rounded-full px-[10px] py-[6px] text-center",
              !atmos && "bg-card/90 shadow-ca-soft"
            )}
          >
            {centre !== null && <b className={cn("ca-num-sm block", atmos ? "text-white" : "text-foreground")}>{centre}</b>}
            {caption && <span className={cn("ca-micro uppercase", atmos && "text-white/75")}>{caption}</span>}
          </div>
        )}
      </div>
      {legendBlock}
    </div>
  )
}

export { RadialChart }
export type { RadialChartDatum }
