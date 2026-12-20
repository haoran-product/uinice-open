import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Card · Citron Block
 * Neo-brutal block container (.cb-block): 2px solid black border, 5px corners, hard 4px 4px black shadow,
 * 24px internal padding and 24px vertical section rhythm (16px on size="sm"). Optional `tone="citron"` turns
 * the card into a flat citron hero slab (.cb-slab). Footer locks flush to the bottom with a 2px black rule.
 */
function Card({
  className,
  size = "default",
  tone = "default",
  ...props
}: React.ComponentProps<"div"> & { size?: "default" | "sm"; tone?: "default" | "citron" }) {
  return (
    <div
      data-slot="card"
      data-size={size}
      data-tone={tone}
      className={cn(
        tone === "citron" ? "cb-slab" : "cb-block",
        "group/card flex flex-col gap-[24px] overflow-hidden py-(--cb-pad) text-[14px] leading-[20px] font-medium data-[size=sm]:gap-[16px] data-[size=sm]:py-(--cb-pad-sm) has-data-[slot=card-footer]:pb-0",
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
        "grid auto-rows-min items-start gap-[6px] px-(--cb-pad) group-data-[size=sm]/card:px-(--cb-pad-sm) has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-action]:gap-x-[16px]",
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
      className={cn("text-[20px] leading-[28px] font-bold tracking-[-0.02em] group-data-[size=sm]/card:text-[16px] group-data-[size=sm]/card:leading-[22px]", className)}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn("text-[14px] leading-[20px] font-medium text-ink-dim", className)}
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
  return (
    <div
      data-slot="card-content"
      className={cn("px-(--cb-pad) group-data-[size=sm]/card:px-(--cb-pad-sm)", className)}
      {...props}
    />
  )
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "mt-auto flex items-center gap-[12px] border-t-2 border-border bg-paper-alt px-(--cb-pad) py-[14px] group-data-[size=sm]/card:px-(--cb-pad-sm) group-data-[tone=citron]/card:bg-primary",
        className
      )}
      {...props}
    />
  )
}

/**
 * Panel: large 2px black-framed page section block (.cb-block) on cream/olive paper.
 * `dots` sets data-dots for optional consumer hooks without adding soft textures.
 */
function Panel({ className, dots, children, ...props }: React.ComponentProps<"section"> & { dots?: boolean }) {
  return (
    <section
      data-slot="panel"
      data-dots={dots || undefined}
      className={cn("cb-block relative overflow-hidden bg-paper", className)}
      {...props}
    >
      <div className="relative">{children}</div>
    </section>
  )
}

export { Card, CardHeader, CardFooter, CardTitle, CardAction, CardDescription, CardContent, Panel }
