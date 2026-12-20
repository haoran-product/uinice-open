import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * TrendChip · Riso Press
 * A solid square ink chip (pad 1/5, mono 8px +12%, tabular figures) with a cut triangle marker:
 * drum-4 pine when the move is good, drum-1 carmine when bad, a 1.5px line chip when flat.
 * <TrendChip value={12.4} />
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

  return (
    <span
      data-slot="trend-chip"
      data-direction={dir}
      className={cn(
        "dr-chip w-fit shrink-0 gap-[4px] tabular-nums",
        good === true && "bg-(--dr-spark) text-background",
        good === false && "bg-primary text-primary-foreground",
        good === null && "bg-transparent text-muted-foreground outline-[1.5px] -outline-offset-[1.5px] outline-current",
        className
      )}
      {...props}
    >
      <i
        aria-hidden
        className={cn(
          "size-[6px] shrink-0 bg-current",
          dir === "up" && "[clip-path:polygon(50%_0,100%_100%,0_100%)]",
          dir === "down" && "[clip-path:polygon(0_0,100%_0,50%_100%)]",
          dir === "flat" && "h-[2px]"
        )}
      />
      <span className="sr-only">{dir === "up" ? "Up " : dir === "down" ? "Down " : "No change "}</span>
      {text}
    </span>
  )
}

export { TrendChip, type TrendDirection }
