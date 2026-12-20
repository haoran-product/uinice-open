import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Timeline · Riso Press
 * Press-run ledger log: 3px ink top rule with 1px 40% horizontal row dividers, inline 10px registration dots
 * (drum-1 fill + soft carmine tint when `active`), 11px mono +18% step titles, and 10px .dr-folio timestamps.
 * <Timeline><TimelineItem active title="Master burned" meta="09:14 · 600 dpi" /><TimelineItem title="Blue pass" meta="Queued" /></Timeline>
 */
function Timeline({ className, ...props }: React.ComponentProps<"ol">) {
  return (
    <ol
      data-slot="timeline"
      className={cn(
        "grid w-full divide-y divide-foreground/40 border-t-[3px] border-(--dr-rule) text-[14px] leading-[1.5]",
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
      className={cn(
        "group/tl grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-[12px] px-[10px] py-[10px] data-active:bg-(--dr-pink-soft)",
        className
      )}
      {...props}
    >
      <span
        aria-hidden
        data-slot="timeline-dot"
        className="mt-[4px] size-[10px] shrink-0 rounded-full border-2 border-(--dr-rule) bg-card group-data-active/tl:border-primary group-data-active/tl:bg-primary"
      />
      <div className="grid min-w-0 gap-[2px]">
        {title && (
          <b data-slot="timeline-title" className="block font-dr-mono text-[11px] font-bold tracking-[0.18em] text-foreground uppercase">
            {title}
          </b>
        )}
        {meta && (
          <span data-slot="timeline-meta" className="dr-folio block text-muted-foreground">
            {meta}
          </span>
        )}
        {children}
      </div>
    </li>
  )
}

export { Timeline, TimelineItem }
