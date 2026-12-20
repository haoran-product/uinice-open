import * as React from "react"

import { cn } from "@/lib/utils"
import { Card } from "@/components/citron/card"

/**
 * KPI · Citron Block
 * Neo-brutal metric block: .cb-kicker label, 30px/36px DM Sans ExtraBold tabular value (.cb-figure),
 * bold semantic delta. `tone="gold"` switches the block to a flat citron hero slab (.cb-slab) with pure black ink.
 * KpiGroup joins multiple KPIs inside one 2px-framed .cb-block divided by 2px solid black grid rules.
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
  return (
    <Card
      data-slot="kpi"
      data-trend={trend}
      data-tone={tone}
      tone={tone === "gold" ? "citron" : "default"}
      className={cn("w-full gap-[6px] p-[20px]", className)}
      {...props}
    >
      <span data-slot="kpi-label" className="cb-kicker text-ink-dim">
        {label}
      </span>
      <b data-slot="kpi-value" className="cb-figure text-[28px] leading-[34px] font-extrabold tracking-[-0.03em] sm:text-[32px] sm:leading-[38px] [overflow-wrap:anywhere]">
        {value}
      </b>
      {delta && (
        <span
          data-slot="kpi-delta"
          className={cn(
            "text-[12px] leading-[16px] font-bold",
            trend === "up" && "text-ok",
            trend === "down" && "text-destructive",
            trend === "neutral" && "text-ink-dim"
          )}
        >
          {delta}
        </span>
      )}
      {children && (
        <div data-slot="kpi-extra" className="mt-[8px]">
          {children}
        </div>
      )}
    </Card>
  )
}

function KpiGroup({
  className,
  min = 176,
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
        "cb-block grid grid-cols-[repeat(auto-fit,minmax(min(100%,var(--kpi-min)),1fr))] overflow-hidden",
        "*:data-[slot=kpi]:rounded-none *:data-[slot=kpi]:border-0 *:data-[slot=kpi]:shadow-[-2px_0_0_var(--border),0_-2px_0_var(--border)]",
        className
      )}
      {...props}
    />
  )
}

export { Kpi, KpiGroup }
