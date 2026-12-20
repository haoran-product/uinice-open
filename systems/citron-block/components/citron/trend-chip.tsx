import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * TrendChip · Citron Block
 * 2px black-bordered 5px-radius directional stamp (.cb-badge): solid semantic fill (green up, coral red with black
 * ink down, paper-alt flat) and bold tabular DM Mono figure. `invert` swaps meaning when down is good.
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
        "cb-badge cb-figure min-h-[22px] w-fit shrink-0 gap-[4px] px-[8px] py-[2px] font-cb-mono text-[11px] leading-[16px] font-bold shadow-cb-tight",
        good === true && "bg-(--cb-ok-fill) text-ok",
        good === false && "bg-(--cb-err-fill) text-black",
        good === null && "bg-paper-alt text-foreground",
        className
      )}
      {...props}
    >
      <span aria-hidden className="text-[10px] leading-none">
        {arrow}
      </span>
      <span className="sr-only">{dir === "up" ? "Up " : dir === "down" ? "Down " : "No change "}</span>
      {text}
    </span>
  )
}

export { TrendChip, type TrendDirection }
