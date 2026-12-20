import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Widget · Cyanotype Plan
 * Blueprint dashboard artboard (.hb-board + 2px primary top channel bar): 52px recessed blueprint header
 * band with Space Grotesk title (.hb-display), 0.5px architectural divider (`bordered`), 20px padded content,
 * and an  IBM Plex Mono telemetry footer (.hb-coord).
 *   <Widget><WidgetHeader><WidgetTitle>Revenue</WidgetTitle><WidgetAction><Segment size="sm" …/><DropdownMenu …/></WidgetAction></WidgetHeader>
 *     <WidgetContent><AreaChart … /></WidgetContent><WidgetFooter>Updated 2 min ago</WidgetFooter></Widget>
 */
function Widget({ className, ...props }: React.ComponentProps<"section">) {
  return (
    <section
      data-slot="widget"
      className={cn("hb-node group/widget flex min-w-0 flex-col overflow-hidden border-t-2 border-t-primary font-hb-sans text-[14px]", className)}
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
        "flex min-h-[52px] flex-wrap items-center gap-x-(--hb-gap-ctrl) gap-y-(--hb-gap-item) px-(--hb-pad-node) py-(--hb-pad-zone) data-bordered:hb-rule data-bordered:bg-(--hb-well)/55",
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
        "hb-display flex min-w-0 items-center gap-(--hb-gap-item) text-[16px] leading-[22px] text-foreground [&_svg]:shrink-0 [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[16px] [&_svg:not([class*='text-'])]:text-(--hb-brand)",
        className
      )}
      {...props}
    />
  )
}

function WidgetDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="widget-description" className={cn("hb-coord text-(--hb-ink-dim)", className)} {...props} />
}

function WidgetAction({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="widget-action" className={cn("ms-auto flex items-center gap-(--hb-gap-item)", className)} {...props} />
}

function WidgetContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="widget-content"
      className={cn("min-w-0 flex-1 px-(--hb-pad-node) pb-(--hb-pad-node) group-has-data-bordered/widget:pt-(--hb-pad-zone)", className)}
      {...props}
    />
  )
}

function WidgetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="widget-footer"
      className={cn(
        "hb-coord flex items-center gap-(--hb-gap-item) border-t-[0.5px] border-(--hb-hair) bg-(--hb-well)/60 px-(--hb-pad-node) py-[10px] text-(--hb-ink-dim)",
        className
      )}
      {...props}
    />
  )
}

export { Widget, WidgetHeader, WidgetTitle, WidgetDescription, WidgetAction, WidgetContent, WidgetFooter }
