/**
 * Kanban · Linen Echo
 * Horizontal studio production board grouping 12px optical-ring script cards inside soft
 * #FAFAFA 16px columns with Fragment Mono stop counts and zero left accent strips.
 */

import * as React from "react"

import { cn } from "@/lib/utils"

function Kanban({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="kanban"
      className={cn("grid grid-cols-1 gap-[14px] font-le-sans md:grid-cols-3", className)}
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
  return (
    <section
      data-slot="kanban-column"
      className={cn(
        "flex min-w-0 flex-col gap-[10px] rounded-[16px] border border-(--le-hair) bg-(--le-rail) p-[12px]",
        className
      )}
      {...props}
    >
      <header className="flex items-center justify-between gap-[8px] px-[4px]">
        <h3 className="text-[13px] leading-[18px] font-medium text-foreground">{title}</h3>
        {count !== undefined && (
          <span className="le-figure inline-flex h-[20px] min-w-[20px] items-center justify-center rounded-[6px] bg-(--le-wash) px-[6px] font-le-mono text-[11px] text-(--le-muted)">
            {count}
          </span>
        )}
      </header>
      <div className="flex flex-col gap-[8px]">{children}</div>
    </section>
  )
}

function KanbanCard({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="kanban-card"
      className={cn(
        "le-ring-card rounded-[12px] p-[12px] text-[13px] leading-[19px] text-foreground transition-colors duration-[75ms] hover:bg-(--le-rail)",
        className
      )}
      {...props}
    />
  )
}

export { Kanban, KanbanColumn, KanbanCard }
