import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Donut Chart · Cyanotype Plan
 * Blueprint calibration ring chart: flat-cut chart-1…5 slices over recessed --hb-well-deep track,
 * framed by 0.5px outer/inner engineering rule circles, Space Grotesk tabular center figure (.hb-num),
 *  10px mono caption (.hb-coord), and 0.5px-ruled ChartLegend rows.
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
  size = 116,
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
  const mid = size / 2
  const r = (size - thickness - 4) / 2
  const circumference = 2 * Math.PI * r

  const summary = ariaLabel ?? slices.map((s) => `${s.label} ${Math.round(s.percent)}%`).join(", ")
  const centre = value === undefined ? numberFormat.format(total) : value
  const offsets = slices.map((_, i) => slices.slice(0, i).reduce((acc, x) => acc + (x.percent / 100) * circumference, 0))

  return (
    <div
      data-slot="donut-chart"
      role="img"
      aria-label={summary || "Blueprint donut chart, no data"}
      className={cn("hb-grid relative inline-grid shrink-0 place-items-center rounded-full border border-dashed border-(--hb-hair)/80 bg-(--hb-well)/25", className)}
      style={{ width: size, height: size }}
      {...props}
    >
      <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} className="absolute inset-0 -rotate-90" aria-hidden>
        <circle cx={mid} cy={mid} r={r} fill="none" stroke="var(--hb-well-deep)" strokeWidth={thickness} />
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
        <circle cx={mid} cy={mid} r={r + thickness / 2 + 1} fill="none" stroke="var(--hb-rule)" strokeWidth={0.75} strokeOpacity={0.6} />
        <circle cx={mid} cy={mid} r={r - thickness / 2 - 1} fill="none" stroke="var(--hb-dash)" strokeWidth={0.75} strokeDasharray="2 2" strokeOpacity={0.75} />
      </svg>
      {(centre !== null || caption) && (
        <div
          className="relative grid grid-cols-[minmax(0,1fr)] gap-[3px] text-center"
          style={{ width: Math.max(0, size - thickness * 2 - 12) }}
          aria-hidden
        >
          {centre !== null && (
            <b className="hb-num font-hb-display block truncate text-[18px] leading-none font-bold tracking-[-0.02em] text-foreground" title={typeof centre === "string" ? centre : undefined}>
              {centre}
            </b>
          )}
          {caption && <span className="hb-coord truncate text-(--hb-ink-dim)">{caption}</span>}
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
        "font-hb-sans text-[12px] leading-[16px] data-[orientation=horizontal]:flex data-[orientation=horizontal]:flex-wrap data-[orientation=horizontal]:gap-x-[16px] data-[orientation=horizontal]:gap-y-[6px] data-[orientation=vertical]:grid data-[orientation=vertical]:gap-0",
        className
      )}
      {...props}
    >
      {items.map((item, i) => {
        const swatch = item.color ?? chartColor(i)
        const shape = item.shape ?? "square"
        return (
          <li
            key={i}
            data-slot="chart-legend-item"
            className={cn(
              "flex min-w-0 items-center gap-(--hb-gap-item)",
              orientation === "vertical" && "hb-rule py-[6px] first:pt-0 last:border-b-0 last:pb-0"
            )}
          >
            {shape === "square" ? (
              <i
                aria-hidden
                className="inline-block size-[9px] shrink-0 rounded-(--hb-r-check) border border-(--hb-rule)/60"
                style={{ background: swatch }}
              />
            ) : (
              <i
                aria-hidden
                className={cn("inline-block h-0 w-[16px] shrink-0 border-t-2", shape === "dashed" && "border-dashed")}
                style={{ borderColor: swatch }}
              />
            )}
            <span className="min-w-0 flex-1 truncate text-muted-foreground">{item.label}</span>
            {item.value !== undefined && <b className="hb-coord font-semibold text-foreground">{item.value}</b>}
          </li>
        )
      })}
    </ul>
  )
}

export { DonutChart, ChartLegend, donutSegments, chartColor }
export type { DonutSegment, ResolvedDonutSegment, ChartLegendItem }
