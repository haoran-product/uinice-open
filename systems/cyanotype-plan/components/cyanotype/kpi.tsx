import * as React from "react"

import { cn } from "@/lib/utils"
import { Card } from "@/components/cyanotype/card"

/**
 * KPI · Cyanotype Plan
 * Architectural telemetry readout on a flat 6px .hb-board artboard: sentence-case IBM Plex Mono .hb-coord label,
 * bold Space Grotesk tabular figure (.hb-num), and semantic channel delta line.
 * `trend` encodes good / bad direction: a clash count climbing is `trend="down"`.
 * `tone="gold"` switches the tile to the recessed Prussian blueprint datum plate (.hb-plate) with 28px cyan grid
 * and crisp drafting-white ink. Reserve it for at most two lead figures per workbench.
 * Usage: <Kpi label="Clearance pass" value="98.4%" delta="±1.5mm tolerance" trend="up"><Sparkline data={…} /></Kpi>
 * Several in one strip: <KpiGroup> (below).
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
  /** Short comparison text, e.g. "+12% vs last month". */
  delta?: React.ReactNode
  trend?: "up" | "down" | "neutral"
  /** "gold" = the Prussian blueprint hero plate (.hb-plate). */
  tone?: "card" | "gold"
}) {
  return (
    <Card
      data-slot="kpi"
      data-trend={trend}
      data-tone={tone}
      className={cn(
        "w-full gap-(--hb-gap-tight) p-(--hb-pad-node)",
        tone === "gold" && "hb-plate shadow-none",
        className
      )}
      {...props}
    >
      <span data-slot="kpi-label" className="hb-coord text-(--hb-ink-dim)">
        {label}
      </span>
      <b
        data-slot="kpi-value"
        className="hb-num hb-display text-[26px] leading-[1.08] sm:text-[32px] [overflow-wrap:anywhere]"
      >
        {value}
      </b>
      {delta && (
        <span
          data-slot="kpi-delta"
          className={cn(
            "hb-coord leading-[16px] normal-case",
            trend === "up" && "text-(--hb-success-ink)",
            trend === "down" && "text-(--hb-danger-ink)",
            trend === "neutral" && "text-(--hb-ink-dim)"
          )}
        >
          {delta}
        </span>
      )}
      {children && (
        <div data-slot="kpi-extra" className="mt-(--hb-gap-item)">
          {children}
        </div>
      )}
    </Card>
  )
}

/**
 * KpiGroup · several KPIs in one .hb-board drafting strip split by crisp 1px hairlines via grid gap
 * (no overlapping lines, no inset shadows, wraps cleanly).
 * Usage: <KpiGroup><Kpi label="Elevation datum" value="+18.40m" delta="±1.5mm" />…</KpiGroup>
 */
function KpiGroup({
  className,
  min = 176,
  style,
  ...props
}: React.ComponentProps<"div"> & {
  /** Smallest column width in px before the strip wraps. */
  min?: number
}) {
  return (
    <div
      role="group"
      data-slot="kpi-group"
      style={{ "--kpi-min": `${min}px`, ...style } as React.CSSProperties}
      className={cn(
        "hb-board grid grid-cols-[repeat(auto-fit,minmax(min(100%,var(--kpi-min)),1fr))] gap-px overflow-hidden bg-(--hb-hair)",
        "*:data-[slot=kpi]:rounded-none *:data-[slot=kpi]:border-0 *:data-[slot=kpi]:bg-card *:data-[slot=kpi]:bg-none *:data-[slot=kpi]:shadow-none",
        "*:data-[slot=kpi]:data-[tone=gold]:bg-(--hb-hero-bg)",
        className
      )}
      {...props}
    />
  )
}

export { Kpi, KpiGroup }
