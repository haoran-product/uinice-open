import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * KPI · Helios HUD
 * Relic 270×140 telemetry readout tile: 1.5px frame with corner brackets (.hh-brackets, or .hh-gold when tone="gold"),
 * 20px Relic tile padding (--hh-pad-tile), 10.5px mono uppercase label paired with a 7px square status dot (.hh-dot),
 * 36px (text-hh-metric) tabular Chakra Petch readout, and a 1px hairline delta footer.
 * KpiGroup joins multiple tiles into a single hairline-divided bracketed matrix.
 * Usage: <Kpi label="TRANSFER BITRATE" value="4.82" delta="Δ +18%" trend="up" tone="gold" />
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
  const dotTone =
    trend === "down"
      ? "text-destructive"
      : trend === "neutral"
        ? "text-cyan"
        : tone === "gold"
          ? "text-primary"
          : "text-success"

  return (
    <div
      data-slot="kpi"
      data-trend={trend}
      data-tone={tone}
      className={cn(
        "hh-brackets relative flex min-h-[140px] w-full min-w-0 flex-col justify-between gap-(--hh-gap-chip) rounded-none border-(length:--hh-frame) border-(--hh-sheet-line) bg-card p-(--hh-pad-tile) text-card-foreground",
        tone === "gold" && "hh-gold border-(--hh-clay-line) bg-(--hh-clay-bg)",
        className
      )}
      {...props}
    >
      <div className="flex items-center gap-(--hh-gap-led)">
        <i aria-hidden className={cn("hh-dot", dotTone)} />
        <span
          data-slot="kpi-label"
          className="min-w-0 flex-1 truncate font-hh-mono text-hh-label font-semibold tracking-[0.06em] uppercase text-muted-foreground"
        >
          {label}
        </span>
      </div>

      <b
        data-slot="kpi-value"
        className="font-hh-display text-hh-metric leading-none font-bold tracking-[-0.02em] text-foreground tabular-nums [overflow-wrap:anywhere]"
      >
        {value}
      </b>

      {children && <div data-slot="kpi-extra">{children}</div>}

      {delta && (
        <div className="mt-auto flex items-center justify-between gap-(--hh-gap-led) border-t-(length:--hh-hair) border-border pt-(--hh-gap-led)">
          <span
            data-slot="kpi-delta"
            className={cn(
              "font-hh-mono text-hh-label font-semibold tracking-[0.06em] uppercase tabular-nums",
              trend === "up" && "text-success",
              trend === "down" && "text-destructive",
              trend === "neutral" && "text-cyan"
            )}
          >
            {delta}
          </span>
        </div>
      )}
    </div>
  )
}

function KpiGroup({
  className,
  min = 240,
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
        "hh-brackets grid grid-cols-[repeat(auto-fit,minmax(min(100%,var(--kpi-min)),1fr))] overflow-hidden rounded-none border-(length:--hh-frame) border-(--hh-sheet-line) bg-card",
        "*:data-[slot=kpi]:[clip-path:none] *:data-[slot=kpi]:border-0 *:data-[slot=kpi]:bg-transparent *:data-[slot=kpi]:bg-none *:data-[slot=kpi]:shadow-[-1px_0_0_var(--border),0_-1px_0_var(--border)]",
        className
      )}
      {...props}
    />
  )
}

export { Kpi, KpiGroup }
