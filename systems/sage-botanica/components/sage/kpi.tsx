import * as React from "react"

import { cn } from "@/lib/utils"
import { Card } from "@/components/sage/card"

/**
 * KPI · Sage Botanica
 * Botanical metric tile measured from Sage Botanica: 12px uppercase kicker label (.sb-kicker), Outfit tabular figure (26px / 31px), and semantic delta.
 * Default sits in tonal sage wash (14px corners, zero shadow). `tone="gold"` renders Sage Botanica's signature deep sage canopy tile
 * (.sb-canopy-tile) with a 41px bottom-left leaf swoop and decorative right scoop bay — use on one or two lead metrics.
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
  /** "gold" = the hero leaf-cut canopy tile. */
  tone?: "card" | "gold"
}) {
  const isHero = tone === "gold"
  return (
    <Card
      data-slot="kpi"
      data-trend={trend}
      data-tone={tone}
      className={cn(
        "relative w-full gap-[6px] p-[19px]",
        isHero
          ? "sb-canopy-tile rounded-bl-[41px] border-0 bg-(--sb-canopy-bg) text-(--sb-canopy-fg)"
          : "border-transparent bg-(--sb-leaf) text-(--sb-leaf-ink)",
        className
      )}
      {...props}
    >
      {isHero && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 bottom-0 w-[44px] rounded-l-[82px] bg-(--sb-canopy-scoop)/75"
        />
      )}
      <span data-slot="kpi-label" className={cn("sb-kicker relative", isHero && "text-(--sb-canopy-muted)")}>
        {label}
      </span>
      <b
        data-slot="kpi-value"
        className="relative font-sb-display text-[22px] leading-[28px] font-semibold tracking-[-0.02em] tabular-nums [overflow-wrap:anywhere] sm:text-[26px] sm:leading-[31px]"
      >
        {value}
      </b>
      {delta && (
        <span
          data-slot="kpi-delta"
          className={cn(
            "relative text-[12px] leading-none font-semibold",
            isHero && "text-(--sb-canopy-muted)",
            !isHero && trend === "up" && "text-(--sb-brand-text)",
            !isHero && trend === "down" && "text-destructive",
            !isHero && trend === "neutral" && "text-(--sb-mist)"
          )}
        >
          {delta}
        </span>
      )}
      {children && (
        <div data-slot="kpi-extra" className="relative mt-[8px]">
          {children}
        </div>
      )}
    </Card>
  )
}

/**
 * KpiGroup · Sage Botanica Overview-style open metric strip: groups KPIs on a single 14px mist-white surface split by 1px vein hairlines.
 */
function KpiGroup({
  className,
  min = 164,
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
      style={{ "--sb-kpi-min": `${min}px`, ...style } as React.CSSProperties}
      className={cn(
        "grid grid-cols-[repeat(auto-fit,minmax(min(100%,var(--sb-kpi-min)),1fr))] overflow-hidden rounded-[14px] rounded-bl-[28px] border border-(--sb-vein) bg-card",
        "*:data-[slot=kpi]:rounded-none *:data-[slot=kpi]:border-0 *:data-[slot=kpi]:bg-transparent *:data-[slot=kpi]:shadow-[-1px_0_0_var(--sb-vein),0_-1px_0_var(--sb-vein)]",
        className
      )}
      {...props}
    />
  )
}

export { Kpi, KpiGroup }
