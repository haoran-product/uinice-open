"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { ChartLegend, chartColor } from "@/components/carbon/donut-chart"
import { chartDomain } from "@/components/carbon/line-chart"
import { ChartTooltip } from "@/components/carbon/chart-tooltip"

/**
 * Radar Chart · Carbon Edge
 * Multi-axis IBM Carbon radar plot: 1px --ce-rule polygon rings and radial spokes, 2px mitered series overlays in --chart-1…5, sharp square vertex markers, 12px IBM Plex Mono axis labels, and .ce-float ChartTooltip.
 *   <RadarChart axes={["Speed", "Price", "Support", "Docs", "Uptime"]} series={[{ label: "Us", data: [8, 6, 9, 7, 9] }]} />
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
  size = 260,
  rings = 4,
  grid = "polygon",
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
  size?: number
  rings?: number
  grid?: "polygon" | "circle"
  max?: number
  legend?: boolean
  dots?: boolean
  tooltip?: boolean
  formatValue?: (value: number) => string
}) {
  const [active, setActive] = React.useState<number | null>(null)
  const svgRef = React.useRef<SVGSVGElement>(null)

  const n = axes.length
  const S = 240
  const c = S / 2
  const R = S / 2 - 36
  const top = max ?? chartDomain(series.flatMap((s) => s.data), rings, 0).hi
  const angle = (k: number) => -Math.PI / 2 + (k * 2 * Math.PI) / n
  const at = (k: number, ratio: number) => [c + R * ratio * Math.cos(angle(k)), c + R * ratio * Math.sin(angle(k))] as const
  const colorOf = (s: RadarChartSeries, i: number) => s.color ?? chartColor(i)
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
    <div data-slot="radar-chart" className={cn("ce-num grid w-full min-w-0 justify-items-center gap-3 rounded-none font-ce-sans text-[12px] leading-[16px]", className)} {...props}>
      {showLegend && (
        <ChartLegend
          orientation="horizontal"
          className="justify-center border-b border-(--ce-rule) pb-2"
          items={series.map((s, i) => ({ label: s.label, color: colorOf(s, i), shape: s.dashed ? "dashed" : "square" }))}
        />
      )}
      <div
        role="img"
        aria-label={summary}
        tabIndex={tooltip ? 0 : undefined}
        onPointerMove={tooltip ? (e) => pick(e.clientX, e.clientY) : undefined}
        onPointerLeave={tooltip ? () => setActive(null) : undefined}
        onKeyDown={onKeyDown}
        onBlur={() => setActive(null)}
        className="ce-focus relative aspect-square w-full rounded-none outline-none"
        style={{ maxWidth: size }}
      >
        <svg ref={svgRef} viewBox={`0 0 ${S} ${S}`} className="size-full overflow-visible" aria-hidden>
          {Array.from({ length: rings }, (_, r) => {
            const ratio = (r + 1) / rings
            const outer = r === rings - 1
            return grid === "circle" ? (
              <circle key={r} cx={c} cy={c} r={R * ratio} fill="none" stroke={outer ? "var(--ce-rule-strong)" : "var(--ce-rule)"} strokeDasharray={outer ? undefined : "2 2"} />
            ) : (
              <polygon key={r} points={axes.map((_, k) => at(k, ratio).join(",")).join(" ")} fill="none" stroke={outer ? "var(--ce-rule-strong)" : "var(--ce-rule)"} strokeDasharray={outer ? undefined : "2 2"} />
            )
          })}
          {axes.map((_, k) => {
            const [x2, y2] = at(k, 1)
            return <line key={k} x1={c} y1={c} x2={x2} y2={y2} stroke={k === active ? "var(--ce-brand)" : "var(--ce-rule)"} />
          })}
          {series.map((s, i) => (
            <polygon
              key={i}
              points={points(s)}
              fill={s.fill === false ? "none" : colorOf(s, i)}
              fillOpacity={s.fill === false ? undefined : 0.14}
              stroke={colorOf(s, i)}
              strokeWidth={2}
              strokeLinejoin="miter"
              strokeDasharray={s.dashed ? "4 3" : undefined}
            />
          ))}
          {series.map((s, i) =>
            axes.map((_, k) => {
              if (!dots && k !== active) return null
              const [px, py] = at(k, ratioOf(s.data[k] ?? 0))
              const sz = k === active ? 6 : 4
              return (
                <rect
                  key={`${i}-${k}`}
                  x={px - sz / 2}
                  y={py - sz / 2}
                  width={sz}
                  height={sz}
                  fill={colorOf(s, i)}
                  stroke="var(--ce-layer-01)"
                  strokeWidth={1.5}
                />
              )
            })
          )}
          {axes.map((label, k) => {
            const [lx, ly] = at(k, 1)
            const cos = Math.cos(angle(k))
            const sin = Math.sin(angle(k))
            return (
              <text
                key={k}
                x={lx + cos * 11}
                y={ly + sin * 11}
                textAnchor={cos > 0.3 ? "start" : cos < -0.3 ? "end" : "middle"}
                dominantBaseline={sin > 0.3 ? "hanging" : sin < -0.3 ? "auto" : "middle"}
                className={cn("font-ce-mono text-[11px] tracking-[0.32px]", k === active ? "fill-foreground font-semibold" : "fill-(--ce-ink-helper)")}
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
