/**
 * TrendChip · Linen Echo
 * 20px full-pill tabular directional chip using crisp arrow glyphs and restrained tint washes
 * (zero colored status dots).
 */

import * as React from "react"
import { ArrowDownRightIcon, ArrowUpRightIcon, MinusIcon } from "lucide-react"

import { cn } from "@/lib/utils"

type TrendDirection = "up" | "down" | "neutral"

function TrendChip({
  className,
  value,
  direction,
  trend,
  children,
  ...props
}: React.ComponentProps<"span"> & {
  value?: number | string
  direction?: TrendDirection
  trend?: TrendDirection
}) {
  const dir: TrendDirection =
    direction ??
    trend ??
    (typeof value === "number" ? (value > 0 ? "up" : value < 0 ? "down" : "neutral") : "neutral")

  const display =
    children ??
    (typeof value === "number" ? `${value > 0 ? "+" : ""}${value}%` : value ?? "0%")

  return (
    <span
      data-slot="trend-chip"
      data-direction={dir}
      className={cn(
        "le-figure inline-flex h-[20px] shrink-0 items-center gap-[3px] rounded-full px-[7px] font-le-mono text-[11px] leading-[16px] font-normal tracking-[0.025px]",
        dir === "up" && "bg-(--le-ok-tint) text-(--le-ok)",
        dir === "down" && "bg-(--le-bad-tint) text-(--le-bad)",
        dir === "neutral" && "bg-(--le-wash) text-(--le-muted)",
        className
      )}
      {...props}
    >
      {dir === "up" ? (
        <ArrowUpRightIcon className="size-[11px]" />
      ) : dir === "down" ? (
        <ArrowDownRightIcon className="size-[11px]" />
      ) : (
        <MinusIcon className="size-[11px]" />
      )}
      <span>{display}</span>
    </span>
  )
}

export { TrendChip, type TrendDirection }
