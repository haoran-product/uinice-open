"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { ChartLegend, chartColor } from "@/components/helve/donut-chart"
import { chartDomain } from "@/components/helve/line-chart"
import { ChartTooltip } from "@/components/helve/chart-tooltip"

/**
 * Radar Chart · Helve Foundry
 * Technical Swiss polygon web framed by a 1.25px carbon outer boundary, --ha-hair concentric guides, mitered
 * chart-1…5 series polygons, square-cut vertex markers, and IBM Plex Mono axis heads that emphasize
 * active labels with crisp foreground weight.
 *   <RadarChart axes={["Speed", "Price", "Support", "Docs", "Uptime"]} series={[{ label: "Us", data: [8, 6, 9, 7, 9] }, { label: "Them", data: [6, 8, 5, 6, 7], dashed: true }]} />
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
  size = 268,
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
  const S = 248
  const c = S / 2
  const R = S / 2 - 40
  const top = max ?? chartDomain(series.flatMap((s) => s.data), rings, 0).hi
  const angleOf = (k: number) => -Math.PI / 2 + (k * 2 * Math.PI) / n
  const pointAt = (k: number, ratio: number) => [c + R * ratio * Math.cos(angleOf(k)), c + R * ratio * Math.sin(angleOf(k))] as const
  const colorOf = (s: RadarChartSeries, i: number) => s.color ?? chartColor(i)
  const showLegend = legend ?? series.length > 1
  const ratioOf = (v: number) => (top > 0 ? Math.min(1, Math.max(0, v / top)) : 0)
  const polyPoints = (s: RadarChartSeries) => axes.map((_, k) => pointAt(k, ratioOf(s.data[k] ?? 0)).join(",")).join(" ")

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
    ariaLabel ?? `Specimen radar plot, ${series.map((s) => `${s.label}: ${axes.map((a, k) => `${a} ${formatValue(s.data[k] ?? NaN)}`).join(", ")}`).join("; ")}`
  const tip = active !== null ? pointAt(active, 1) : null
  const tipRight = tip ? tip[0] >= c - 1 : true

  return (
    <div
      data-slot="radar-chart"
      className={cn("grid w-full min-w-0 justify-items-center gap-[12px] font-ha-sans", className)}
      {...props}
    >
      <div className="flex w-full items-center justify-between ha-hair-b pb-[8px]">
        <span className="ha-index font-ha-mono text-[11px] text-(--ha-dim)">
          Radar · {n} axes
        </span>
        {showLegend ? (
          <ChartLegend
            orientation="horizontal"
            className="justify-end"
            items={series.map((s, i) => ({ label: s.label, color: colorOf(s, i), shape: s.dashed ? "dashed" : "square" }))}
          />
        ) : null}
      </div>
      <div
        role="img"
        aria-label={summary}
        tabIndex={tooltip ? 0 : undefined}
        onPointerMove={tooltip ? (e) => pick(e.clientX, e.clientY) : undefined}
        onPointerLeave={tooltip ? () => setActive(null) : undefined}
        onKeyDown={onKeyDown}
        onBlur={() => setActive(null)}
        className="ha-focus relative aspect-square w-full rounded-(--ha-ctl-r) bg-(--ha-tray)/35 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        style={{ maxWidth: size }}
      >
        <svg ref={svgRef} viewBox={`0 0 ${S} ${S}`} className="size-full overflow-visible" aria-hidden>
          <line x1={c - 5} y1={c} x2={c + 5} y2={c} stroke="var(--ha-ink-line)" strokeWidth={1} />
          <line x1={c} y1={c - 5} x2={c} y2={c + 5} stroke="var(--ha-ink-line)" strokeWidth={1} />
          {Array.from({ length: rings }, (_, r) => {
            const ratio = (r + 1) / rings
            const outer = r === rings - 1
            const stroke = outer ? "var(--ha-ink-line)" : "var(--ha-hair)"
            const strokeW = outer ? 1.5 : 1
            return grid === "circle" ? (
              <circle key={r} cx={c} cy={c} r={R * ratio} fill="none" stroke={stroke} strokeWidth={strokeW} />
            ) : (
              <polygon key={r} points={axes.map((_, k) => pointAt(k, ratio).join(",")).join(" ")} fill="none" stroke={stroke} strokeWidth={strokeW} />
            )
          })}
          {axes.map((_, k) => {
            const [x2, y2] = pointAt(k, 1)
            return (
              <line
                key={k}
                x1={c}
                y1={c}
                x2={x2}
                y2={y2}
                stroke={k === active ? "var(--primary)" : "var(--ha-hair)"}
                strokeWidth={k === active ? 1.5 : 1}
              />
            )
          })}
          {series.map((s, i) => (
            <polygon
              key={i}
              points={polyPoints(s)}
              fill={s.fill === false ? "none" : colorOf(s, i)}
              fillOpacity={s.fill === false ? undefined : 0.14}
              stroke={colorOf(s, i)}
              strokeWidth={1.75}
              strokeLinejoin="miter"
              strokeDasharray={s.dashed ? "5 3" : undefined}
            />
          ))}
          {series.map((s, i) =>
            axes.map((_, k) => {
              if (!dots && k !== active) return null
              const [vx, vy] = pointAt(k, ratioOf(s.data[k] ?? 0))
              const sz = k === active ? 7 : 5
              return (
                <rect
                  key={`${i}-${k}`}
                  x={vx - sz / 2}
                  y={vy - sz / 2}
                  width={sz}
                  height={sz}
                  fill={colorOf(s, i)}
                  stroke="var(--card)"
                  strokeWidth={1.5}
                />
              )
            })
          )}
          {axes.map((label, k) => {
            const [lx, ly] = pointAt(k, 1)
            const cos = Math.cos(angleOf(k))
            const sin = Math.sin(angleOf(k))
            const isHot = k === active
            return (
              <text
                key={k}
                x={lx + cos * 12}
                y={ly + sin * 12}
                textAnchor={cos > 0.3 ? "start" : cos < -0.3 ? "end" : "middle"}
                dominantBaseline={sin > 0.3 ? "hanging" : sin < -0.3 ? "auto" : "middle"}
                className={cn(
                  "font-ha-mono text-[10px] transition-colors duration-(--ha-quick)",
                  isHot ? "fill-foreground font-bold" : "fill-(--ha-dim)"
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
