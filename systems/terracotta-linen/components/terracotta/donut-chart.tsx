import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Donut Chart · Terracotta Linen
 * Five-slice monochrome terracotta-to-charcoal editorial ring over a warm-stone track with a tabular monospace center readout.
 * `ChartLegend` pairs 8px soft-square (`rounded-[2px]`) or 1.75px line swatches with secondary charcoal labels and tabular figures.
 *   <DonutChart segments={[{ label: "Annual", value: 628 }, …]} caption="readers" />
 */
type DonutSegment = { label: string; value: number; color?: string }

type ResolvedDonutSegment = { label: string; value: number; color: string; percent: number }

const MAX_SLICES = 5

function chartColor(index: number) {
  return `var(--chart-${(index % MAX_SLICES) + 1})`
}

/** Applies the five-slice rule and resolves monochrome terracotta-charcoal colours + percentages. */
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
  /** Outer diameter in px. */
  size?: number
  /** Ring width in px. */
  thickness?: number
  /** Big number in the middle. Defaults to the formatted total. Pass null to leave the centre empty. */
  value?: React.ReactNode
  /** Small muted line under the value, e.g. "readers". */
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

  return (
    <div
      data-slot="donut-chart"
      role="img"
      aria-label={summary || "Donut chart, no data"}
      className={cn("tl-donut-plate relative inline-grid shrink-0 place-items-center", className)}
      style={{ width: size, height: size }}
      {...props}
    >
      <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} className="absolute inset-0 -rotate-90" aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--tl-stone)" strokeWidth={thickness} />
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
      </svg>
      {(centre !== null || caption) && (
        <div
          className="tl-donut-readout"
          style={{ width: size - thickness * 2 - 8 }}
          aria-hidden
        >
          {centre !== null && (
            <b
              className="tl-display block truncate text-[15px] text-foreground tabular-nums"
              title={typeof centre === "string" ? centre : undefined}
            >
              {centre}
            </b>
          )}
          {caption}
        </div>
      )}
    </div>
  )
}

type ChartLegendItem = {
  label: React.ReactNode
  value?: React.ReactNode
  color?: string
  /** square = categories (default), line / dashed = line-chart series. */
  shape?: "square" | "line" | "dashed"
}

/** Editorial colour key with 2px-radius square swatches and tabular monospace values. */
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
      className={cn("tl-legend-list", className)}
      {...props}
    >
      {items.map((item, i) => {
        const color = item.color ?? chartColor(i)
        const shape = item.shape ?? "square"
        return (
          <li key={i} data-slot="chart-legend-item" className="flex min-w-0 items-center gap-(--tl-gap-sm)">
            {shape === "square" ? (
              <i aria-hidden className="inline-block size-[8px] shrink-0 rounded-[2px]" style={{ background: color }} />
            ) : (
              <i
                aria-hidden
                className={cn("inline-block h-0 w-[12px] shrink-0 border-t-[1.75px]", shape === "dashed" && "border-dashed")}
                style={{ borderColor: color }}
              />
            )}
            <span className="min-w-0 flex-1 truncate text-(--tl-ink-2)">{item.label}</span>
            {item.value !== undefined && (
              <b className="tl-editorial-caption text-(length:--tl-text-xs) text-foreground">{item.value}</b>
            )}
          </li>
        )
      })}
    </ul>
  )
}

export { DonutChart, ChartLegend, donutSegments, chartColor }
export type { DonutSegment, ResolvedDonutSegment, ChartLegendItem }
