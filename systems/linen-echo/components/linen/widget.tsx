/**
 * Widget · Linen Echo
 * 16px studio module container (.le-ring-card) with Schibsted Grotesk header typography,
 * optional 7.5% hairline header/footer dividers, and clean 4px-grid internal rhythm.
 */

import * as React from "react"

import { cn } from "@/lib/utils"

function Widget({ className, ...props }: React.ComponentProps<"section">) {
  return (
    <section
      data-slot="widget"
      className={cn("le-widget-card", className)}
      {...props}
    />
  )
}

function WidgetHeader({
  className,
  bordered = false,
  ...props
}: React.ComponentProps<"div"> & { bordered?: boolean }) {
  return (
    <div
      data-slot="widget-header"
      className={cn(
        "flex items-start justify-between gap-[12px]",
        bordered && "border-b border-(--le-hair) pb-[12px]",
        className
      )}
      {...props}
    />
  )
}

function WidgetTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return (
    <h3
      data-slot="widget-title"
      className={cn("le-display-sub text-[17px] leading-[22px] text-foreground", className)}
      {...props}
    />
  )
}

function WidgetDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="widget-description"
      className={cn("mt-[2px] text-[13px] leading-[18px] text-(--le-muted)", className)}
      {...props}
    />
  )
}

function WidgetAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="widget-action" className={cn("flex shrink-0 items-center gap-[6px]", className)} {...props} />
  )
}

function WidgetContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="widget-content" className={cn("flex-1", className)} {...props} />
}

function WidgetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="widget-footer"
      className={cn("le-widget-foot", className)}
      {...props}
    />
  )
}

export {
  Widget,
  WidgetHeader,
  WidgetTitle,
  WidgetDescription,
  WidgetAction,
  WidgetContent,
  WidgetFooter,
}
