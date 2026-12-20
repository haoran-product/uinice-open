import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Timeline · Carbon Edge
 * Structured IBM Carbon chronological audit log: 1px `--ce-rule` horizontal row dividers, zero status dots, zero vertical left bars.
 * Active entries step to IBM Blue title emphasis and crisp monospace metadata.
 * Usage: <Timeline><TimelineItem active title="Netting locked" meta="14:02 UTC · STL-20261214-SG09" /><TimelineItem title="FAST release" meta="Queued" /></Timeline>
 */
function Timeline({ className, ...props }: React.ComponentProps<"ol">) {
  return (
    <ol
      data-slot="timeline"
      className={cn(
        "grid w-full divide-y divide-(--ce-rule) border-y border-(--ce-rule) text-[14px] leading-[18px] tracking-[0.16px]",
        className
      )}
      {...props}
    />
  )
}

function TimelineItem({
  className,
  title,
  meta,
  active = false,
  children,
  ...props
}: Omit<React.ComponentProps<"li">, "title"> & {
  title?: React.ReactNode
  /** Muted second line: time, amount, count… */
  meta?: React.ReactNode
  /** Highlights the entry in IBM Blue (done / current). */
  active?: boolean
}) {
  return (
    <li
      data-slot="timeline-item"
      data-active={active || undefined}
      className={cn("group/tl grid grid-cols-[minmax(0,1fr)] items-start gap-y-0.5 py-2.5", className)}
      {...props}
    >
      {title && (
        <b
          data-slot="timeline-title"
          className="block text-[14px] leading-[18px] font-semibold tracking-[0.16px] text-foreground group-data-active/tl:text-(--ce-brand-text)"
        >
          {title}
        </b>
      )}
      {meta && (
        <span data-slot="timeline-meta" className="ce-meta block text-muted-foreground">
          {meta}
        </span>
      )}
      {children && <div>{children}</div>}
    </li>
  )
}

export { Timeline, TimelineItem }
