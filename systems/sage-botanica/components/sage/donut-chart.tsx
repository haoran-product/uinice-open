import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Donut Chart · Sage Botanica
 * Botanical ring chart on a `--sb-leaf` sage-wash track with a soft `--sb-dew` center medallion, Outfit 17px
 * center figure, and 9px uppercase spec caption. Paired with `ChartLegend` using 10×10px rounded-squircle swatches
 * and sage-wash value pills.
 * Usage: <DonutChart segments={[{ label: "Lifetime", value: 526 }, …]} caption="orders" />
 */

type DonutSegment = { label: string; value: number; color?: string }

type ResolvedDonutSegment = { label: string; value: number; color: string; percent: number }

const MAX_SLICES = 5

function chartColor(index: number) {
  return `var(--chart-${(index % MAX_SLICES) + 1})`
}

/** Applies the five-slice rule and resolves colours + percentages. Feed the result to ChartLegend too. */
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

const numFmt = new Intl.NumberFormat("en-US")

function DonutChart({
  className,
  segments,
  size = 108,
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
  /** Big number in the middle. Defaults to the formatted total. Pass null to leave the centre empty. */
  value?: React.ReactNode
  /** Small uppercase spec caption under the value, e.g. "orders". */
  caption?: React.ReactNode
  otherLabel?: string
}) {
  const slices = donutSegments(segments, otherLabel)
  const total = slices.reduce((sum, s) => sum + s.value, 0)
  const r = (size - thickness) / 2
  const circumference = 2 * Math.PI * r

  const summary = ariaLabel ?? slices.map((s) => `${s.label} ${Math.round(s.percent)}%`).join(", ")
  const centre = value === undefined ? numFmt.format(total) : value
  const starts = slices.map((_, i) => slices.slice(0, i).reduce((n, x) => n + (x.percent / 100) * circumference, 0))
  const innerSize = Math.max(0, size - thickness * 2 - 6)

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
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--sb-leaf)" strokeWidth={thickness} />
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
              <title>{`${s.label}: ${numFmt.format(s.value)} (${Math.round(s.percent)}%)`}</title>
            </circle>
          )
        })}
      </svg>
      {(centre !== null || caption) && (
        <div
          className="relative grid grid-cols-[minmax(0,1fr)] place-content-center gap-[2px] rounded-full bg-(--sb-dew)/65 px-[6px] text-center"
          style={{ width: innerSize, height: innerSize }}
          aria-hidden
        >
          {centre !== null && (
            <b
              className="sb-price block truncate font-sb-display text-[17px] leading-[20px] font-semibold tracking-[-0.015em] text-foreground tabular-nums"
              title={typeof centre === "string" ? centre : undefined}
            >
              {centre}
            </b>
          )}
          {caption && (
            <span className="sb-spec-label truncate text-[9px] font-semibold uppercase tracking-[0.06em] text-(--sb-brand-text)">
              {caption}
            </span>
          )}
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

/**
 * ChartLegend: botanical colour key with 10×10px squircle swatches and Outfit tabular value readouts.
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
        "text-[12px] data-[orientation=horizontal]:flex data-[orientation=horizontal]:flex-wrap data-[orientation=horizontal]:gap-x-[16px] data-[orientation=horizontal]:gap-y-[6px] data-[orientation=vertical]:grid data-[orientation=vertical]:gap-[6px]",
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
            className="flex min-w-0 items-center gap-[8px] rounded-[10px] py-[2px]"
          >
            {shape === "square" ? (
              <i aria-hidden className="inline-block size-[10px] shrink-0 rounded-[4px]" style={{ background: color }} />
            ) : (
              <i
                aria-hidden
                className={cn("inline-block h-0 w-[13px] shrink-0 border-t-2", shape === "dashed" && "border-dashed")}
                style={{ borderColor: color }}
              />
            )}
            <span className="min-w-0 flex-1 truncate font-medium text-(--sb-mist)">{item.label}</span>
            {item.value !== undefined && (
              <b className="rounded-[8px] bg-(--sb-dew)/80 px-[6px] py-[2px] font-sb-display tabular-nums text-[12px] leading-none font-semibold text-foreground">
                {item.value}
              </b>
            )}
          </li>
        )
      })}
    </ul>
  )
}

export { DonutChart, ChartLegend, donutSegments, chartColor }
export type { DonutSegment, ResolvedDonutSegment, ChartLegendItem }
