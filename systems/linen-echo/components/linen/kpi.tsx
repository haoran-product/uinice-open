/**
 * Kpi · Linen Echo
 * 16px optical-ring studio metric card (.le-ring-card) pairing Schibsted Grotesk 28px/36px
 * regular tabular figures (-0.21px tracking) with 12px Inter labels and directional TrendChip.
 */

import * as React from "react"

import { TrendChip, type TrendDirection } from "@/components/linen/trend-chip"
import { cn } from "@/lib/utils"

function Kpi({
  className,
  label,
  value,
  delta,
  trend = "neutral",
  tone = "card",
  note,
  ...props
}: React.ComponentProps<"div"> & {
  label: React.ReactNode
  value: React.ReactNode
  delta?: number | string
  trend?: TrendDirection
  tone?: "card" | "rail" | "soft" | "azure"
  note?: React.ReactNode
}) {
  return (
    <div
      data-slot="kpi"
      data-tone={tone}
      className={cn(
        "flex flex-col gap-[8px] rounded-[16px] p-[16px] font-le-sans",
        tone === "card" && "le-ring-card",
        tone === "rail" && "border border-(--le-hair) bg-(--le-rail)",
        tone === "soft" && "border border-(--le-hair) bg-(--le-rail)",
        tone === "azure" && "border border-(--le-info)/20 bg-(--le-info-tint)",
        className
      )}
      {...props}
    >
      <div className="flex items-center justify-between gap-[8px]">
        <span className="text-[12px] leading-[16px] font-medium tracking-[0.03px] text-(--le-muted)">
          {label}
        </span>
        {delta !== undefined && <TrendChip value={delta} direction={trend} />}
      </div>
      <div className="le-figure font-le-display text-[28px] leading-[36px] font-normal tracking-[-0.21px] text-foreground">
        {value}
      </div>
      {note && <div className="text-[12px] leading-[16px] text-(--le-faint)">{note}</div>}
    </div>
  )
}

function KpiGroup({
  className,
  min = 200,
  style,
  ...props
}: React.ComponentProps<"div"> & { min?: number }) {
  return (
    <div
      data-slot="kpi-group"
      style={{ gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))`, ...style }}
      className={cn("grid gap-[12px]", className)}
      {...props}
    />
  )
}

export { Kpi, KpiGroup }
