import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Widget · Riso Press
 * Broadsheet proof module (.dr-sheet with 3px ink top rule, square-cut, zero shadow):
 * Antonio display WidgetTitle (24px), 10px .dr-folio WidgetDescription, right-aligned WidgetAction, 18px margins, and .dr-colophon footer.
 * <Widget><WidgetHeader bordered><WidgetTitle>Ink output</WidgetTitle></WidgetHeader><WidgetContent>…</WidgetContent></Widget>
 */
function Widget({ className, ...props }: React.ComponentProps<"section">) {
  return (
    <section
      data-slot="widget"
      className={cn(
        "dr-sheet group/widget flex min-w-0 flex-col overflow-hidden rounded-none border-b border-foreground/40 text-[14px] leading-[1.5]",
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
        "flex min-h-(--dr-ctl-h-lg) flex-wrap items-center gap-x-[12px] gap-y-[8px] px-[18px] py-[12px] data-bordered:border-b-2 data-bordered:border-(--dr-rule)",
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
        "dr-display flex min-w-0 items-center gap-[8px] text-[24px] [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[16px] [&_svg:not([class*='text-'])]:text-primary",
        className
      )}
      {...props}
    />
  )
}

function WidgetDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="widget-description" className={cn("dr-folio text-muted-foreground", className)} {...props} />
}

function WidgetAction({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="widget-action" className={cn("ml-auto flex items-center gap-[8px]", className)} {...props} />
}

function WidgetContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="widget-content"
      className={cn("min-w-0 flex-1 px-[18px] pb-[18px] group-has-data-bordered/widget:pt-[14px]", className)}
      {...props}
    />
  )
}

function WidgetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="widget-footer"
      className={cn("dr-colophon border-t border-foreground/40 bg-surface-2/60 px-[18px] py-[10px] text-muted-foreground", className)}
      {...props}
    />
  )
}

export { Widget, WidgetHeader, WidgetTitle, WidgetDescription, WidgetAction, WidgetContent, WidgetFooter }
