import * as React from "react"

import { cn } from "@/lib/utils"
import { Card } from "@/components/cerulean/card"

/**
 * KPI · Cerulean Air
 * Measured from Cerulean Air's 252×162px KPI Card: borderless white 24px surface, 20px/22px padding, 14px vertical rhythm.
 * 14px muted label at top, 36px Outfit Light numeral (.ca-num-md) with optional 13px baseline unit suffix, and a clean 12px delta paired with inline spark bars at the bottom.
 */
function Kpi({
  className,
  label,
  value,
  unit,
  delta,
  trend = "up",
  action,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  label: React.ReactNode
  value: React.ReactNode
  /** Optional unit label aligned to the numeral baseline, e.g. "users" or "this week". */
  unit?: React.ReactNode
  delta?: React.ReactNode
  trend?: "up" | "down" | "neutral"
  /** Optional card-corner quiet icon buttons (.ca-tile-btn). */
  action?: React.ReactNode
}) {
  return (
    <Card
      data-slot="kpi"
      data-trend={trend}
      className={cn("w-full justify-between gap-[14px] px-[22px] py-[20px]", className)}
      {...props}
    >
      <div className="flex min-h-[28px] items-center justify-between gap-[8px]">
        <span data-slot="kpi-label" className="text-[14px] leading-[1.35] font-normal text-muted-foreground">
          {label}
        </span>
        {action ? <div className="flex items-center gap-[4px]">{action}</div> : null}
      </div>
      <div className="flex items-baseline gap-[6px]">
        <b data-slot="kpi-value" className="ca-num-md text-foreground [overflow-wrap:anywhere]">
          {value}
        </b>
        {unit ? <span className="text-[13px] leading-[1.35] text-muted-foreground">{unit}</span> : null}
      </div>
      {(delta || children) && (
        <div className="flex items-end justify-between gap-[10px]">
          {delta ? (
            <span
              data-slot="kpi-delta"
              className={cn(
                "text-[12px] leading-[1.35] font-normal tabular-nums",
                trend === "up" && "text-(--ca-up)",
                trend === "down" && "text-(--ca-down)",
                trend === "neutral" && "text-muted-foreground"
              )}
            >
              {delta}
            </span>
          ) : (
            <span />
          )}
          {children ? (
            <div data-slot="kpi-extra" className="min-w-0 shrink-0">
              {children}
            </div>
          ) : null}
        </div>
      )}
    </Card>
  )
}

/**
 * KpiGroup · responsive grid of separate borderless 24px KPI cards with Cerulean Air's 16px gutter.
 */
function KpiGroup({
  className,
  min = 210,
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
      className={cn("grid grid-cols-[repeat(auto-fit,minmax(min(100%,var(--kpi-min)),1fr))] gap-[16px]", className)}
      {...props}
    />
  )
}

export { Kpi, KpiGroup }
