import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Kanban · Helve Foundry
 * Archival specimen lanes (.ha-callout-plate on --ha-tray stock) crowned by a 2px carbon top rule, hairline
 * header strip with .ha-meta lane name and bracketed .ha-index count, and flat 2px white specimen cards.
 */
function Kanban({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="kanban"
      className={cn("grid w-full auto-cols-[minmax(192px,1fr)] grid-flow-col items-start gap-[14px] overflow-x-auto pb-[4px]", className)}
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
  const shown = count === undefined ? React.Children.count(children) : count
  return (
    <section
      data-slot="kanban-column"
      className={cn("ha-callout-plate grid content-start overflow-hidden bg-(--ha-tray)", className)}
      {...props}
    >
      <h3
        data-slot="kanban-column-title"
        className="ha-meta flex items-center justify-between gap-[8px] ha-hair-b bg-card px-[14px] py-[10px] font-semibold text-foreground"
      >
        <span className="truncate">{title}</span>
        {shown !== null && <span className="ha-index ha-num text-[10px] text-(--ha-dim)">{shown}</span>}
      </h3>
      <div role="list" className="grid gap-[8px] p-[10px]">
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
        "ha-specimen border border-(--ha-hair) bg-card px-[14px] py-[12px] text-[14px] leading-[1.45] transition-colors duration-(--ha-quick) hover:border-(--ha-ink-line)",
        className
      )}
      {...props}
    />
  )
}

export { Kanban, KanbanColumn, KanbanCard }
