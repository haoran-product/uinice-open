import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * KPI · Riso Press
 * A stat set like a moment card: mono 9px +18% kicker with a 7px dot, Antonio numeral (40 → 56px) with a 2px blue ghost,
 * and the delta as a 24×2 lead-rule sub-stat. `tone="gold"` prints it reversed in an ink stat band with a 3px drum-1 top rule.
 * <KpiGroup><Kpi label="Prints run" value="1,204" delta="+12% this week" /></KpiGroup>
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
  const band = tone === "gold"
  return (
    <div
      data-slot="kpi"
      data-trend={trend}
      data-tone={tone}
      className={cn(
        band ? "dr-stat-band items-stretch px-[18px] py-[14px]" : "dr-sheet px-[18px] pt-[14px] pb-[18px]",
        "w-full min-w-0",
        className
      )}
      {...props}
    >
      <div className="flex min-w-0 flex-1 flex-col gap-[10px]">
        <span
          data-slot="kpi-label"
          className={cn("dr-kicker text-[9px]", band && "text-(--dr-ink-yellow)")}
        >
          {label}
        </span>
        <b
          data-slot="kpi-value"
          className="dr-display dr-ghost text-[40px] tabular-nums [overflow-wrap:anywhere] lg:text-[56px]"
        >
          {value}
        </b>
        {delta && (
          <span
            data-slot="kpi-delta"
            className={cn(
              "dr-lead-rule text-[10px]",
              trend === "down" && "text-(--dr-brand-text)",
              trend === "neutral" && "text-muted-foreground",
              band && "text-background/75"
            )}
          >
            {delta}
          </span>
        )}
        {children && (
          <div data-slot="kpi-extra" className="border-t border-current/40 pt-[10px]">
            {children}
          </div>
        )}
      </div>
    </div>
  )
}

function KpiGroup({
  className,
  min = 165,
  style,
  ...props
}: React.ComponentProps<"div"> & {
  min?: number
}) {
  return (
    <div
      role="group"
      data-slot="kpi-group"
      style={{ "--kpi-min": `${min}px`, ...style } as React.CSSProperties}
      className={cn(
        "dr-sheet grid grid-cols-[repeat(auto-fit,minmax(min(100%,var(--kpi-min)),1fr))] gap-px bg-foreground/40",
        "*:data-[tone=card]:border-t-0 *:data-[tone=card]:bg-card",
        className
      )}
      {...props}
    />
  )
}

export { Kpi, KpiGroup }
