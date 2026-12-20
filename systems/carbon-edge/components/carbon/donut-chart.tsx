import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Donut Chart · Carbon Edge
 * Flat IBM Carbon categorical ring in --chart-1…5 order over a --ce-rule base ring, IBM Plex Light center total (.ce-display .ce-num), and 0px square-key ChartLegend with 12px mono values.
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
  size = 112,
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
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--ce-rule)" strokeWidth={thickness} />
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
              strokeLinecap="butt"
              strokeDasharray={`${length} ${circumference - length}`}
              strokeDashoffset={-start}
              className="transition-[stroke-dasharray] duration-200 ease-ce motion-reduce:transition-none"
            >
              <title>{`${s.label}: ${numberFormat.format(s.value)} (${Math.round(s.percent)}%)`}</title>
            </circle>
          )
        })}
      </svg>
      {(centre !== null || caption) && (
        <div
          className="ce-meta relative grid grid-cols-[minmax(0,1fr)] text-center font-ce-mono text-[11px] leading-[16px] tracking-[0.32px] text-(--ce-ink-helper)"
          style={{ width: size - thickness * 2 - 8 }}
          aria-hidden
        >
          {centre !== null && (
            <b
              className="ce-display ce-num block truncate font-ce-sans text-[20px] leading-[24px] font-light tracking-normal tabular-nums text-foreground"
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
  shape?: "square" | "line" | "dashed"
}

/** Carbon chart colour key with 0px square swatches and monospace tabular values. */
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
        "ce-label font-ce-sans text-[12px] leading-[16px] tracking-[0.32px] data-[orientation=horizontal]:flex data-[orientation=horizontal]:flex-wrap data-[orientation=horizontal]:gap-x-4 data-[orientation=horizontal]:gap-y-1.5 data-[orientation=vertical]:grid data-[orientation=vertical]:gap-2",
        className
      )}
      {...props}
    >
      {items.map((item, i) => {
        const color = item.color ?? chartColor(i)
        const shape = item.shape ?? "square"
        return (
          <li key={i} data-slot="chart-legend-item" className="flex min-w-0 items-center gap-2">
            {shape === "square" ? (
              <i aria-hidden className="inline-block size-2.5 shrink-0 rounded-none border border-(--ce-rule)/40" style={{ background: color }} />
            ) : (
              <i
                aria-hidden
                className={cn("inline-block h-0 w-3 shrink-0 border-t-2", shape === "dashed" && "border-dashed")}
                style={{ borderColor: color }}
              />
            )}
            <span className="min-w-0 flex-1 truncate text-(--ce-ink-secondary)">{item.label}</span>
            {item.value !== undefined && <b className="ce-meta ce-num font-ce-mono text-[12px] leading-[16px] font-semibold tracking-[0.32px] tabular-nums text-foreground">{item.value}</b>}
          </li>
        )
      })}
    </ul>
  )
}

export { DonutChart, ChartLegend, donutSegments, chartColor }
export type { DonutSegment, ResolvedDonutSegment, ChartLegendItem }
