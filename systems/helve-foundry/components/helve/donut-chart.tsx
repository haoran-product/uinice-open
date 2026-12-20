import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Donut Chart · Helve Foundry
 * Monochrome Swiss specimen ring chart with 4 cardinal hairline calibration ticks (N/E/S/W), butt-cut
 * carbon-to-stone chart-1…5 arcs (plus single cadmium highlight), tight Archivo bold center numeral,
 * and calm IBM Plex Mono caption. ChartLegend renders hairlined rows with 8px square chips and tabular values.
 *   <DonutChart segments={[{ label: "Desktop", value: 526 }, …]} caption="licenses" />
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
  size = 112,
  thickness = 14,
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
  const center = size / 2
  const radius = (size - thickness - 8) / 2
  const perimeter = 2 * Math.PI * radius

  const summary = ariaLabel ?? slices.map((s) => `${s.label} ${Math.round(s.percent)}%`).join(", ")
  const headline = value === undefined ? numberFormat.format(total) : value
  const starts = slices.map((_, i) => slices.slice(0, i).reduce((acc, x) => acc + (x.percent / 100) * perimeter, 0))

  return (
    <div
      data-slot="donut-chart"
      role="img"
      aria-label={summary || "Specimen donut, no data"}
      className={cn("relative inline-grid shrink-0 place-items-center", className)}
      style={{ width: size, height: size }}
      {...props}
    >
      <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} className="absolute inset-0 overflow-visible" aria-hidden>
        <g stroke="var(--ha-ink-line)" strokeWidth={1} strokeOpacity={0.6}>
          <line x1={center} y1={0} x2={center} y2={3} />
          <line x1={center} y1={size - 3} x2={center} y2={size} />
          <line x1={0} y1={center} x2={3} y2={center} />
          <line x1={size - 3} y1={center} x2={size} y2={center} />
        </g>
        <g transform={`rotate(-90 ${center} ${center})`}>
          <circle cx={center} cy={center} r={radius} fill="none" stroke="var(--ha-well)" strokeWidth={thickness} />
          {slices.map((s, i) => {
            const span = (s.percent / 100) * perimeter
            return (
              <circle
                key={s.label}
                cx={center}
                cy={center}
                r={radius}
                fill="none"
                stroke={s.color}
                strokeWidth={thickness}
                strokeLinecap="butt"
                strokeDasharray={`${span} ${perimeter - span}`}
                strokeDashoffset={-starts[i]}
              >
                <title>{`${s.label}: ${numberFormat.format(s.value)} (${Math.round(s.percent)}%)`}</title>
              </circle>
            )
          })}
        </g>
      </svg>
      {(headline !== null || caption) && (
        <div
          className="relative grid grid-cols-[minmax(0,1fr)] gap-[3px] text-center"
          style={{ width: Math.max(0, size - thickness * 2 - 14) }}
          aria-hidden
        >
          {headline !== null && (
            <b
              className="ha-display ha-num block truncate text-[17px] leading-none text-foreground"
              title={typeof headline === "string" ? headline : undefined}
            >
              {headline}
            </b>
          )}
          {caption && <span className="ha-meta truncate text-[11px] text-muted-foreground">{caption}</span>}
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
        "data-[orientation=horizontal]:flex data-[orientation=horizontal]:flex-wrap data-[orientation=horizontal]:gap-x-[16px] data-[orientation=horizontal]:gap-y-[6px] data-[orientation=vertical]:grid data-[orientation=vertical]:divide-y data-[orientation=vertical]:divide-(--ha-hair)",
        className
      )}
      {...props}
    >
      {items.map((entry, idx) => {
        const tone = entry.color ?? chartColor(idx)
        const form = entry.shape ?? "square"
        return (
          <li
            key={idx}
            data-slot="chart-legend-item"
            className={cn("flex min-w-0 items-center gap-[8px]", orientation === "vertical" && "py-[6px] first:pt-0 last:pb-0")}
          >
            {form === "square" ? (
              <i aria-hidden className="inline-block size-[8px] shrink-0 rounded-[1px]" style={{ background: tone }} />
            ) : (
              <i
                aria-hidden
                className={cn("inline-block h-0 w-[14px] shrink-0 border-t-[1.5px]", form === "dashed" && "border-dashed")}
                style={{ borderColor: tone }}
              />
            )}
            <span className="ha-meta min-w-0 flex-1 truncate text-muted-foreground">{entry.label}</span>
            {entry.value !== undefined && <b className="ha-num font-ha-mono text-[12px] font-medium text-foreground">{entry.value}</b>}
          </li>
        )
      })}
    </ul>
  )
}

export { DonutChart, ChartLegend, donutSegments, chartColor }
export type { DonutSegment, ResolvedDonutSegment, ChartLegendItem }
