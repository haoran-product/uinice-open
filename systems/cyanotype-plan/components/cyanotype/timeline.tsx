import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Timeline · Cyanotype Plan
 * Vertical blueprint flow sequence with a centered 1px dashed connector (--hb-dash, inset 11px from left edge)
 * and crisp 8px square drafting registration ticks (outlined when pending, solid cyan when active) plus IBM Plex Mono timestamps.
 * Usage: <Timeline><TimelineItem active title="Rev 04 checked" meta="14:02 · ±1.5mm" /><TimelineItem title="PE Stamp" meta="Pending" /></Timeline>
 */
function Timeline({ className, ...props }: React.ComponentProps<"ol">) {
  return (
    <ol
      data-slot="timeline"
      className={cn(
        "relative grid w-full gap-[12px] pl-[28px] text-[13px] leading-[19px] before:absolute before:top-[8px] before:bottom-[8px] before:left-[11px] before:w-0 before:border-r before:border-dashed before:border-(--hb-dash)",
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
  /** Muted second line: time, sheet code, tolerance… */
  meta?: React.ReactNode
  /** Fills the square drafting mark (done / current). */
  active?: boolean
}) {
  return (
    <li data-slot="timeline-item" data-active={active || undefined} className={cn("group/tl relative", className)} {...props}>
      <span
        aria-hidden
        data-slot="timeline-mark"
        className="absolute top-[5px] -left-[20.5px] size-[8px] rounded-[1px] border border-(--hb-rule) bg-card group-data-active/tl:border-(--hb-brand) group-data-active/tl:bg-(--hb-brand)"
      />
      {title && (
        <b data-slot="timeline-title" className="block font-semibold text-foreground">
          {title}
        </b>
      )}
      {meta && (
        <span data-slot="timeline-meta" className="block font-hb-mono text-[11px] leading-[16px] text-(--hb-ink-dim) tabular-nums">
          {meta}
        </span>
      )}
      {children}
    </li>
  )
}

export { Timeline, TimelineItem }
