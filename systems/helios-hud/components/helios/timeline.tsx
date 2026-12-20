import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Timeline · Helios HUD
 * An event bus read top to bottom: a 1px dashed hair rail on the left, one 7px square node per event.
 * Title = Chakra Petch 13px caps; meta = Azeret Mono 9.5px caps (timestamp, operator, node id).
 * `active` lights the node in gold, rings it with a 1.5px gold frame and turns the title gold.
 * Usage: <Timeline><TimelineItem title="Uplink restored" meta="04:12:09Z // NODE-04" active /></Timeline>
 */
function Timeline({ className, ...props }: React.ComponentProps<"ol">) {
  return (
    <ol
      data-slot="timeline"
      className={cn(
        "relative ml-[3px] flex w-full flex-col gap-(--hh-gap-chip) border-l-(length:--hh-hair) border-dashed border-input py-[2px] pl-(--hh-pad-tile) font-hh-sans text-hh-body",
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
    <li data-slot="timeline-item" data-active={active || undefined} className={cn("group/tl relative flex flex-col gap-[4px]", className)} {...props}>
      <span
        aria-hidden
        data-slot="timeline-dot"
        className="absolute top-[3px] -left-[24px] size-(--hh-dot) bg-input outline-offset-2 group-data-active/tl:bg-primary group-data-active/tl:outline-(length:--hh-frame) group-data-active/tl:outline-primary group-data-active/tl:outline-solid"
      />
      {title && (
        <b
          data-slot="timeline-title"
          className="block font-hh-display text-hh-body leading-none font-bold tracking-[0.04em] uppercase text-foreground group-data-active/tl:text-(--hh-brand-text)"
        >
          {title}
        </b>
      )}
      {meta && (
        <span data-slot="timeline-meta" className="block font-hh-mono text-hh-meta tracking-[0.06em] uppercase tabular-nums text-muted-foreground">
          {meta}
        </span>
      )}
      {children}
    </li>
  )
}

export { Timeline, TimelineItem }
