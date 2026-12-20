import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Card · Carbon Edge
 * Carbon v11 flat 0px architectural Tile (.ce-tile-raised) with zero drop shadows, 1px structural border, and 16px measured internal padding (sm 12px).
 * Panel renders a stepped .ce-tile surface with a 1px architectural rule instead of rounded SaaS chrome.
 */
function Card({ className, size = "default", ...props }: React.ComponentProps<"div"> & { size?: "default" | "sm" }) {
  return (
    <div
      data-slot="card"
      data-size={size}
      className={cn(
        "ce-tile-raised group/card flex flex-col gap-(--tile-gap) overflow-hidden py-(--tile-pad) text-[14px] leading-[20px] tracking-[0.16px] [--tile-gap:12px] [--tile-pad:16px] data-[size=sm]:[--tile-gap:8px] data-[size=sm]:[--tile-pad:12px] has-data-[slot=card-footer]:pb-0",
        className
      )}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "grid auto-rows-min items-start gap-1 px-(--tile-pad) has-data-[slot=card-action]:grid-cols-[1fr_auto]",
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
      className={cn("text-[16px] leading-[22px] font-semibold tracking-normal text-foreground", className)}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn("ce-label text-(--ce-ink-secondary)", className)}
      {...props}
    />
  )
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn("col-start-2 row-span-2 row-start-1 flex items-center gap-2 self-start justify-self-end", className)}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-content" className={cn("px-(--tile-pad)", className)} {...props} />
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "flex items-center gap-2 border-t border-(--ce-rule) bg-(--ce-layer-01) px-(--tile-pad) py-3",
        className
      )}
      {...props}
    />
  )
}

/**
 * Panel: full-width flat 0px Carbon architectural layer (.ce-tile) with 1px structural framing.
 * `dots` is preserved for API parity as a data attribute only.
 */
function Panel({ className, dots, children, ...props }: React.ComponentProps<"section"> & { dots?: boolean }) {
  return (
    <section
      data-slot="panel"
      data-dots={dots || undefined}
      className={cn("ce-tile relative overflow-hidden border border-(--ce-rule)", className)}
      {...props}
    >
      <div className="relative">{children}</div>
    </section>
  )
}

export { Card, CardHeader, CardFooter, CardTitle, CardAction, CardDescription, CardContent, Panel }
