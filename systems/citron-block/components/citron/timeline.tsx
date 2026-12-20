import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Timeline · Citron Block
 * Neo-brutal milestone ledger separated by 2px horizontal black rules, with inline 12×12px square
 * black-bordered milestone blocks (solid citron + tight shadow when active), bold 14px titles,
 * and DM Mono metadata.
 */
function Timeline({ className, ...props }: React.ComponentProps<"ol">) {
  return (
    <ol
      data-slot="timeline"
      className={cn(
        "grid w-full grid-cols-[minmax(0,1fr)] divide-y-2 divide-border border-t-2 border-border text-[14px] leading-[20px]",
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
    <li
      data-slot="timeline-item"
      data-active={active || undefined}
      className={cn("group/tl relative grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-[12px] py-[12px]", className)}
      {...props}
    >
      <span
        aria-hidden
        data-slot="timeline-dot"
        className="col-start-1 mt-[4px] size-[12px] shrink-0 rounded-none border-2 border-border bg-card group-data-active/tl:bg-primary group-data-active/tl:shadow-cb-tight"
      />
      <div className="col-start-2 grid min-w-0 grid-cols-[minmax(0,1fr)] gap-[2px]">
        {title && (
          <b data-slot="timeline-title" className="block text-[14px] leading-[20px] font-bold text-foreground">
            {title}
          </b>
        )}
        {meta && (
          <span data-slot="timeline-meta" className="cb-mono-tag mt-[2px] block text-ink-dim">
            {meta}
          </span>
        )}
        {children}
      </div>
    </li>
  )
}

export { Timeline, TimelineItem }
