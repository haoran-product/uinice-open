import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Kanban · Carbon Edge
 * 0px sharp IBM Carbon status lanes (.ce-tile with 2px top structural rule, 16px gutter) holding layer-02 .ce-tile-raised cards accented with a 2px IBM Blue top rule and zero drop shadow.
 * Usage: <Kanban><KanbanColumn title="To do"><KanbanCard>Refund #10480</KanbanCard></KanbanColumn></Kanban>
 */
function Kanban({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="kanban"
      className={cn("grid w-full auto-cols-[minmax(14rem,1fr)] grid-flow-col items-start gap-4 overflow-x-auto", className)}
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
      className={cn("ce-tile grid content-start gap-3 border border-(--ce-rule) border-t-2 border-t-foreground p-3", className)}
      {...props}
    >
      <h3
        data-slot="kanban-column-title"
        className="flex items-center justify-between gap-2 border-b border-(--ce-rule) pb-2 text-[14px] leading-[18px] font-semibold tracking-[0.16px] text-foreground"
      >
        <span>{title}</span>
        {shown !== null && <span className="ce-meta ce-num text-(--ce-ink-helper)">{shown}</span>}
      </h3>
      <div role="list" className="grid gap-2">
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
        "ce-tile-raised border-t-2 border-t-(--ce-brand) p-3 text-[14px] leading-[18px] tracking-[0.16px] text-foreground",
        className
      )}
      {...props}
    />
  )
}

export { Kanban, KanbanColumn, KanbanCard }
