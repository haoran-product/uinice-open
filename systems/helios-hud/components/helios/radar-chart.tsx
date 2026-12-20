"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { ChartLegend, chartColor } from "@/components/helios/donut-chart"
import { chartDomain } from "@/components/helios/line-chart"
import { ChartTooltip } from "@/components/helios/chart-tooltip"

/**
 * Radar Chart · Helios HUD
 * Tactical spider reticle inside a 1.5px bracketed scanline bezel (.hh-brackets + .hh-rail-top + .hh-scan)
 * with a live axis header, corner azimuth coordinates, dashed reticle rings, miter-joined polygons,
 * square vertex markers (<rect>), uppercase Azeret Mono axis labels, and a bottom series readout strip.
 * Usage: <RadarChart axes={["Speed", "Price", "Support", "Docs", "Uptime"]} series={[{ label: "Us", data: [8, 6, 9, 7, 9] }]} />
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
  const R = S / 2 - 34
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
  const focusAxis = active ?? 0
  const bearingDeg = n > 0 ? Math.round((focusAxis * 360) / n) : 0

  return (
    <div
      data-slot="radar-chart"
      className={cn(
        "hh-brackets hh-rail-top grid w-full min-w-0 rounded-none border-(length:--hh-frame) border-(--hh-sheet-line) bg-card pt-(--hh-rail)",
        className
      )}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-(--hh-gap-led) border-b-(length:--hh-hair) border-border bg-surface-2 px-(--hh-pad-chip) py-(--hh-gap-led) font-hh-mono text-hh-micro font-semibold tracking-[0.1em] uppercase">
        <span className="inline-flex items-center gap-(--hh-gap-led) text-cyan">
          <i aria-hidden className="hh-dot" style={{ ["--hh-dot-c" as string]: "var(--hh-cyan)" }} />
          <span>// RADAR RETICLE</span>
          <span className="text-faint">[{n} AXES]</span>
        </span>
        <span className="inline-flex items-center gap-(--hh-gap-led) tabular-nums">
          <span className="text-muted-foreground">AZ {String(bearingDeg).padStart(3, "0")}°</span>
          <span className="border-(length:--hh-hair) border-border bg-card px-(--hh-gap-led) py-0.5 font-bold text-(--hh-brand-text)">
            {active !== null ? axes[active] : `MAX ${formatValue(top)}`}
          </span>
        </span>
      </div>

      <div className="hh-scan relative grid justify-items-center gap-(--hh-gap-chip) p-(--hh-pad-tile)">
        {showLegend && (
          <ChartLegend
            orientation="horizontal"
            className="justify-center"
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
          className="relative aspect-square w-full rounded-none outline-none focus-visible:outline-(length:--hh-frame) focus-visible:outline-dashed focus-visible:outline-primary"
          style={{ maxWidth: size }}
        >
          <svg ref={svgRef} viewBox={`0 0 ${S} ${S}`} className="size-full overflow-visible" aria-hidden>
            {Array.from({ length: rings }, (_, r) => {
              const ratio = (r + 1) / rings
              return grid === "circle" ? (
                <circle key={r} cx={c} cy={c} r={R * ratio} fill="none" stroke="var(--border)" strokeDasharray="2 4" />
              ) : (
                <polygon
                  key={r}
                  points={axes.map((_, k) => at(k, ratio).join(",")).join(" ")}
                  fill="none"
                  stroke="var(--border)"
                  strokeDasharray="2 4"
                />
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
                  stroke={k === active ? "var(--primary)" : "var(--border)"}
                  strokeWidth={k === active ? 1.5 : 1}
                />
              )
            })}
            <rect x={c - 3} y={c - 3} width={6} height={6} fill="none" stroke="var(--hh-cyan)" strokeWidth={1.25} />
            {series.map((s, i) => (
              <polygon
                key={i}
                points={points(s)}
                fill={s.fill === false ? "none" : colorOf(s, i)}
                fillOpacity={s.fill === false ? undefined : 0.16}
                stroke={colorOf(s, i)}
                strokeWidth={2}
                strokeLinejoin="miter"
                strokeDasharray={s.dashed ? "4 3" : undefined}
              />
            ))}
            {series.map((s, i) =>
              axes.map((_, k) => {
                if (!dots && k !== active) return null
                const [vx, vy] = at(k, ratioOf(s.data[k] ?? 0))
                const side = k === active ? 7 : 5
                return (
                  <rect
                    key={`${i}-${k}`}
                    x={vx - side / 2}
                    y={vy - side / 2}
                    width={side}
                    height={side}
                    fill={colorOf(s, i)}
                    stroke="var(--card)"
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
                  className={cn(
                    "font-hh-mono text-hh-micro tracking-[0.06em] uppercase transition-colors duration-(--hh-quick) ease-hh",
                    k === active ? "fill-(--hh-brand-text) font-bold" : "fill-muted-foreground"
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
      </div>

      {series.length > 0 && (
        <div
          className="grid border-t-(length:--hh-hair) border-border bg-surface-2 font-hh-mono text-hh-micro uppercase"
          style={{ gridTemplateColumns: `repeat(${Math.min(3, series.length)}, minmax(0, 1fr))` }}
        >
          {series.slice(0, 3).map((s, i) => (
            <div
              key={s.label}
              className={cn(
                "hh-cell py-(--hh-gap-led)",
                i === 0 && "border-l-0"
              )}
            >
              <span className="inline-flex items-center gap-(--hh-gap-led) truncate">
                <i aria-hidden className="hh-dot" style={{ color: colorOf(s, i) }} />
                <span className="truncate">{s.label}</span>
              </span>
              <b className="text-hh-label font-bold text-foreground tabular-nums">
                {axes[focusAxis] ? `${formatValue(s.data[focusAxis] ?? NaN)}` : "—"}
              </b>
            </div>
          ))}
        </div>
      )}

      <span className="sr-only" aria-live="polite">
        {active !== null ? `${axes[active]}: ${series.map((s) => `${s.label} ${formatValue(s.data[active] ?? NaN)}`).join(", ")}` : ""}
      </span>
    </div>
  )
}

export { RadarChart }
export type { RadarChartSeries }
