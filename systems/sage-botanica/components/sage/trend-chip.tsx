import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * TrendChip · Sage Botanica
 * Measured 21px botanical pill (`h-[21px] rounded-[12px] px-[8px]`, from Sage Botanica's botanical spec rating capsules):
 * solid success sage fill for positive deltas, solid crimson fill for negative deltas, and sage-leaf wash for flat.
 * `invert` swaps good/bad polarity for metrics where down is better.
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
  const arrow = dir === "up" ? "▲" : dir === "down" ? "▼" : "–"

  return (
    <span
      data-slot="trend-chip"
      data-direction={dir}
      className={cn(
        "sb-pill inline-flex h-[21px] w-fit shrink-0 items-center gap-[4px] rounded-[12px] px-[8px] font-sb-display tabular-nums text-[12px] font-semibold leading-none whitespace-nowrap",
        good === true && "bg-success text-white",
        good === false && "bg-destructive text-white",
        good === null && "bg-(--sb-leaf) text-(--sb-leaf-ink)",
        className
      )}
      {...props}
    >
      <span aria-hidden className="text-[9px] leading-none">
        {arrow}
      </span>
      <span className="sr-only">{dir === "up" ? "Up " : dir === "down" ? "Down " : "No change "}</span>
      {text}
    </span>
  )
}

export { TrendChip, type TrendDirection }
