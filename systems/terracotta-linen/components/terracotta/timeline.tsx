import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Timeline · Terracotta Linen
 * Vertical 0.5px translucent-ink hairline rail linking crisp 7px square editorial folio ticks
 * (terracotta fill when `active`, open hairline square when pending), with 14px medium titles and mono metadata.
 */
function Timeline({ className, ...props }: React.ComponentProps<"ol">) {
  return (
    <ol
      data-slot="timeline"
      className={cn(
        "relative grid w-full gap-[14px] pl-[20px] text-(length:--tl-text-sm) leading-(--tl-leading) before:absolute before:top-[7px] before:bottom-[7px] before:left-[3px] before:w-[0.5px] before:bg-(--tl-hair-mid)",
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
  /** Quiet metadata line: timestamp, issue folio, or stage. */
  meta?: React.ReactNode
  /** Highlights the editorial tick in matte terracotta clay. */
  active?: boolean
}) {
  return (
    <li data-slot="timeline-item" data-active={active || undefined} className={cn("group/tl relative", className)} {...props}>
      <span
        aria-hidden
        data-slot="timeline-tick"
        className="absolute top-[6px] -left-[20px] size-[7px] rounded-[2px] border-(length:--tl-hair-w) border-(--tl-hair-strong) bg-card group-data-active/tl:border-primary group-data-active/tl:bg-primary"
      />
      {title && (
        <b data-slot="timeline-title" className="block text-(length:--tl-text-body) leading-(--tl-leading) font-medium text-foreground">
          {title}
        </b>
      )}
      {meta && (
        <span data-slot="timeline-meta" className="tl-editorial-caption block">
          {meta}
        </span>
      )}
      {children}
    </li>
  )
}

export { Timeline, TimelineItem }
