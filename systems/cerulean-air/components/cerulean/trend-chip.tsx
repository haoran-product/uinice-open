import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * TrendChip · Cerulean Air
 * Cerulean Air 24px full-pill status delta using soft status washes (--ca-up-tint / --ca-down-tint) and 12px tabular figures with crisp directional signs.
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
  const sign = dir === "up" ? "+" : dir === "down" ? "−" : "·"

  return (
    <span
      data-slot="trend-chip"
      data-direction={dir}
      className={cn(
        "inline-flex h-[24px] w-fit shrink-0 items-center gap-[4px] rounded-full px-[9px] text-[12px] leading-none font-normal whitespace-nowrap tabular-nums",
        good === true && "bg-(--ca-up-tint) text-(--ca-up)",
        good === false && "bg-(--ca-down-tint) text-(--ca-down)",
        good === null && "bg-(--ca-sunken) text-muted-foreground",
        className
      )}
      {...props}
    >
      <span aria-hidden className="text-[12px] leading-none">
        {sign}
      </span>
      <span className="sr-only">{dir === "up" ? "Up " : dir === "down" ? "Down " : "No change "}</span>
      {text}
    </span>
  )
}

export { TrendChip, type TrendDirection }
