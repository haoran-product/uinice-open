import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Widget · Citron Block
 * Dashboard neo-brutal panel (.cb-block): 2px solid black frame, 5px corners, 4px 4px shadow,
 * 52px header toolbar (optional 2px bottom rule), 20px content padding, and a 2px-ruled paper-alt DM Mono footer.
 */
function Widget({ className, ...props }: React.ComponentProps<"section">) {
  return (
    <section
      data-slot="widget"
      className={cn("cb-block group/widget flex min-w-0 flex-col overflow-hidden text-[14px] leading-[20px] font-medium", className)}
      {...props}
    />
  )
}

function WidgetHeader({ className, bordered = false, ...props }: React.ComponentProps<"div"> & { bordered?: boolean }) {
  return (
    <div
      data-slot="widget-header"
      data-bordered={bordered || undefined}
      className={cn("flex min-h-[52px] flex-wrap items-center gap-x-[12px] gap-y-[8px] px-[20px] py-[12px] data-bordered:border-b-2 data-bordered:border-border", className)}
      {...props}
    />
  )
}

function WidgetTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return (
    <h3
      data-slot="widget-title"
      className={cn(
        "flex min-w-0 items-center gap-[8px] text-[16px] leading-[24px] font-bold tracking-[-0.02em] text-foreground [&_svg]:shrink-0 [&_svg]:stroke-[2] [&_svg:not([class*='size-'])]:size-[18px]",
        className
      )}
      {...props}
    />
  )
}

function WidgetDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="widget-description" className={cn("text-[12px] leading-[16px] font-medium text-ink-dim", className)} {...props} />
}

function WidgetAction({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="widget-action" className={cn("ml-auto flex items-center gap-[8px]", className)} {...props} />
}

function WidgetContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="widget-content" className={cn("min-w-0 flex-1 px-[20px] pb-[20px] group-has-data-bordered/widget:pt-[16px]", className)} {...props} />
}

function WidgetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="widget-footer"
      className={cn("cb-mono-tag flex items-center gap-[10px] border-t-2 border-border bg-paper-alt px-[20px] py-[10px] text-ink-dim", className)}
      {...props}
    />
  )
}

export { Widget, WidgetHeader, WidgetTitle, WidgetDescription, WidgetAction, WidgetContent, WidgetFooter }
