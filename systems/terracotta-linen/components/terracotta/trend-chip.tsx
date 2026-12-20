import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * TrendChip · Terracotta Linen
 * 22px-tall 6px squircle delta tag: 0.5px paired semantic border + soft olive/crimson/linen
 * fill with JetBrains Mono tabular figures. `invert` flips sentiment when down is favourable.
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
        "tl-tag tl-editorial-caption inline-flex h-[22px] w-fit shrink-0 items-center gap-[4px] rounded-(--tl-r-tag) border-(length:--tl-hair-w) px-[7px] font-tl-mono text-(length:--tl-text-2xs) leading-none font-medium tabular-nums whitespace-nowrap shadow-none",
        good === true && "border-(--tl-success-border)/50 bg-(--tl-success-soft) text-(--tl-success)",
        good === false && "border-(--tl-danger-border)/50 bg-(--tl-danger-soft) text-(--tl-danger-ink)",
        good === null && "border-(--tl-hair-mid) bg-(--tl-linen) text-(--tl-ink-3)",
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
