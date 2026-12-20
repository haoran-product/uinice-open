import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Donut Chart · Helios HUD
 * Telemetry ring instrument framed in a 1.5px bracketed bezel (.hh-brackets + .hh-rail-top) with a mono channel header,
 * cardinal reticle ticks, butt-capped chart-1…5 segments (6th+ merged into Other), and a Chakra Petch tabular center readout.
 * ChartLegend lists channels in uppercase Azeret Mono with 7px square swatches (.hh-dot) and right-aligned tabular figures.
 * Usage: <DonutChart segments={[{ label: "Lifetime", value: 526 }, …]} caption="orders" />
 */

type DonutSegment = { label: string; value: number; color?: string }

type ResolvedDonutSegment = { label: string; value: number; color: string; percent: number }

const MAX_SLICES = 5

function chartColor(index: number) {
  return `var(--chart-${(index % MAX_SLICES) + 1})`
}

function donutSegments(segments: DonutSegment[], otherLabel = "Other"): ResolvedDonutSegment[] {
  const clean = segments.filter((s) => Number.isFinite(s.value) && s.value > 0)
  const kept: DonutSegment[] =
    clean.length > MAX_SLICES
      ? [
          ...clean.slice(0, MAX_SLICES - 1),
          { label: otherLabel, value: clean.slice(MAX_SLICES - 1).reduce((sum, s) => sum + s.value, 0) },
        ]
      : clean
  const total = kept.reduce((sum, s) => sum + s.value, 0)
  return kept.map((s, i) => ({
    label: s.label,
    value: s.value,
    color: s.color ?? chartColor(i),
    percent: total ? (s.value / total) * 100 : 0,
  }))
}

const numberFormat = new Intl.NumberFormat("en-US")

function DonutChart({
  className,
  segments,
  size = 96,
  thickness = 16,
  value,
  caption,
  otherLabel = "Other",
  "aria-label": ariaLabel,
  ...props
}: React.ComponentProps<"div"> & {
  segments: DonutSegment[]
  size?: number
  thickness?: number
  value?: React.ReactNode
  caption?: React.ReactNode
  otherLabel?: string
}) {
  const slices = donutSegments(segments, otherLabel)
  const total = slices.reduce((sum, s) => sum + s.value, 0)
  const r = (size - thickness) / 2
  const circumference = 2 * Math.PI * r

  const summary = ariaLabel ?? slices.map((s) => `${s.label} ${Math.round(s.percent)}%`).join(", ")
  const centre = value === undefined ? numberFormat.format(total) : value
  const starts = slices.map((_, i) => slices.slice(0, i).reduce((n, x) => n + (x.percent / 100) * circumference, 0))
  const mid = size / 2

  return (
    <div
      data-slot="donut-chart"
      role="img"
      aria-label={summary || "Donut chart, no data"}
      className={cn(
        "hh-brackets hh-rail-top inline-grid shrink-0 justify-items-center rounded-none border-(length:--hh-frame) border-(--hh-sheet-line) bg-card pt-(--hh-rail)",
        className
      )}
      {...props}
    >
      <div className="flex w-full items-center justify-between gap-(--hh-gap-led) border-b-(length:--hh-hair) border-border bg-surface-2 px-(--hh-gap-led) py-1 font-hh-mono text-hh-micro tracking-[0.08em] uppercase text-muted-foreground">
        <span>RING // {slices.length}</span>
        <span className="text-(--hh-brand-text) tabular-nums">100%</span>
      </div>

      <div className="p-(--hh-gap-chip)">
        <div className="relative grid place-items-center" style={{ width: size, height: size }}>
          <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} className="absolute inset-0 -rotate-90" aria-hidden>
            <line x1={mid} y1={0} x2={mid} y2={4} stroke="var(--hh-cyan)" strokeWidth={1} />
            <line x1={mid} y1={size - 4} x2={mid} y2={size} stroke="var(--hh-cyan)" strokeWidth={1} />
            <line x1={0} y1={mid} x2={4} y2={mid} stroke="var(--hh-cyan)" strokeWidth={1} />
            <line x1={size - 4} y1={mid} x2={size} y2={mid} stroke="var(--hh-cyan)" strokeWidth={1} />
            <circle cx={mid} cy={mid} r={r} fill="none" stroke="var(--hh-surface-3)" strokeWidth={thickness} />
            {slices.map((s, i) => {
              const length = Math.max(0, (s.percent / 100) * circumference - (slices.length > 1 ? 1.5 : 0))
              const start = starts[i]
              return (
                <circle
                  key={s.label}
                  cx={mid}
                  cy={mid}
                  r={r}
                  fill="none"
                  stroke={s.color}
                  strokeWidth={thickness}
                  strokeLinecap="butt"
                  strokeDasharray={`${length} ${circumference - length}`}
                  strokeDashoffset={-start}
                >
                  <title>{`${s.label}: ${numberFormat.format(s.value)} (${Math.round(s.percent)}%)`}</title>
                </circle>
              )
            })}
          </svg>
          {(centre !== null || caption) && (
            <div
              className="relative grid grid-cols-[minmax(0,1fr)] gap-0.5 text-center font-hh-mono text-hh-micro tracking-[0.06em] uppercase text-muted-foreground"
              style={{ width: Math.max(24, size - thickness * 2 - 6) }}
              aria-hidden
            >
              {centre !== null && (
                <b
                  className="block truncate font-hh-display text-hh-read leading-none font-bold text-foreground tabular-nums"
                  title={typeof centre === "string" ? centre : undefined}
                >
                  {centre}
                </b>
              )}
              {caption}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

type ChartLegendItem = {
  label: React.ReactNode
  value?: React.ReactNode
  color?: string
  shape?: "square" | "line" | "dashed"
}

function ChartLegend({
  className,
  items,
  orientation = "vertical",
  ...props
}: React.ComponentProps<"ul"> & { items: ChartLegendItem[]; orientation?: "vertical" | "horizontal" }) {
  return (
    <ul
      data-slot="chart-legend"
      data-orientation={orientation}
      className={cn(
        "font-hh-mono text-hh-meta tracking-[0.06em] uppercase data-[orientation=horizontal]:flex data-[orientation=horizontal]:flex-wrap data-[orientation=horizontal]:gap-x-(--hh-gap-chip) data-[orientation=horizontal]:gap-y-(--hh-gap-led) data-[orientation=vertical]:grid data-[orientation=vertical]:divide-y data-[orientation=vertical]:divide-border",
        className
      )}
      {...props}
    >
      {items.map((item, i) => {
        const color = item.color ?? chartColor(i)
        const shape = item.shape ?? "square"
        return (
          <li
            key={i}
            data-slot="chart-legend-item"
            className="flex min-w-0 items-center gap-(--hh-gap-led) py-1"
          >
            {shape === "square" ? (
              <i aria-hidden className="hh-dot" style={{ color }} />
            ) : (
              <i
                aria-hidden
                className={cn("inline-block h-0 w-[12px] shrink-0 border-t-(length:--hh-frame)", shape === "dashed" && "border-dashed")}
                style={{ borderColor: color }}
              />
            )}
            <span className="min-w-0 flex-1 truncate text-muted-foreground">{item.label}</span>
            {item.value !== undefined && (
              <b className="font-hh-mono font-semibold text-(--hh-brand-text) tabular-nums">{item.value}</b>
            )}
          </li>
        )
      })}
    </ul>
  )
}

export { DonutChart, ChartLegend, donutSegments, chartColor }
export type { DonutSegment, ResolvedDonutSegment, ChartLegendItem }
