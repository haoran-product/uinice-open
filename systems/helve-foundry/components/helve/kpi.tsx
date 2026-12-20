import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * KPI · Helve Foundry
 * Flat pure-card Swiss specimen metric tile (.ha-callout-plate): 1px neutral hairline border, calm mono label,
 * 30px Archivo bold tabular numeral, and text-only mono delta. All KPI cards remain on the clean `--card` surface
 * (zero gaudy solid-filled stat blocks); `tone="gold"` adds a sharp cadmium specimen index notch (`--primary`).
 * `KpiGroup` arranges tiles in a flush 1px hairline .ha-grid-cells strip.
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
  delta?: React.ReactNode
  trend?: "up" | "down" | "neutral"
  tone?: "card" | "gold"
}) {
  const focal = tone === "gold"
  return (
    <div
      data-slot="kpi"
      data-trend={trend}
      data-tone={tone}
      className={cn(
        "ha-callout-plate flex w-full min-w-0 flex-col gap-[8px] p-[18px]",
        focal && "border-(--ha-ink-line)",
        className
      )}
      {...props}
    >
      <div className="flex items-center justify-between gap-[8px]">
        <span data-slot="kpi-label" className="ha-meta text-muted-foreground">
          {label}
        </span>
        {focal ? (
          <span aria-hidden className="inline-block h-[4px] w-[14px] shrink-0 rounded-[1px] bg-primary" />
        ) : null}
      </div>
      <b data-slot="kpi-value" className="ha-display ha-num text-[26px] leading-[1.08] text-foreground sm:text-[30px] [overflow-wrap:anywhere]">
        {value}
      </b>
      {delta && (
        <span
          data-slot="kpi-delta"
          className={cn(
            "ha-num font-ha-mono text-[12px] leading-none font-medium",
            trend === "up" && "text-success",
            trend === "down" && "text-destructive",
            trend === "neutral" && "text-muted-foreground"
          )}
        >
          {delta}
        </span>
      )}
      {children && (
        <div data-slot="kpi-extra" className="mt-[6px] border-t border-(--ha-hair) pt-[10px]">
          {children}
        </div>
      )}
    </div>
  )
}

function KpiGroup({
  className,
  min = 176,
  style,
  ...props
}: React.ComponentProps<"div"> & { min?: number }) {
  return (
    <div
      role="group"
      data-slot="kpi-group"
      style={{ "--kpi-min": `${min}px`, ...style } as React.CSSProperties}
      className={cn(
        "ha-grid-cells grid-cols-[repeat(auto-fit,minmax(min(100%,var(--kpi-min)),1fr))]",
        "*:data-[slot=kpi]:rounded-none *:data-[slot=kpi]:border-0",
        className
      )}
      {...props}
    />
  )
}

export { Kpi, KpiGroup }
