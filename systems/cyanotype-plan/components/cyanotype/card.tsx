import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Card · Cyanotype Plan
 * Flat blueprint artboard surface (.hb-board): 6px radius (--hb-r-board), 1px schematic hairline, subtle
 * four-corner 6px registration ticks, zero drop shadow, and 20px measured padding (--hb-pad-node; 14px when size="sm").
 * Optional `chrome` renders the 28px flat title-block strip (.hb-chrome) with sheet code and revision metadata (zero traffic dots).
 * CardHeader divides with a 1px architectural hairline (.hb-rule); CardFooter anchors on a recessed well.
 */
function Card({
  className,
  size = "default",
  chrome,
  children,
  ...props
}: React.ComponentProps<"div"> & { size?: "default" | "sm"; chrome?: string | boolean }) {
  return (
    <div
      data-slot="card"
      data-size={size}
      className={cn(
        "hb-board group/card flex flex-col gap-(--hb-pad) overflow-hidden py-(--hb-pad) font-hb-sans text-[14px] leading-[22px] [--hb-pad:var(--hb-pad-node)] data-[size=sm]:[--hb-pad:14px] has-data-[slot=card-footer]:pb-0",
        chrome && "pt-0",
        className
      )}
      {...props}
    >
      {chrome && (
        <div data-slot="card-chrome" aria-hidden className="hb-chrome">
          <span>{typeof chrome === "string" ? chrome : "Sheet A-204"}</span>
          <span>ISO A1 · 1:50</span>
        </div>
      )}
      {children}
    </div>
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "hb-rule grid auto-rows-min items-start gap-[6px] px-(--hb-pad) pb-[14px] has-data-[slot=card-action]:grid-cols-[minmax(0,1fr)_auto] has-data-[slot=card-action]:gap-x-(--hb-gap-node)",
        className
      )}
      {...props}
    />
  )
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn("hb-display text-[18px] leading-[1.15] text-foreground group-data-[size=sm]/card:text-[15px]", className)}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-description" className={cn("font-hb-mono text-[11px] leading-[16px] text-muted-foreground", className)} {...props} />
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn("col-start-2 row-span-2 row-start-1 flex items-center gap-[8px] self-start justify-self-end", className)}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-content" className={cn("min-w-0 px-(--hb-pad)", className)} {...props} />
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "mt-auto flex items-center gap-(--hb-gap-tight) border-t-[0.5px] border-(--hb-hair) bg-(--hb-well)/75 px-(--hb-pad) py-[12px] font-hb-mono text-[11px] text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

/**
 * Panel: architectural blueprint sheet section (.hb-board) with 28px drafting grid; `dots` activates
 * the dual-tier 28px/140px major coordinate grid (.hb-grid-major).
 */
function Panel({ className, dots, children, ...props }: React.ComponentProps<"section"> & { dots?: boolean }) {
  return (
    <section
      data-slot="panel"
      data-dots={dots || undefined}
      className={cn("hb-board relative overflow-hidden", dots ? "hb-grid-major" : "hb-grid", className)}
      {...props}
    >
      <div className="relative">{children}</div>
    </section>
  )
}

export { Card, CardHeader, CardFooter, CardTitle, CardAction, CardDescription, CardContent, Panel }
