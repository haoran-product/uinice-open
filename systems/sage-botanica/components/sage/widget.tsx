import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Widget · Sage Botanica
 * Flat leaf-cut dashboard vessel (`rounded-[14px] rounded-bl-[28px]`, `border-(--sb-vein)`, zero shadow)
 * with a 52px Outfit header row, optional `--sb-vein` divider (`bordered`), and a sage-leaf footer wash.
 *   <Widget><WidgetHeader><WidgetTitle>Revenue</WidgetTitle><WidgetAction><Segment size="sm" …/></WidgetAction></WidgetHeader>
 *     <WidgetContent><AreaChart … /></WidgetContent><WidgetFooter>Updated 2 min ago</WidgetFooter></Widget>
 */
function Widget({ className, ...props }: React.ComponentProps<"section">) {
  return (
    <section
      data-slot="widget"
      className={cn(
        "group/widget flex min-w-0 flex-col overflow-hidden rounded-[14px] rounded-bl-[28px] border border-(--sb-vein) bg-card text-[14px] text-card-foreground shadow-none",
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
      className={cn(
        "flex min-h-[52px] flex-wrap items-center gap-x-[12px] gap-y-[8px] px-[19px] py-[12px] data-bordered:border-b data-bordered:border-(--sb-vein)",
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
        "flex min-w-0 items-center gap-[8px] font-sb-display text-[16px] leading-[22px] font-semibold tracking-[-0.015em] text-foreground [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[18px] [&_svg]:stroke-[1.5] [&_svg:not([class*='text-'])]:text-(--sb-brand-text)",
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
      className={cn("text-[12px] leading-[18px] text-(--sb-mist)", className)}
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
      className={cn("min-w-0 flex-1 px-[19px] pb-[19px] group-has-data-bordered/widget:pt-[14px]", className)}
      {...props}
    />
  )
}

function WidgetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="widget-footer"
      className={cn(
        "flex items-center gap-[10px] border-t border-(--sb-vein) bg-(--sb-leaf)/65 px-[19px] py-[10px] text-[12px] text-(--sb-leaf-ink)",
        className
      )}
      {...props}
    />
  )
}

export { Widget, WidgetHeader, WidgetTitle, WidgetDescription, WidgetAction, WidgetContent, WidgetFooter }
