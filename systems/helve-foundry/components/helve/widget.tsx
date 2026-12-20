import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Widget · Helve Foundry
 * Flat 2px .ha-callout-plate specimen module crowned by a 2px carbon top rule, 54px (--ha-win-h) header strip
 * with subtle window indicator dots on bordered headers, Archivo bold title, 20px body padding, and mono footer.
 */
function Widget({ className, ...props }: React.ComponentProps<"section">) {
  return (
    <section
      data-slot="widget"
      className={cn(
        "ha-callout-plate group/widget flex min-w-0 flex-col overflow-hidden rounded-(--ha-ctl-r) border border-(--ha-hair) bg-card text-[15px] text-card-foreground",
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
        "flex min-h-(--ha-win-h) flex-wrap items-center gap-x-[12px] gap-y-[8px] px-[20px] py-[12px] data-bordered:border-b data-bordered:border-(--ha-hair) data-bordered:bg-(--ha-tray)",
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
        "ha-display flex min-w-0 items-center gap-[8px] font-ha-display text-[18px] leading-[1.15] font-bold tracking-[-0.025em] text-foreground [&_svg]:size-[16px] [&_svg]:shrink-0 [&_svg]:stroke-[1.5]",
        className
      )}
      {...props}
    />
  )
}

function WidgetDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="widget-description" className={cn("ha-meta ha-meta ha-tnum font-ha-mono text-[11.5px] text-(--ha-dim)", className)} {...props} />
}

function WidgetAction({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="widget-action" className={cn("ml-auto flex items-center gap-[8px]", className)} {...props} />
}

function WidgetContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="widget-content" className={cn("min-w-0 flex-1 px-[20px] pb-[20px] group-has-data-bordered/widget:pt-[18px]", className)} {...props} />
}

function WidgetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="widget-footer"
      className={cn(
        "ha-meta flex items-center justify-between gap-[10px] border-t border-(--ha-hair) bg-(--ha-tray) px-[20px] py-[10px] ha-meta ha-tnum font-ha-mono text-[11.5px] text-(--ha-dim)",
        className
      )}
      {...props}
    />
  )
}

export { Widget, WidgetHeader, WidgetTitle, WidgetDescription, WidgetAction, WidgetContent, WidgetFooter }
