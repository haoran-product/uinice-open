import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Kanban · Riso Press
 * Ruled pressroom columns: 3px ink head rule per lane, .dr-kicker column title with solid .dr-chip count,
 * and square-cut 2px ink-framed job tickets on paper stock.
 * <Kanban><KanbanColumn title="On press"><KanbanCard>Autumn Zine #14</KanbanCard></KanbanColumn></Kanban>
 */
function Kanban({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="kanban"
      className={cn("grid w-full auto-cols-[minmax(220px,1fr)] grid-flow-col items-start gap-[18px] overflow-x-auto", className)}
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
  count?: React.ReactNode
}) {
  const tally = count === undefined ? React.Children.count(children) : count
  return (
    <section
      data-slot="kanban-column"
      className={cn("grid content-start gap-[12px] rounded-none border-t-[3px] border-(--dr-rule) bg-surface-2/60 p-[14px]", className)}
      {...props}
    >
      <h3
        data-slot="kanban-column-title"
        className="flex items-center justify-between gap-[8px] border-b-2 border-(--dr-rule) pb-[8px]"
      >
        <span className="dr-kicker text-foreground">{title}</span>
        {tally !== null && <span className="dr-chip tabular-nums">{tally}</span>}
      </h3>
      <div role="list" className="grid gap-[10px]">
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
      className={cn(
        "rounded-none border-2 border-(--dr-rule) bg-card px-[14px] py-[10px] text-[14px] leading-[1.5] text-card-foreground transition-shadow duration-(--dr-quick) ease-dr hover:shadow-[2px_2px_0_0_var(--dr-ink-blue)]",
        className
      )}
      {...props}
    />
  )
}

export { Kanban, KanbanColumn, KanbanCard }
