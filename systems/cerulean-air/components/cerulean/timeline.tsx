import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Timeline · Cerulean Air
 * Open vertical chronology with 10px circular milestones on a sky hairline; active milestones carry the cerulean-to-teal gradient dot (.ca-atmos-dot),
 * paired with 14px titles and 12px --ca-muted-2 metadata.
 */
function Timeline({ className, ...props }: React.ComponentProps<"ol">) {
  return (
    <ol
      data-slot="timeline"
      className={cn(
        "relative grid w-full gap-[14px] pl-[22px] text-[13px] before:absolute before:top-[6px] before:bottom-[6px] before:left-[5px] before:w-px before:bg-border",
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
    <li data-slot="timeline-item" data-active={active || undefined} className={cn("group/tl relative", className)} {...props}>
      <span
        aria-hidden
        data-slot="timeline-dot"
        className={cn(
          "absolute top-[5px] -left-[22px] size-[11px] rounded-full border-[1.5px] border-(--ca-line-strong) bg-card",
          active && "ca-atmos-dot border-transparent"
        )}
      />
      {title && (
        <b data-slot="timeline-title" className="block font-ca-display text-[14px] leading-[1.35] font-medium text-foreground">
          {title}
        </b>
      )}
      {meta && (
        <span data-slot="timeline-meta" className="block text-[12px] text-(--ca-muted-2) tabular-nums">
          {meta}
        </span>
      )}
      {children}
    </li>
  )
}

export { Timeline, TimelineItem }
