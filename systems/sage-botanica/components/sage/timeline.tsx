import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Timeline · Sage Botanica
 * Botanical stem timeline: 2px --sb-vein vertical stem joining 12×12px 4px-radius squircle nodes (filled herbal sage
 * when active, stem-outlined mist card when pending) beside 14px semibold titles and 12px mist timestamps.
 */
function Timeline({ className, ...props }: React.ComponentProps<"ol">) {
  return (
    <ol
      data-slot="timeline"
      className={cn(
        "relative grid w-full gap-[14px] pl-[24px] text-[13px] before:absolute before:top-[6px] before:bottom-[6px] before:left-[5px] before:w-[2px] before:rounded-full before:bg-(--sb-vein)",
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
    <li data-slot="timeline-item" data-active={active || undefined} className={cn("group/tl relative grid gap-[2px]", className)} {...props}>
      <span
        aria-hidden
        data-slot="timeline-dot"
        className="absolute top-[4px] -left-[24px] size-[12px] rounded-[4px] border-[1.5px] border-(--sb-stem) bg-card group-data-active/tl:border-primary group-data-active/tl:bg-primary"
      />
      {title && (
        <b data-slot="timeline-title" className="block font-sb-display text-[14px] leading-[20px] font-semibold text-foreground">
          {title}
        </b>
      )}
      {meta && (
        <span data-slot="timeline-meta" className="block text-[12px] leading-[18px] text-(--sb-mist) tabular-nums">
          {meta}
        </span>
      )}
      {children}
    </li>
  )
}

export { Timeline, TimelineItem }
