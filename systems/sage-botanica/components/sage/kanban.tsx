import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Kanban · Sage Botanica
 * Botanical status lanes in dew wash (14px corners with 28px bottom-left leaf swoop, zero shadow), 12px uppercase
 * .sb-kicker column headings paired with 21px solid sage count pills, and flat 14px misty-white cards spaced 10px apart.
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
      className={cn("grid content-start gap-[12px] rounded-[14px] rounded-bl-[28px] bg-(--sb-dew) p-[14px]", className)}
      {...props}
    >
      <h3 data-slot="kanban-column-title" className="flex items-center justify-between gap-[8px] px-[4px]">
        <span className="sb-kicker">{title}</span>
        {shown !== null && (
          <span className="inline-flex h-[21px] min-w-[24px] items-center justify-center rounded-[12px] bg-(--sb-scoop) px-[7px] text-[11px] leading-none font-semibold text-(--sb-leaf-ink) tabular-nums">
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
      className={cn("rounded-[14px] border border-(--sb-vein) bg-card px-[14px] py-[12px] text-[13px] leading-[20px] text-card-foreground", className)}
      {...props}
    />
  )
}

export { Kanban, KanbanColumn, KanbanCard }
