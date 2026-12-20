import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Donut Chart · Citron Block
 * Neo-brutal ring chart framed inside 2px solid black inner and outer boundaries: up to five slices in chart-1…5
 * order over a paper-deep track, extra-bold tabular centre figure, and ChartLegend with 10×10px black-bordered squares.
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
  size = 108,
  thickness = 18,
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
  const r = (size - thickness - 4) / 2
  const circumference = 2 * Math.PI * r

  const summary = ariaLabel ?? slices.map((s) => `${s.label} ${Math.round(s.percent)}%`).join(", ")
  const centre = value === undefined ? numberFormat.format(total) : value
  const starts = slices.map((_, i) => slices.slice(0, i).reduce((n, x) => n + (x.percent / 100) * circumference, 0))

  return (
    <div
      data-slot="donut-chart"
      role="img"
      aria-label={summary || "Donut chart, no data"}
      className={cn("relative inline-grid shrink-0 place-items-center", className)}
      style={{ width: size, height: size }}
      {...props}
    >
      <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} className="absolute inset-0 -rotate-90" aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--cb-paper-deep)" strokeWidth={thickness} />
        {slices.map((s, i) => {
          const length = (s.percent / 100) * circumference
          const start = starts[i]
          return (
            <circle
              key={s.label}
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke={s.color}
              strokeWidth={thickness}
              strokeDasharray={`${length} ${circumference - length}`}
              strokeDashoffset={-start}
            >
              <title>{`${s.label}: ${numberFormat.format(s.value)} (${Math.round(s.percent)}%)`}</title>
            </circle>
          )
        })}
        <circle cx={size / 2} cy={size / 2} r={r + thickness / 2} fill="none" stroke="var(--cb-line)" strokeWidth={2} />
        <circle cx={size / 2} cy={size / 2} r={Math.max(1, r - thickness / 2)} fill="none" stroke="var(--cb-line)" strokeWidth={2} />
      </svg>
      {(centre !== null || caption) && (
        <div className="relative grid grid-cols-[minmax(0,1fr)] text-center" style={{ width: size - thickness * 2 - 12 }} aria-hidden>
          {centre !== null && (
            <b className="cb-figure block truncate text-[16px] leading-[20px] font-extrabold text-foreground" title={typeof centre === "string" ? centre : undefined}>
              {centre}
            </b>
          )}
          {caption && <span className="cb-mono-tag text-[9px] text-ink-dim">{caption}</span>}
        </div>
      )}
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
        "text-[12px] leading-[16px] data-[orientation=horizontal]:flex data-[orientation=horizontal]:flex-wrap data-[orientation=horizontal]:gap-x-[16px] data-[orientation=horizontal]:gap-y-[6px] data-[orientation=vertical]:grid data-[orientation=vertical]:gap-[8px]",
        className
      )}
      {...props}
    >
      {items.map((item, i) => {
        const color = item.color ?? chartColor(i)
        const shape = item.shape ?? "square"
        return (
          <li key={i} data-slot="chart-legend-item" className="flex min-w-0 items-center gap-[8px]">
            {shape === "square" ? (
              <i aria-hidden className="inline-block size-[10px] shrink-0 rounded-none border-[1.5px] border-border" style={{ background: color }} />
            ) : (
              <i
                aria-hidden
                className={cn("inline-block h-0 w-[14px] shrink-0 border-t-[2.5px]", shape === "dashed" && "border-dashed")}
                style={{ borderColor: color }}
              />
            )}
            <span className="min-w-0 flex-1 truncate font-medium text-ink-dim">{item.label}</span>
            {item.value !== undefined && <b className="cb-figure font-cb-mono font-bold text-foreground">{item.value}</b>}
          </li>
        )
      })}
    </ul>
  )
}

export { DonutChart, ChartLegend, donutSegments, chartColor }
export type { DonutSegment, ResolvedDonutSegment, ChartLegendItem }
