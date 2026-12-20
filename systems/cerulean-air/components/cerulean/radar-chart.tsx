"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { ChartLegend, chartColor } from "@/components/cerulean/donut-chart"
import { chartDomain } from "@/components/cerulean/line-chart"
import { ChartTooltip } from "@/components/cerulean/chart-tooltip"

/**
 * Radar Chart · Cerulean Air
 * Airy circular spider plot nestled in a 24px --ca-sunken sky-mist halo (or white-on-cerulean with surface="atmos"):
 * soft radial core wash, 1.75px strokes, glowing active vertex halos, 10px Micro uppercase labels, and .ca-float ChartTooltip.
 */

type RadarChartSeries = {
  label: string
  data: number[]
  color?: string
  dashed?: boolean
  fill?: boolean
}

const numberFormat = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 })

function RadarChart({
  className,
  axes,
  series,
  surface = "default",
  size = 264,
  rings = 4,
  grid = "circle",
  max,
  legend,
  dots = false,
  tooltip = true,
  formatValue = (v: number) => numberFormat.format(v),
  "aria-label": ariaLabel,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  axes: string[]
  series: RadarChartSeries[]
  surface?: "default" | "atmos"
  size?: number
  rings?: number
  grid?: "polygon" | "circle"
  max?: number
  legend?: boolean
  dots?: boolean
  tooltip?: boolean
  formatValue?: (value: number) => string
}) {
  const atmos = surface === "atmos"
  const [active, setActive] = React.useState<number | null>(null)
  const svgRef = React.useRef<SVGSVGElement>(null)
  const haloId = React.useId().replace(/:/g, "")

  const n = axes.length
  const S = 240
  const c = S / 2
  const R = S / 2 - 36
  const top = max ?? chartDomain(series.flatMap((s) => s.data), rings, 0).hi
  const angle = (k: number) => -Math.PI / 2 + (k * 2 * Math.PI) / n
  const at = (k: number, ratio: number) => [c + R * ratio * Math.cos(angle(k)), c + R * ratio * Math.sin(angle(k))] as const
  const colorOf = (s: RadarChartSeries, i: number) => s.color ?? (atmos ? "#ffffff" : chartColor(i))
  const showLegend = legend ?? series.length > 1
  const ratioOf = (v: number) => (top > 0 ? Math.min(1, Math.max(0, v / top)) : 0)
  const points = (s: RadarChartSeries) => axes.map((_, k) => at(k, ratioOf(s.data[k] ?? 0)).join(",")).join(" ")

  function pick(clientX: number, clientY: number) {
    const rect = svgRef.current?.getBoundingClientRect()
    if (!rect || n === 0) return
    const dx = clientX - (rect.left + rect.width / 2)
    const dy = clientY - (rect.top + rect.height / 2)
    if (Math.hypot(dx, dy) < rect.width * 0.06) return
    const a = Math.atan2(dy, dx) + Math.PI / 2
    setActive(((Math.round((a / (2 * Math.PI)) * n) % n) + n) % n)
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (!tooltip || n === 0) return
    const next =
      e.key === "ArrowRight" || e.key === "ArrowDown" ? ((active ?? -1) + 1) % n
      : e.key === "ArrowLeft" || e.key === "ArrowUp" ? ((active ?? 0) - 1 + n) % n
      : e.key === "Escape" ? null
      : undefined
    if (next === undefined) return
    e.preventDefault()
    setActive(next)
  }

  const summary =
    ariaLabel ?? `Radar chart, ${series.map((s) => `${s.label}: ${axes.map((a, k) => `${a} ${formatValue(s.data[k] ?? NaN)}`).join(", ")}`).join("; ")}`
  const tip = active !== null ? at(active, 1) : null
  const tipRight = tip ? tip[0] >= c - 1 : true

  return (
    <div
      data-slot="radar-chart"
      data-surface={surface}
      className={cn("grid w-full min-w-0 justify-items-center gap-[12px]", className)}
      {...props}
    >
      {showLegend && (
        <div
          className={cn(
            "rounded-full px-[14px] py-[6px]",
            atmos ? "bg-white/12 text-white" : "bg-(--ca-sunken)/70"
          )}
        >
          <ChartLegend
            orientation="horizontal"
            className="justify-center"
            items={series.map((s, i) => ({ label: s.label, color: colorOf(s, i), shape: s.dashed ? "dashed" : "square" }))}
          />
        </div>
      )}
      <div
        role="img"
        aria-label={summary}
        tabIndex={tooltip ? 0 : undefined}
        onPointerMove={tooltip ? (e) => pick(e.clientX, e.clientY) : undefined}
        onPointerLeave={tooltip ? () => setActive(null) : undefined}
        onKeyDown={onKeyDown}
        onBlur={() => setActive(null)}
        className={cn(
          "relative aspect-square w-full rounded-[24px] p-[16px] outline-none focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring",
          atmos ? "bg-white/10" : "bg-(--ca-sunken)/55"
        )}
        style={{ maxWidth: size }}
      >
        <svg ref={svgRef} viewBox={`0 0 ${S} ${S}`} className="size-full overflow-visible" aria-hidden>
          <defs>
            <radialGradient id={haloId} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={atmos ? "#ffffff" : "var(--ca-cerulean)"} stopOpacity={atmos ? 0.18 : 0.09} />
              <stop offset="100%" stopColor={atmos ? "#ffffff" : "var(--ca-cerulean)"} stopOpacity={0} />
            </radialGradient>
          </defs>
          <circle cx={c} cy={c} r={R} fill={`url(#${haloId})`} />
          {Array.from({ length: rings }, (_, r) => {
            const ratio = (r + 1) / rings
            const ringStroke = atmos ? "rgb(255 255 255 / 0.24)" : "var(--border)"
            return grid === "circle" ? (
              <circle key={r} cx={c} cy={c} r={R * ratio} fill="none" stroke={ringStroke} />
            ) : (
              <polygon key={r} points={axes.map((_, k) => at(k, ratio).join(",")).join(" ")} fill="none" stroke={ringStroke} />
            )
          })}
          {axes.map((_, k) => {
            const [x2, y2] = at(k, 1)
            return (
              <line
                key={k}
                x1={c}
                y1={c}
                x2={x2}
                y2={y2}
                stroke={k === active ? (atmos ? "#ffffff" : "var(--ca-cerulean)") : atmos ? "rgb(255 255 255 / 0.22)" : "var(--border)"}
                strokeWidth={k === active ? 1.35 : 1}
              />
            )
          })}
          {series.map((s, i) => (
            <polygon
              key={i}
              points={points(s)}
              fill={s.fill === false ? "none" : colorOf(s, i)}
              fillOpacity={s.fill === false ? undefined : atmos ? 0.22 : 0.16}
              stroke={colorOf(s, i)}
              strokeWidth={1.75}
              strokeLinejoin="round"
              strokeDasharray={s.dashed ? "4 4" : undefined}
            />
          ))}
          {series.map((s, i) =>
            axes.map((_, k) =>
              dots || k === active ? (
                <g key={`${i}-${k}`}>
                  {k === active && (
                    <circle
                      cx={at(k, ratioOf(s.data[k] ?? 0))[0]}
                      cy={at(k, ratioOf(s.data[k] ?? 0))[1]}
                      r={9}
                      fill={colorOf(s, i)}
                      fillOpacity={0.2}
                    />
                  )}
                  <circle
                    cx={at(k, ratioOf(s.data[k] ?? 0))[0]}
                    cy={at(k, ratioOf(s.data[k] ?? 0))[1]}
                    r={k === active ? 4.4 : 2.6}
                    fill={colorOf(s, i)}
                    stroke="var(--card)"
                    strokeWidth={2}
                  />
                </g>
              ) : null
            )
          )}
          {axes.map((label, k) => {
            const [lx, ly] = at(k, 1)
            const cos = Math.cos(angle(k))
            const sin = Math.sin(angle(k))
            return (
              <text
                key={k}
                x={lx + cos * 12}
                y={ly + sin * 12}
                textAnchor={cos > 0.3 ? "start" : cos < -0.3 ? "end" : "middle"}
                dominantBaseline={sin > 0.3 ? "hanging" : sin < -0.3 ? "auto" : "middle"}
                className={cn(
                  "text-[10px] font-medium tracking-[0.06em] uppercase transition-colors",
                  k === active
                    ? atmos
                      ? "fill-white"
                      : "fill-(--ca-cerulean)"
                    : atmos
                      ? "fill-white/70"
                      : "fill-(--ca-muted-2)"
                )}
              >
                {label}
              </text>
            )
          })}
        </svg>
        {tip && active !== null && (
          <ChartTooltip
            aria-hidden
            className="pointer-events-none absolute z-10"
            style={{
              left: `${(tip[0] / S) * 100}%`,
              top: `${(tip[1] / S) * 100}%`,
              transform: `translate(${tipRight ? "12px" : "calc(-100% - 12px)"}, -50%)`,
            }}
            title={axes[active]}
            rows={series.map((s, i) => ({
              label: s.label,
              value: formatValue(s.data[active] ?? NaN),
              color: colorOf(s, i),
              shape: s.dashed ? "dashed" : "square",
            }))}
          />
        )}
      </div>
      <span className="sr-only" aria-live="polite">
        {active !== null ? `${axes[active]}: ${series.map((s) => `${s.label} ${formatValue(s.data[active] ?? NaN)}`).join(", ")}` : ""}
      </span>
    </div>
  )
}

export { RadarChart }
export type { RadarChartSeries }
