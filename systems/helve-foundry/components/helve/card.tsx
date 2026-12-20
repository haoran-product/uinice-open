import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Card · Helve Foundry
 * Flat Swiss specimen sheet (.ha-specimen): 4px precision corner, 1px neutral hairline border (--ha-hair),
 * zero drop shadow, 20px padding (14px when size="sm"). Optional `ruled` elevates the top edge to --ha-ink-line.
 * CardTitle sets upright Archivo bold (17px, -0.025em); CardDescription sets calm 12px IBM Plex Mono .ha-meta copy.
 */
function Card({
  className,
  size = "default",
  ruled = false,
  ...props
}: React.ComponentProps<"div"> & { size?: "default" | "sm"; ruled?: boolean }) {
  return (
    <div
      data-slot="card"
      data-size={size}
      data-ruled={ruled || undefined}
      className={cn(
        "ha-card-sheet ha-specimen group/card flex flex-col overflow-hidden rounded-(--ha-card-r) border border-(--ha-hair) bg-card font-ha-sans text-[14px] leading-[1.5] text-card-foreground shadow-none gap-(--ha-pad) py-(--ha-pad) [--ha-pad:20px] data-[size=sm]:[--ha-pad:14px] has-data-[slot=card-footer]:pb-0",
        ruled && "border-t-(--ha-ink-line)",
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
        "grid auto-rows-min items-start gap-[6px] px-(--ha-pad) has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-action]:gap-x-[16px]",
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
      className={cn(
        "font-ha-display text-[17px] leading-[1.2] font-bold tracking-[-0.025em] text-foreground group-data-[size=sm]/card:text-[15px]",
        className
      )}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn("ha-meta text-muted-foreground", className)}
      {...props}
    />
  )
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
  return <div data-slot="card-content" className={cn("min-w-0 px-(--ha-pad)", className)} {...props} />
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "mt-auto flex items-center justify-between gap-[10px] border-t border-(--ha-hair) bg-(--ha-tray)/65 px-(--ha-pad) py-[12px] text-[13px] text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

/**
 * Panel: architectural flat Swiss specimen container framed by 1px hairline border (4px corner, zero shadow).
 * `dots` applies the crisp 10px horizontal .ha-ruler metric tick strip along the top edge.
 */
function Panel({ className, dots, children, ...props }: React.ComponentProps<"section"> & { dots?: boolean }) {
  return (
    <section
      data-slot="panel"
      data-dots={dots || undefined}
      className={cn("ha-specimen relative overflow-hidden", className)}
      {...props}
    >
      {dots ? <div aria-hidden="true" className="ha-ruler h-[5px] w-full ha-foundry-rule" /> : null}
      <div className="relative">{children}</div>
    </section>
  )
}

export { Card, CardHeader, CardFooter, CardTitle, CardAction, CardDescription, CardContent, Panel }
