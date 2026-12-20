import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Widget · Terracotta Linen
 * Flat 10px-radius 0.5px-hairline dashboard container (`.tl-frame`) for inline app panels:
 * 52px header bar (with optional 0.5px bottom rule), 24px content padding, and a 41px warm-linen footer strip.
 *   <Widget><WidgetHeader bordered><WidgetTitle>Revenue</WidgetTitle><WidgetAction><Segment size="sm" …/></WidgetAction></WidgetHeader>
 *     <WidgetContent><AreaChart … /></WidgetContent><WidgetFooter>Updated 2 min ago</WidgetFooter></Widget>
 */
function Widget({ className, ...props }: React.ComponentProps<"section">) {
  return (
    <section
      data-slot="widget"
      className={cn("tl-frame group/widget flex min-w-0 flex-col overflow-hidden text-(length:--tl-text-body) leading-(--tl-leading)", className)}
      {...props}
    />
  )
}

function WidgetHeader({ className, bordered = false, ...props }: React.ComponentProps<"div"> & { bordered?: boolean }) {
  return (
    <div
      data-slot="widget-header"
      data-bordered={bordered || undefined}
      className={cn(
        "flex min-h-[52px] flex-wrap items-center gap-x-[12px] gap-y-[8px] px-(--tl-px-lg) py-[12px] data-bordered:border-b-(length:--tl-hair-w) data-bordered:border-(--tl-hair)",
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
      className={cn(
        "flex min-w-0 items-center gap-[8px] text-[15px] leading-(--tl-leading) font-semibold text-foreground [&_svg]:shrink-0 [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[18px] [&_svg:not([class*='text-'])]:text-(--tl-ink-2)",
        className
      )}
      {...props}
    />
  )
}

function WidgetDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="widget-description"
      className={cn("text-(length:--tl-text-xs) leading-(--tl-leading) text-(--tl-ink-3)", className)}
      {...props}
    />
  )
}

function WidgetAction({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="widget-action" className={cn("ml-auto flex items-center gap-[8px]", className)} {...props} />
}

function WidgetContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="widget-content"
      className={cn("min-w-0 flex-1 px-[24px] pb-[24px] group-has-data-bordered/widget:pt-[20px]", className)}
      {...props}
    />
  )
}

function WidgetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="widget-footer"
      className={cn(
        "flex min-h-[41px] items-center gap-[8px] border-t-(length:--tl-hair-w) border-(--tl-hair) bg-(--tl-linen)/60 px-(--tl-px-lg) py-[10px] text-(length:--tl-text-xs) leading-(--tl-leading) text-(--tl-ink-3)",
        className
      )}
      {...props}
    />
  )
}

export { Widget, WidgetHeader, WidgetTitle, WidgetDescription, WidgetAction, WidgetContent, WidgetFooter }
