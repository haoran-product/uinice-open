import * as React from "react"

import { cn } from "@/lib/utils"
import { Card } from "@/components/carbon/card"

/**
 * KPI · Carbon Edge
 * Measured IBM Carbon v11 metric Tile: 0px sharp neutral layer surface with 1px structural border, 16px internal padding, 12px mono code-01 label, 32px/40px IBM Plex Light tabular figure (.ce-display .ce-num), and semantic Carbon delta.
 * All metric tiles remain on calm stepped neutral surfaces (zero full-bleed tinted fills); `tone="gold"` applies IBM Blue focal ink to the primary figure.
 * Usage: <Kpi label="Net cleared volume" value="$48.6M" delta="+6.4% vs prior window" trend="up"><Sparkline data={…} /></Kpi>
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
  /** Short comparison text, e.g. "+6.4% vs prior window". */
  delta?: React.ReactNode
  trend?: "up" | "down" | "neutral"
  /** "gold" highlights the lead metric value in IBM Blue on the neutral layered tile. */
  tone?: "card" | "gold"
}) {
  return (
    <Card
      data-slot="kpi"
      data-trend={trend}
      data-tone={tone}
      className={cn(
        "ce-tile w-full gap-2 border border-(--ce-rule) p-4",
        className
      )}
      {...props}
    >
      <span data-slot="kpi-label" className="ce-meta text-(--ce-ink-secondary)">
        {label}
      </span>
      <b
        data-slot="kpi-value"
        className={cn(
          "ce-display ce-num text-[28px] leading-[36px] [overflow-wrap:anywhere] sm:text-[32px] sm:leading-[40px]",
          tone === "gold" ? "text-(--ce-brand-text)" : "text-foreground"
        )}
      >
        {value}
      </b>
      {delta && (
        <span
          data-slot="kpi-delta"
          className={cn(
            "ce-label font-normal",
            trend === "up" && "text-(--ce-success)",
            trend === "down" && "text-destructive",
            trend === "neutral" && "text-(--ce-ink-helper)"
          )}
        >
          {delta}
        </span>
      )}
      {children && (
        <div data-slot="kpi-extra" className="mt-2">
          {children}
        </div>
      )}
    </Card>
  )
}

/**
 * KpiGroup · architectural strip of Carbon metric tiles split by 1px hairline dividers.
 * Usage: <KpiGroup><Kpi label="Net cleared volume" value="$48.6M" delta="+6.4%" />…</KpiGroup>
 */
function KpiGroup({
  className,
  min = 180,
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
        "ce-tile grid grid-cols-[repeat(auto-fit,minmax(min(100%,var(--kpi-min)),1fr))] overflow-hidden border border-(--ce-rule)",
        "*:data-[slot=kpi]:border-0 *:data-[slot=kpi]:bg-transparent *:data-[slot=kpi]:shadow-[-1px_0_0_var(--ce-rule),0_-1px_0_var(--ce-rule)]",
        className
      )}
      {...props}
    />
  )
}

export { Kpi, KpiGroup }
