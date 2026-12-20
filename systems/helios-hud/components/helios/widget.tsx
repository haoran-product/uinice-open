import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Widget · Helios HUD
 * Telemetry module: square 1.5px frame, four-corner brackets, 3px primary top rail, no radius and no soft shadow.
 * Header is a 34px mono label row (title left, action slot right) split from the body by a 1px hairline.
 * Title reads like a channel tag: Azeret Mono 10.5px uppercase with a `//` lead; description is a 9.5px mono meta line.
 * Body pads at the 20px tile inset; footer is a mono readout strip on --surface-2 with a 1px top line.
 * bordered on WidgetHeader upgrades the divider to the 1.5px frame weight.
 * Usage: <Widget><WidgetHeader><WidgetTitle>Throughput</WidgetTitle><WidgetAction>…</WidgetAction></WidgetHeader><WidgetContent>…</WidgetContent></Widget>
 */
function Widget({ className, ...props }: React.ComponentProps<"section">) {
  return (
    <section
      data-slot="widget"
      className={cn(
        "hh-brackets hh-rail-top group/widget flex min-w-0 flex-col rounded-none border-(length:--hh-frame) border-border bg-card pt-(--hh-rail) font-hh-sans text-hh-body text-card-foreground",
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
        "grid min-h-(--hh-ctl) grid-cols-[minmax(0,1fr)_auto] items-center gap-x-(--hh-gap-chip) border-b-(length:--hh-hair) border-border px-(--hh-pad-tile) py-(--hh-gap-led) data-bordered:border-b-(length:--hh-frame)",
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
        "flex min-w-0 items-center gap-(--hh-gap-led) font-hh-mono text-hh-label font-semibold tracking-[0.06em] text-foreground uppercase before:text-(--hh-brand-text) before:content-['//'] [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3",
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
      className={cn("col-start-1 font-hh-mono text-hh-meta tracking-[0.06em] text-muted-foreground uppercase", className)}
      {...props}
    />
  )
}

function WidgetAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="widget-action"
      className={cn("col-start-2 row-span-2 row-start-1 flex items-center gap-(--hh-gap-led) justify-self-end", className)}
      {...props}
    />
  )
}

function WidgetContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="widget-content" className={cn("min-w-0 flex-1 p-(--hh-pad-tile)", className)} {...props} />
}

function WidgetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="widget-footer"
      className={cn(
        "flex min-h-(--hh-ctl-sm) items-center justify-between gap-(--hh-gap-chip) border-t-(length:--hh-hair) border-border bg-surface-2 px-(--hh-pad-tile) font-hh-mono text-hh-meta tracking-[0.06em] text-muted-foreground uppercase tabular-nums",
        className
      )}
      {...props}
    />
  )
}

export { Widget, WidgetHeader, WidgetTitle, WidgetDescription, WidgetAction, WidgetContent, WidgetFooter }
