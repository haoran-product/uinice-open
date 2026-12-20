import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Widget · Carbon Edge
 * Architectural IBM Carbon dashboard panel (`.ce-tile`, 0px sharp corners, 1px `--ce-rule` hairline, zero drop shadow)
 * with a 48px (`min-h-(--ce-ctl-lg)`) header bar: 16px/22px semibold title left, controls (Segment, buttons, menu) right,
 * 16px-padded content body, and optional `--ce-layer-02` hairline footer. `bordered` adds a rule below the header for tables/lists.
 *   <Widget><WidgetHeader><WidgetTitle>Revenue</WidgetTitle><WidgetAction><Segment size="sm" …/><DropdownMenu …/></WidgetAction></WidgetHeader>
 *     <WidgetContent><AreaChart … /></WidgetContent><WidgetFooter>Updated 2 min ago</WidgetFooter></Widget>
 */
function Widget({ className, ...props }: React.ComponentProps<"section">) {
  return (
    <section
      data-slot="widget"
      className={cn(
        "ce-tile group/widget flex min-w-0 flex-col overflow-hidden rounded-none border border-(--ce-rule) bg-(--ce-layer-01) font-ce-sans text-[14px] leading-[20px] tracking-[0.16px] text-card-foreground",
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
      className={cn("flex min-h-(--ce-ctl-lg) flex-wrap items-center gap-x-3 gap-y-2 px-4 py-2.5 data-bordered:border-b data-bordered:border-(--ce-rule) data-bordered:bg-(--ce-layer-02)", className)}
      {...props}
    />
  )
}

function WidgetTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return (
    <h3
      data-slot="widget-title"
      className={cn(
        "flex min-w-0 items-center gap-2 font-ce-sans text-[16px] leading-[22px] font-semibold tracking-normal text-foreground [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-(--ce-brand)",
        className
      )}
      {...props}
    />
  )
}

function WidgetDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="widget-description" className={cn("ce-label text-[12px] leading-[16px] tracking-[0.32px] text-(--ce-ink-secondary)", className)} {...props} />
}

function WidgetAction({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="widget-action" className={cn("ml-auto flex items-center gap-2", className)} {...props} />
}

function WidgetContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="widget-content" className={cn("min-w-0 flex-1 px-4 pb-4 group-has-data-bordered/widget:pt-4", className)} {...props} />
}

function WidgetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="widget-footer"
      className={cn("ce-label flex items-center gap-2 border-t border-(--ce-rule) bg-(--ce-layer-02) px-4 py-2.5 font-ce-mono text-[12px] leading-[16px] tracking-[0.32px] text-(--ce-ink-helper)", className)}
      {...props}
    />
  )
}

export { Widget, WidgetHeader, WidgetTitle, WidgetDescription, WidgetAction, WidgetContent, WidgetFooter }
