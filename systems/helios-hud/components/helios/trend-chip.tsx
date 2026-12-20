import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * TrendChip · Helios HUD
 * Delta readout tag: a 20px (--hh-ctl-xs) square-cornered strip with a status-coloured full hairline frame and subtle wash.
 * Reads as mono "Δ+ 18%"; the Δ glyph sits in its own cell, split from the value by a 1px rule.
 * Good moves rim emerald, bad moves rim crimson (`invert` flips which way is good), flat rims cyan.
 * Number values auto-pick the direction from their sign and print the absolute value with a % unit.
 * Usage: <TrendChip value={18} /> · <TrendChip value="-1.8 dB" direction="down" invert />
 */
type TrendDirection = "up" | "down" | "flat"

function TrendChip({
  className,
  value,
  direction,
  invert = false,
  ...props
}: Omit<React.ComponentProps<"span">, "children"> & {
  value: number | string
  direction?: TrendDirection
  invert?: boolean
}) {
  const dir: TrendDirection =
    direction ?? (typeof value === "number" ? (value > 0 ? "up" : value < 0 ? "down" : "flat") : "flat")
  const text = typeof value === "number" ? `${Math.abs(value)}%` : value
  const good = dir === "flat" ? null : (dir === "up") !== invert
  const arrow = dir === "up" ? "Δ+" : dir === "down" ? "Δ-" : "Δ"

  return (
    <span
      data-slot="trend-chip"
      data-direction={dir}
      data-good={good === null ? "flat" : good ? "yes" : "no"}
      className={cn(
        "inline-flex h-(--hh-ctl-xs) w-fit shrink-0 items-stretch rounded-none border-(length:--hh-hair) border-border bg-transparent font-hh-mono text-hh-label font-semibold tracking-[0.06em] tabular-nums uppercase whitespace-nowrap",
        "data-[good=yes]:border-success/60 data-[good=yes]:bg-(--hh-success-soft)/45 data-[good=yes]:text-success",
        "data-[good=no]:border-destructive/60 data-[good=no]:bg-(--hh-danger-soft)/45 data-[good=no]:text-destructive",
        "data-[good=flat]:border-cyan/60 data-[good=flat]:bg-cyan-soft/45 data-[good=flat]:text-cyan",
        className
      )}
      {...props}
    >
      <span aria-hidden className="flex items-center border-r border-border px-(--hh-gap-led) text-hh-meta leading-none">
        {arrow}
      </span>
      <span className="sr-only">{dir === "up" ? "Up " : dir === "down" ? "Down " : "No change "}</span>
      <span className="flex items-center px-(--hh-gap-led) leading-none text-foreground">{text}</span>
    </span>
  )
}

export { TrendChip, type TrendDirection }
