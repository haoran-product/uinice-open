import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Donut Chart · Riso Press
 * Flat-cut spot-ink ring in chart-1…5 order (6th+ merges into "Other") framed by 1px ink hairlines,
 * with a condensed Antonio centre figure and 9px mono caption. ChartLegend pairs square ink chips with tabular counts.
 * <DonutChart segments={[{ label: "Carmine", value: 526 }, { label: "Blue", value: 310 }]} caption="sheets" />
 */

type DonutSegment = { label: string; value: number; color?: string }

type ResolvedDonutSegment = { label: string; value: number; color: string; percent: number }

const MAX_SLICES = 5

function chartColor(index: number) {
  return `var(--chart-${(index % MAX_SLICES) + 1})`
}

/** Applies the five-slice rule and resolves spot-ink colours + percentages for DonutChart and ChartLegend. */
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
  size = 104,
  thickness = 16,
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
  /** Centre figure; defaults to formatted total. Pass null to leave blank. */
  value?: React.ReactNode
  /** 9px mono label beneath the centre figure. */
  caption?: React.ReactNode
  otherLabel?: string
}) {
  const slices = donutSegments(segments, otherLabel)
  const total = slices.reduce((sum, s) => sum + s.value, 0)
  const mid = size / 2
  const r = (size - thickness) / 2
  const circumference = 2 * Math.PI * r

  const summary = ariaLabel ?? slices.map((s) => `${s.label} ${Math.round(s.percent)}%`).join(", ")
  const centre = value === undefined ? numberFormat.format(total) : value
  const offsets = slices.map((_, i) => slices.slice(0, i).reduce((acc, x) => acc + (x.percent / 100) * circumference, 0))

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
        <circle cx={mid} cy={mid} r={r} fill="none" stroke="var(--dr-surface-3)" strokeWidth={thickness} />
        {slices.map((s, i) => {
          const arcLen = (s.percent / 100) * circumference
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
              strokeDasharray={`${arcLen} ${circumference - arcLen}`}
              strokeDashoffset={-offsets[i]}
            >
              <title>{`${s.label}: ${numberFormat.format(s.value)} (${Math.round(s.percent)}%)`}</title>
            </circle>
          )
        })}
        <circle cx={mid} cy={mid} r={mid - 0.5} fill="none" stroke="var(--dr-rule)" strokeWidth={1} strokeOpacity={0.4} />
        <circle cx={mid} cy={mid} r={r - thickness / 2} fill="none" stroke="var(--dr-rule)" strokeWidth={1} strokeOpacity={0.4} />
      </svg>
      {(centre !== null || caption) && (
        <div
          className="relative grid grid-cols-[minmax(0,1fr)] gap-[2px] text-center"
          style={{ width: Math.max(0, size - thickness * 2 - 10) }}
          aria-hidden
        >
          {centre !== null && (
            <b
              className="dr-display block truncate text-[20px] leading-none text-foreground tabular-nums"
              title={typeof centre === "string" ? centre : undefined}
            >
              {centre}
            </b>
          )}
          {caption && <span className="dr-label truncate text-muted-foreground">{caption}</span>}
        </div>
      )}
    </div>
  )
}

type ChartLegendItem = {
  label: React.ReactNode
  value?: React.ReactNode
  color?: string
  /** square = bars / slices (default), line / dashed = line series. */
  shape?: "square" | "line" | "dashed"
}

/**
 * ChartLegend: spot-ink colour key in 9px mono +20% caps with square ink chips and tabular right counts.
 */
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
        "data-[orientation=horizontal]:flex data-[orientation=horizontal]:flex-wrap data-[orientation=horizontal]:gap-x-[14px] data-[orientation=horizontal]:gap-y-[6px] data-[orientation=vertical]:grid data-[orientation=vertical]:divide-y data-[orientation=vertical]:divide-foreground/25",
        className
      )}
      {...props}
    >
      {items.map((item, i) => {
        const swatch = item.color ?? chartColor(i)
        const kind = item.shape ?? "square"
        return (
          <li
            key={i}
            data-slot="chart-legend-item"
            className={cn("flex min-w-0 items-center gap-[8px]", orientation === "vertical" && "py-[4px] first:pt-0 last:pb-0")}
          >
            {kind === "square" ? (
              <i
                aria-hidden
                className="inline-block size-[8px] shrink-0 rounded-none border border-(--dr-rule)"
                style={{ background: swatch }}
              />
            ) : (
              <i
                aria-hidden
                className={cn("inline-block h-0 w-[14px] shrink-0 border-t-2", kind === "dashed" && "border-dashed")}
                style={{ borderColor: swatch }}
              />
            )}
            <span className="dr-label min-w-0 flex-1 truncate text-muted-foreground">{item.label}</span>
            {item.value !== undefined && <b className="dr-num text-[11px] font-bold text-foreground">{item.value}</b>}
          </li>
        )
      })}
    </ul>
  )
}

export { DonutChart, ChartLegend, donutSegments, chartColor }
export type { DonutSegment, ResolvedDonutSegment, ChartLegendItem }
