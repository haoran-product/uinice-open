import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Kanban · Cerulean Air
 * Borderless pure white 24px lane cards (18px padding) with 10px Micro column titles and 14px sunken sky-mist task tiles (.ca-sunken-row) spaced 8px apart.
 */
function Kanban({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="kanban"
      className={cn("grid w-full auto-cols-[minmax(14rem,1fr)] grid-flow-col items-start gap-[16px] overflow-x-auto", className)}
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
      className={cn("grid content-start gap-[12px] rounded-[24px] bg-card p-[18px]", className)}
      {...props}
    >
      <h3 data-slot="kanban-column-title" className="flex items-center justify-between gap-[8px] px-[2px]">
        <span className="ca-micro uppercase">{title}</span>
        {shown !== null && (
          <span className="ca-pill-tag h-[22px] px-[8px] font-ca-mono text-[11px] tabular-nums">{shown}</span>
        )}
      </h3>
      <div role="list" className="grid gap-[8px]">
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
      className={cn("ca-sunken-row px-[14px] py-[12px] text-[13px] leading-[1.45] transition-colors hover:bg-(--ca-tint)/55", className)}
      {...props}
    />
  )
}

export { Kanban, KanbanColumn, KanbanCard }
