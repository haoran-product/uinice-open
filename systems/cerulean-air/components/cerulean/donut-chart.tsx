import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Donut Chart · Cerulean Air
 * Measured from Cerulean Air's 130px circular Workspace Health gauge: 128px diameter cradled in a sky-mist halo,
 * 12px slender ring on --ca-well track (or white on .ca-atmos when surface="atmos"), inner white medallion
 * carrying the Outfit Light center numeral (.ca-num-sm) + 10px Micro caption, and .ca-sunken-row ChartLegend rows.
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

const formatCount = new Intl.NumberFormat("en-US")

function DonutChart({
  className,
  segments,
  surface = "default",
  size = 128,
  thickness = 12,
  value,
  caption,
  otherLabel = "Other",
  "aria-label": ariaLabel,
  ...props
}: React.ComponentProps<"div"> & {
  segments: DonutSegment[]
  surface?: "default" | "atmos"
  size?: number
  thickness?: number
  value?: React.ReactNode
  caption?: React.ReactNode
  otherLabel?: string
}) {
  const atmos = surface === "atmos"
  const slices = donutSegments(segments, otherLabel)
  const total = slices.reduce((sum, s) => sum + s.value, 0)
  const r = (size - thickness) / 2
  const circumference = 2 * Math.PI * r
  const innerDiameter = Math.max(0, size - thickness * 2 - 8)

  const summary = ariaLabel ?? slices.map((s) => `${s.label} ${Math.round(s.percent)}%`).join(", ")
  const centre = value === undefined ? formatCount.format(total) : value
  const starts = slices.map((_, i) => slices.slice(0, i).reduce((n, x) => n + (x.percent / 100) * circumference, 0))

  return (
    <div
      data-slot="donut-chart"
      data-surface={surface}
      role="img"
      aria-label={summary || "Donut chart, no data"}
      className={cn(
        "relative inline-grid shrink-0 place-items-center rounded-full",
        atmos ? "bg-white/12 ring-[6px] ring-white/10" : "bg-(--ca-sunken)/65 ring-[6px] ring-(--ca-sunken)/65",
        className
      )}
      style={{ width: size, height: size }}
      {...props}
    >
      <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} className="absolute inset-0 -rotate-90" aria-hidden>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={atmos ? "rgb(255 255 255 / 0.24)" : "var(--ca-well)"}
          strokeWidth={thickness}
        />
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
              <title>{`${s.label}: ${formatCount.format(s.value)} (${Math.round(s.percent)}%)`}</title>
            </circle>
          )
        })}
      </svg>
      {(centre !== null || caption) && (
        <div
          className={cn(
            "relative grid content-center gap-[2px] rounded-full px-[6px] text-center",
            atmos ? "bg-white/10 text-white" : "bg-card shadow-ca-soft"
          )}
          style={{ width: innerDiameter, height: innerDiameter }}
          aria-hidden
        >
          {centre !== null && (
            <b
              className={cn("ca-num-sm block truncate", atmos ? "text-white" : "text-foreground")}
              title={typeof centre === "string" ? centre : undefined}
            >
              {centre}
            </b>
          )}
          {caption && <span className={cn("ca-micro truncate uppercase", atmos && "text-white/75")}>{caption}</span>}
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
        "text-[12px] data-[orientation=horizontal]:flex data-[orientation=horizontal]:flex-wrap data-[orientation=horizontal]:gap-x-[16px] data-[orientation=horizontal]:gap-y-[6px] data-[orientation=vertical]:grid data-[orientation=vertical]:gap-[6px]",
        className
      )}
      {...props}
    >
      {items.map((item, i) => {
        const color = item.color ?? chartColor(i)
        const kind = item.shape ?? "square"
        return (
          <li
            key={i}
            data-slot="chart-legend-item"
            className={cn(
              "flex min-w-0 items-center gap-[9px]",
              orientation === "vertical" && "ca-sunken-row px-[12px] py-[7px]"
            )}
          >
            {kind === "square" ? (
              <i aria-hidden className="inline-block size-[8px] shrink-0 rounded-full" style={{ background: color }} />
            ) : (
              <i
                aria-hidden
                className={cn("inline-block h-0 w-[12px] shrink-0 border-t-[1.75px]", kind === "dashed" && "border-dashed")}
                style={{ borderColor: color }}
              />
            )}
            <span className="min-w-0 flex-1 truncate text-muted-foreground">{item.label}</span>
            {item.value !== undefined && (
              <b className="font-ca-display font-light text-foreground tabular-nums">{item.value}</b>
            )}
          </li>
        )
      })}
    </ul>
  )
}

export { DonutChart, ChartLegend, donutSegments, chartColor }
export type { DonutSegment, ResolvedDonutSegment, ChartLegendItem }
