import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Timeline · Helve Foundry
 * Hairline-ruled foundry sequence log anchored by 8px square-cut markers: hollow 1px carbon squares for standard
 * entries, solid cadmium yellow framed in carbon ink for active entries, Archivo bold titles, and .ha-meta timestamps.
 */
function Timeline({ className, ...props }: React.ComponentProps<"ol">) {
  return (
    <ol
      data-slot="timeline"
      className={cn(
        "relative grid w-full divide-y divide-(--ha-hair)/60 pl-[24px] text-[14px] before:absolute before:top-[8px] before:bottom-[8px] before:left-[3px] before:w-px before:bg-(--ha-ink-line)/35",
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
  meta?: React.ReactNode
  active?: boolean
}) {
  return (
    <li data-slot="timeline-item" data-active={active || undefined} className={cn("group/tl relative py-[10px] first:pt-0 last:pb-0", className)} {...props}>
      <span
        aria-hidden
        data-slot="timeline-dot"
        className="absolute top-[14px] -left-[24px] size-[8px] rounded-(--ha-ctl-r) border border-(--ha-ink-line) bg-card group-first/tl:top-[4px] group-data-active/tl:border-foreground group-data-active/tl:bg-primary"
      />
      {title && (
        <b data-slot="timeline-title" className="ha-display block text-[15px] leading-[1.25] text-foreground">
          {title}
        </b>
      )}
      {meta && (
        <span data-slot="timeline-meta" className="ha-meta mt-[3px] block text-(--ha-dim)">
          {meta}
        </span>
      )}
      {children}
    </li>
  )
}

export { Timeline, TimelineItem }
