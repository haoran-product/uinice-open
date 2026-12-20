import * as React from "react"

import { cn } from "@/lib/utils"
import { ChartLegend, chartColor } from "@/components/helve/donut-chart"

/**
 * Radial Chart · Helve Foundry
 * Flat butt-capped Swiss calibration rings on --ha-well tracks framed by 1px hairline guide circles, with
 * tight Archivo bold center readouts (.ha-display) and  IBM Plex Mono captions (.ha-meta).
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
  size?: number
  thickness?: number
  gap?: number
  value?: React.ReactNode
  caption?: React.ReactNode
  legend?: boolean
  formatValue?: (d: RadialChartDatum) => string
}) {
  const ratioOf = (d: RadialChartDatum) => Math.min(1, Math.max(0, d.max ? d.value / d.max : d.value / 100))
  const items = (variant === "gauge" ? data.slice(0, 1) : data.slice(0, 5)).map((d, i) => ({
    ...d,
    ratio: ratioOf(d),
    color: d.color ?? (variant === "gauge" ? "var(--chart-1)" : chartColor(i)),
  }))
  const strokeW = thickness ?? (variant === "gauge" ? 14 : 9)
  const fmt = formatValue ?? ((d: RadialChartDatum) => percentFormat.format(ratioOf(d)))
  const centre = value === undefined ? (items[0] ? fmt(items[0]) : null) : value
  const summary = ariaLabel ?? items.map((d) => `${d.label} ${fmt(d)}`).join(", ")
  const arcClass = "transition-[stroke-dasharray] duration-300 ease-ha motion-reduce:transition-none"
  const mid = size / 2

  const legendEl = legend && (
    <ChartLegend
      className={variant === "gauge" ? "w-full max-w-52" : "min-w-36 flex-1"}
      items={items.map((d) => ({ label: d.label, value: fmt(d), color: d.color }))}
    />
  )

  if (variant === "gauge") {
    const r = (size - strokeW) / 2
    const h = mid + strokeW / 2
    const d = items[0]
    return (
      <div data-slot="radial-chart" data-variant="gauge" className={cn("inline-grid justify-items-center gap-[12px]", className)} {...props}>
        <div
          role="img"
          aria-label={summary || "Gauge, no data"}
          className="relative ha-hair-b pb-[6px]"
          style={{ width: size, height: h + 6 }}
        >
          <svg viewBox={`0 0 ${size} ${h}`} width={size} height={h} aria-hidden className="absolute inset-0">
            <path
              d={`M ${strokeW / 2} ${mid} A ${r} ${r} 0 0 1 ${size - strokeW / 2} ${mid}`}
              fill="none"
              stroke="var(--ha-well)"
              strokeWidth={strokeW}
              strokeLinecap="butt"
            />
            {d && d.ratio > 0 && (
              <path
                d={`M ${strokeW / 2} ${mid} A ${r} ${r} 0 0 1 ${size - strokeW / 2} ${mid}`}
                fill="none"
                stroke={d.color}
                strokeWidth={strokeW}
                strokeLinecap="butt"
                pathLength={100}
                strokeDasharray={`${d.ratio * 100} 100`}
                className={arcClass}
              />
            )}
            <path
              d={`M 0.5 ${mid} A ${mid - 0.5} ${mid - 0.5} 0 0 1 ${size - 0.5} ${mid}`}
              fill="none"
              stroke="var(--ha-ink-line)"
              strokeWidth={1}
              strokeOpacity={0.25}
            />
          </svg>
          {(centre !== null || caption) && (
            <div aria-hidden className="absolute inset-x-0 bottom-[6px] grid gap-[2px] text-center">
              {centre !== null && (
                <b className="ha-display ha-num block text-[26px] leading-none text-foreground">
                  {centre}
                </b>
              )}
              {caption && <span className="ha-meta text-(--ha-dim)">{caption}</span>}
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
          <circle cx={mid} cy={mid} r={mid - 0.5} fill="none" stroke="var(--ha-ink-line)" strokeWidth={1} strokeOpacity={0.22} />
          {items.map((d, i) => {
            const r = mid - strokeW / 2 - i * (strokeW + gap)
            if (r <= strokeW / 2) return null
            return (
              <g key={d.label}>
                <circle cx={mid} cy={mid} r={r} fill="none" stroke="var(--ha-well)" strokeWidth={strokeW} />
                {d.ratio > 0 && (
                  <circle
                    cx={mid}
                    cy={mid}
                    r={r}
                    fill="none"
                    stroke={d.color}
                    strokeWidth={strokeW}
                    strokeLinecap="butt"
                    pathLength={100}
                    strokeDasharray={`${d.ratio * 100} 100`}
                    className={arcClass}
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
            {centre !== null && (
              <b className="ha-display ha-num block text-[20px] leading-none text-foreground">
                {centre}
              </b>
            )}
            {caption && <span className="ha-meta text-(--ha-dim)">{caption}</span>}
          </div>
        )}
      </div>
      {legendEl}
    </div>
  )
}

export { RadialChart }
export type { RadialChartDatum }
