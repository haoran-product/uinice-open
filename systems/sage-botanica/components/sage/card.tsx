import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Card · Sage Botanica
 * Flat botanical container measured from Sage Botanica: 14px corners, 19px padding, 14px inner rhythm, zero drop shadow.
 * tone="card" (default) sits in pure mist on a 1px vein edge; tone="leaf" fills sage wash (.sb-card-leaf) with no border;
 * tone="cut" applies the signature 41px bottom-left leaf swoop (.sb-leaf-cut); tone="clay" uses the warm terracotta-peach banner fill.
 * Panel renders an asymmetric 41px bottom-left leaf-cut section surface (.sb-leaf-cut) for hero and feature bands.
 */
function Card({
  className,
  size = "default",
  tone = "card",
  ...props
}: React.ComponentProps<"div"> & {
  size?: "default" | "sm"
  tone?: "card" | "leaf" | "cut" | "clay"
}) {
  return (
    <div
      data-slot="card"
      data-size={size}
      data-tone={tone}
      className={cn(
        "group/card relative flex flex-col gap-[14px] overflow-hidden rounded-[14px] border border-(--sb-vein) bg-card py-[19px] text-[14px] text-card-foreground [--sb-pad:19px] data-[size=sm]:gap-[10px] data-[size=sm]:py-[14px] data-[size=sm]:[--sb-pad:14px] data-[tone=leaf]:border-transparent data-[tone=leaf]:bg-(--sb-leaf) data-[tone=leaf]:text-(--sb-leaf-ink) data-[tone=cut]:rounded-bl-[41px] data-[tone=cut]:border-transparent data-[tone=cut]:bg-(--sb-leaf) data-[tone=cut]:text-(--sb-leaf-ink) data-[tone=clay]:border-transparent data-[tone=clay]:bg-(--sb-clay) data-[tone=clay]:text-(--sb-clay-ink) has-data-[slot=card-footer]:pb-0",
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
        "grid auto-rows-min items-start gap-[6px] px-(--sb-pad) has-data-[slot=card-action]:grid-cols-[1fr_auto]",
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
      className={cn("font-sb-display text-[16px] leading-[22px] font-semibold tracking-[-0.02em]", className)}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn("text-[12px] leading-[18px] text-(--sb-mist)", className)}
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
  return <div data-slot="card-content" className={cn("px-(--sb-pad)", className)} {...props} />
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn("flex items-center gap-[10px] border-t border-(--sb-vein) bg-(--sb-dew)/70 px-(--sb-pad) py-[12px]", className)}
      {...props}
    />
  )
}

/**
 * Panel · Sage Botanica
 * Hero/section surface with Sage Botanica's 41px bottom-left asymmetric leaf swoop (.sb-leaf-cut) and zero drop shadow.
 * `dots` is accepted for API parity and sets data-dots only.
 */
function Panel({ className, dots, children, ...props }: React.ComponentProps<"section"> & { dots?: boolean }) {
  return (
    <section
      data-slot="panel"
      data-dots={dots || undefined}
      className={cn("sb-leaf-cut relative overflow-hidden p-[19px] sm:p-[28px]", className)}
      {...props}
    >
      <div className="relative">{children}</div>
    </section>
  )
}

export { Card, CardHeader, CardFooter, CardTitle, CardAction, CardDescription, CardContent, Panel }
