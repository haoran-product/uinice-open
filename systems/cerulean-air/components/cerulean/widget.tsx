import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Widget · Cerulean Air
 * Measured from Cerulean Air's dashboard telemetry cards: borderless 24px pure white container, 14px regular muted title on the left,
 * 32px 10px-rounded quiet actions (.ca-tile-btn) on the right, 22px horizontal padding, and hairline footer.
 */
function Widget({ className, ...props }: React.ComponentProps<"section">) {
  return (
    <section
      data-slot="widget"
      className={cn(
        "group/widget flex min-w-0 flex-col overflow-hidden rounded-[24px] bg-card text-[14px] text-card-foreground",
        className
      )}
      {...props}
    />
  )
}

function WidgetHeader({ className, bordered = false, ...props }: React.ComponentProps<"div"> & { bordered?: boolean }) {
  return (
    <div
      data-slot="widget-header"
      data-bordered={bordered || undefined}
      className={cn("flex min-h-[54px] flex-wrap items-center gap-x-[12px] gap-y-[8px] px-[22px] pt-[18px] pb-[10px] data-bordered:border-b data-bordered:border-border/70 data-bordered:pb-[14px]", className)}
      {...props}
    />
  )
}

function WidgetTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return (
    <h3
      data-slot="widget-title"
      className={cn(
        "flex min-w-0 items-center gap-[8px] font-ca-display text-[15px] leading-[1.35] font-normal text-muted-foreground [&_svg]:shrink-0 [&_svg]:stroke-[1.35] [&_svg:not([class*='size-'])]:size-[16px]",
        className
      )}
      {...props}
    />
  )
}

function WidgetDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="widget-description" className={cn("text-[12px] text-(--ca-muted-2)", className)} {...props} />
}

function WidgetAction({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="widget-action" className={cn("ml-auto flex items-center gap-[6px]", className)} {...props} />
}

function WidgetContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="widget-content" className={cn("min-w-0 flex-1 px-[22px] pb-[20px] group-has-data-bordered/widget:pt-[14px]", className)} {...props} />
}

function WidgetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="widget-footer"
      className={cn("flex items-center gap-[8px] border-t border-border/70 px-[22px] py-[14px] text-[12px] text-(--ca-muted-2)", className)}
      {...props}
    />
  )
}

export { Widget, WidgetHeader, WidgetTitle, WidgetDescription, WidgetAction, WidgetContent, WidgetFooter }
