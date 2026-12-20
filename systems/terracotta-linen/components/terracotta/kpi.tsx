import * as React from "react"

import { cn } from "@/lib/utils"
import { Card } from "@/components/terracotta/card"

/**
 * KPI · Terracotta Linen
 * Flat zero-shadow 10px `.tl-frame` editorial paper metric tile (20px padding, 0.5px warm-charcoal hairline)
 * displaying a 12px sentence-case label, 28px / 1.1 semibold tabular value, and semantic delta line.
 * All KPI tiles sit on calm neutral paper (`bg-card`) with zero solid-colored stat fills.
 */
function Kpi({
  className,
  label,
  value,
  delta,
  trend = "up",
  tone = "card",
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  label: React.ReactNode
  value: React.ReactNode
  /** Short comparison text, e.g. "+6.4% vs Q3". */
  delta?: React.ReactNode
  trend?: "up" | "down" | "neutral"
  /** Flat editorial paper surface ("card" default; "paper" adds recessed linen well). */
  tone?: "card" | "paper"
}) {
  return (
    <Card
      data-slot="kpi"
      data-trend={trend}
      data-tone={tone}
      className={cn(
        "tl-folio-kpi w-full gap-(--tl-gap-xs) p-[20px]",
        tone === "paper" && "tl-folio-well",
        className
      )}
      {...props}
    >
      <span data-slot="kpi-label" className="tl-meta">
        {label}
      </span>
      <b
        data-slot="kpi-value"
        className="tl-display text-[24px] leading-[1.1] tabular-nums text-foreground sm:text-[28px] [overflow-wrap:anywhere]"
      >
        {value}
      </b>
      {delta && (
        <span
          data-slot="kpi-delta"
          className={cn(
            "font-tl-mono text-(length:--tl-text-xs) leading-(--tl-leading) font-medium tabular-nums",
            trend === "up" && "text-(--tl-success)",
            trend === "down" && "text-(--tl-danger-ink)",
            trend === "neutral" && "text-(--tl-ink-3)"
          )}
        >
          {delta}
        </span>
      )}
      {children}
    </Card>
  )
}

/** Joins KPI tiles along 0.5px translucent warm-charcoal hairlines without shadows. */
function KpiGroup({
  className,
  min = 180,
  style,
  ...props
}: React.ComponentProps<"div"> & {
  /** Minimum column width in px before wrapping. */
  min?: number
}) {
  return (
    <div
      data-slot="kpi-group"
      className={cn(
        "tl-frame grid w-full overflow-hidden",
        "grid-cols-[repeat(auto-fit,minmax(min(var(--kpi-min),100%),1fr))]",
        "[&>[data-slot=kpi]]:rounded-none [&>[data-slot=kpi]]:border-0 [&>[data-slot=kpi]]:shadow-none",
        "[&>[data-slot=kpi]]:border-t-(length:--tl-hair-w) [&>[data-slot=kpi]]:border-l-[0.5px] [&>[data-slot=kpi]]:border-(--tl-hair)",
        "[&>[data-slot=kpi]]:-mt-[0.5px] [&>[data-slot=kpi]]:-ml-[0.5px]",
        className
      )}
      style={{ ["--kpi-min" as string]: `${min}px`, ...style }}
      {...props}
    />
  )
}

export { Kpi, KpiGroup }
