import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * TrendChip · Cyanotype Plan
 * 23px blueprint telemetry key chip (.hb-key-chip, 6px radius --hb-r-node) in IBM Plex Mono with directional
 * triangle marker: solid semantic border for positive/negative shifts, dashed border for flat telemetry.
 * `invert` flips semantics for metrics where down is good (refund rate, churn).
 *   <TrendChip value={12} />  <TrendChip value={-0.4} />  <TrendChip value="$1.2k" direction="up" />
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
  const glyph = dir === "up" ? "▲" : dir === "down" ? "▼" : "—"

  return (
    <span
      data-slot="trend-chip"
      data-direction={dir}
      className={cn(
        "hb-key-chip hb-coord w-fit shrink-0 gap-[5px] border px-[8px]",
        good === true && "border-(--hb-success)/50 bg-(--hb-success-bg) text-(--hb-success-ink)",
        good === false && "border-(--hb-danger)/50 bg-(--hb-danger-bg) text-(--hb-danger-ink)",
        good === null && "border-dashed border-(--hb-dash) bg-(--hb-well) text-(--hb-ink-dim)",
        className
      )}
      {...props}
    >
      <span aria-hidden className="text-[8px] leading-none">
        {glyph}
      </span>
      <span className="sr-only">{dir === "up" ? "Up " : dir === "down" ? "Down " : "No change "}</span>
      {text}
    </span>
  )
}

export { TrendChip, type TrendDirection }
