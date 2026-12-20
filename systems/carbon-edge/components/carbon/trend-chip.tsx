import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * TrendChip · Carbon Edge
 * Measured IBM Carbon v11 24px pill delta tag (.ce-tag): Carbon Green tag for positive trends, Carbon Red tag for negative, Cool Gray for flat, paired with tabular mono figures.
 * `invert` swaps good/bad semantics for metrics where lower is better (refund rate, churn).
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
        "ce-tag ce-num inline-flex h-6 w-fit shrink-0 items-center gap-1 rounded-full border px-2.5 font-ce-mono text-[12px] leading-[16px] font-normal tracking-[0.32px] tabular-nums",
        good === true && "border-(--ce-success)/25 bg-(--ce-success-tag-bg) text-(--ce-success-tag-fg)",
        good === false && "border-(--ce-danger)/25 bg-(--ce-danger-tag-bg) text-(--ce-danger-tag-fg)",
        good === null && "border-(--ce-rule) bg-(--ce-tag-gray-bg) text-(--ce-tag-gray-fg)",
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
