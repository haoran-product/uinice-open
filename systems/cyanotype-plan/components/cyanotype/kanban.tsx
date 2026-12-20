import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Kanban · Cyanotype Plan
 * Blueprint dashed schematic columns (.hb-zone, 5px radius, 1px dashed --hb-dash) containing 6px-radius
 * .hb-node flow cards. Column headers use  IBM Plex Mono coordinates (.hb-coord) with a compact count chip.
 * Usage: <Kanban><KanbanColumn title="To do"><KanbanCard>Refund #10480</KanbanCard></KanbanColumn></Kanban>
 */
function Kanban({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="kanban"
      className={cn("grid w-full auto-cols-[minmax(14rem,1fr)] grid-flow-col items-start gap-(--hb-gap-node) overflow-x-auto pb-[4px]", className)}
      {...props}
    />
  )
}

function KanbanColumn({
  className,
  title,
  count,
  children,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> & {
  title: React.ReactNode
  /** Number after the title. Defaults to the number of children; pass null to hide. */
  count?: React.ReactNode
}) {
  const shown = count === undefined ? React.Children.count(children) : count
  return (
    <section
      data-slot="kanban-column"
      className={cn("hb-zone grid content-start gap-(--hb-gap-tight) p-[14px]", className)}
      {...props}
    >
      <h3 data-slot="kanban-column-title" className="hb-rule flex items-center justify-between gap-[8px] pb-[8px]">
        <span className="hb-coord truncate text-muted-foreground">{title}</span>
        {shown !== null && (
          <span className="hb-key-chip h-[20px] border border-(--hb-hair) bg-card px-[7px] text-[10px] text-foreground tabular-nums">
            {shown}
          </span>
        )}
      </h3>
      <div role="list" className="grid gap-(--hb-gap-tight)">
        {children}
      </div>
    </section>
  )
}

function KanbanCard({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="listitem"
      data-slot="kanban-card"
      className={cn("hb-node px-[14px] py-[12px] text-[13px] leading-[19px] text-card-foreground", className)}
      {...props}
    />
  )
}

export { Kanban, KanbanColumn, KanbanCard }
