import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * TrendChip · Helve Foundry
 * 24px rounded-full .ha-pill tabular delta marker in IBM Plex Mono with crisp 1px semantic borders and archival
 * status tints (--ha-ok-bg / --ha-err-bg / --ha-tray). Pass `invert` when downward movement is favorable.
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
  const favorable = dir === "flat" ? null : (dir === "up") !== invert
  const glyph = dir === "up" ? "▲" : dir === "down" ? "▼" : "—"

  return (
    <span
      data-slot="trend-chip"
      data-direction={dir}
      data-favorable={favorable === null ? "neutral" : favorable ? "yes" : "no"}
      className={cn(
        "ha-pill ha-num inline-flex h-[24px] w-fit shrink-0 items-center gap-[5px] rounded-full border px-[10px] font-ha-mono text-[11px] leading-none font-semibold",
        favorable === true && "border-success/50 bg-(--ha-ok-bg) text-success",
        favorable === false && "border-destructive/50 bg-(--ha-err-bg) text-destructive",
        favorable === null && "border-(--ha-ink-line)/40 bg-(--ha-tray) text-(--ha-dim)",
        className
      )}
      {...props}
    >
      <span
        aria-hidden
        className={cn(
          "inline-block size-[5px] shrink-0 rounded-(--ha-ctl-r)",
          favorable === true && "bg-success",
          favorable === false && "bg-destructive",
          favorable === null && "bg-(--ha-dim)"
        )}
      />
      <span aria-hidden className="text-[9px] leading-none">{glyph}</span>
      <span className="sr-only">{dir === "up" ? "Up " : dir === "down" ? "Down " : "Flat "}</span>
      <span>{text}</span>
    </span>
  )
}

export { TrendChip, type TrendDirection }
