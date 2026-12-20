import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Kanban · Citron Block
 * 2px-bordered paper-alt lane frames (.cb-frame, 12px padding) with .cb-kicker headings and citron count chips;
 * task cards are hard-shadowed .cb-block tiles that sink into their 4px shadow on hover (.cb-sink).
 */
function Kanban({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="kanban"
      className={cn("grid w-full auto-cols-[minmax(200px,1fr)] grid-flow-col items-start gap-[14px] overflow-x-auto pb-[6px]", className)}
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
      className={cn("cb-frame grid content-start gap-[12px] bg-paper-alt p-[12px]", className)}
      {...props}
    >
      <h3 data-slot="kanban-column-title" className="flex items-center justify-between gap-[8px] border-b-2 border-border pb-[8px]">
        <span className="cb-kicker text-foreground">{title}</span>
        {shown !== null && (
          <span className="cb-frame cb-figure bg-primary px-[6px] py-[1px] font-cb-mono text-[11px] font-bold text-primary-foreground">
            {shown}
          </span>
        )}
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
      className={cn("cb-block cb-sink px-[14px] py-[12px] text-[14px] leading-[20px] font-medium", className)}
      {...props}
    />
  )
}

export { Kanban, KanbanColumn, KanbanCard }
