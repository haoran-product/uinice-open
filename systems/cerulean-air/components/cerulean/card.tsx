import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Card · Cerulean Air
 * Borderless pure white 24px surface floating directly on the sky-mist canvas, calibrated to Cerulean Air: 20px vertical / 22px horizontal padding and 14px vertical rhythm, zero default border or shadow.
 * tone="atmos" switches to the 28px cerulean-to-teal atmospheric gradient panel (.ca-atmos); tone="bordered" adds a 1px sky border; tone="sunken" renders a 14px sky-mist inset block.
 * size="sm" tightens padding to 16px/18px and radius to 20px.
 */
function Card({
  className,
  size = "default",
  tone = "default",
  ...props
}: React.ComponentProps<"div"> & {
  size?: "default" | "sm"
  tone?: "default" | "bordered" | "atmos" | "sunken"
}) {
  return (
    <div
      data-slot="card"
      data-size={size}
      data-tone={tone}
      className={cn(
        "group/card relative flex flex-col gap-[14px] overflow-hidden rounded-[24px] bg-card py-[20px] text-[14px] text-card-foreground [--ca-px:22px] data-[size=sm]:gap-[10px] data-[size=sm]:rounded-[20px] data-[size=sm]:py-[16px] data-[size=sm]:[--ca-px:18px] has-data-[slot=card-footer]:pb-0",
        tone === "bordered" && "border border-border",
        tone === "atmos" && "ca-atmos rounded-[28px] py-[22px] [--ca-px:24px]",
        tone === "sunken" && "rounded-[14px] bg-(--ca-sunken) py-[14px] [--ca-px:16px]",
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
        "grid auto-rows-min items-center gap-x-[12px] gap-y-[6px] px-(--ca-px) has-data-[slot=card-action]:grid-cols-[1fr_auto]",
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
        "font-ca-display text-[18px] leading-[1.3] font-medium tracking-[-0.002em] group-data-[tone=atmos]/card:text-white",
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
      className={cn(
        "text-[13px] leading-[1.4] text-muted-foreground group-data-[tone=atmos]/card:text-white/80",
        className
      )}
      {...props}
    />
  )
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn("col-start-2 row-span-2 row-start-1 flex items-center gap-[4px] self-center justify-self-end", className)}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-content" className={cn("px-(--ca-px)", className)} {...props} />
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "flex items-center gap-[8px] border-t border-border/70 px-(--ca-px) py-[16px] group-data-[tone=atmos]/card:border-white/20",
        className
      )}
      {...props}
    />
  )
}

/**
 * Panel: full-width page section surface. Defaults to a transparent open region on the sky-mist canvas so 24px white cards breathe;
 * pass `className="ca-atmos"` for a 28px cerulean-to-teal hero telemetry frame. `dots` sets data-dots for API parity.
 */
function Panel({ className, dots, children, ...props }: React.ComponentProps<"section"> & { dots?: boolean }) {
  return (
    <section
      data-slot="panel"
      data-dots={dots || undefined}
      className={cn("relative flex flex-col gap-[20px] rounded-[28px]", className)}
      {...props}
    >
      {children}
    </section>
  )
}

export { Card, CardHeader, CardFooter, CardTitle, CardAction, CardDescription, CardContent, Panel }
