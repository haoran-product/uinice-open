import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Kanban · Terracotta Linen
 * Warm linen 10px-radius lanes framed in a 0.5px 15%-ink hairline (zero shadow), crowned by a 12px semibold header
 * with mono count and holding flat 8px-radius 0.5px-hairline task cards.
 */
function Kanban({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="kanban"
      className={cn(
        "grid w-full auto-cols-[minmax(14rem,1fr)] grid-flow-col items-start gap-[12px] overflow-x-auto",
        className
      )}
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
  /** Number after the title. Defaults to child count; pass null to hide. */
  count?: React.ReactNode
}) {
  const shown = count === undefined ? React.Children.count(children) : count
  return (
    <section
      data-slot="kanban-column"
      className={cn(
        "grid content-start gap-[10px] rounded-[10px] border-(length:--tl-hair-w) border-(--tl-hair) bg-(--tl-linen) p-[12px]",
        className
      )}
      {...props}
    >
      <h3
        data-slot="kanban-column-title"
        className="flex items-center gap-[8px] border-b-(length:--tl-hair-w) border-(--tl-hair) pb-[8px] text-(length:--tl-text-xs) leading-(--tl-leading) font-semibold text-(--tl-ink-2)"
      >
        <span>{title}</span>
        {shown !== null && (
          <span className="ml-auto font-tl-mono text-(length:--tl-text-2xs) font-medium tabular-nums text-(--tl-ink-3)">{shown}</span>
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
      className={cn(
        "rounded-[8px] border-(length:--tl-hair-w) border-(--tl-hair) bg-card px-(--tl-px-md) py-[10px] text-(length:--tl-text-body) leading-(--tl-leading) text-card-foreground transition-[border-color] duration-(--tl-quick) ease-(--tl-ease) hover:border-(--tl-hair-mid)",
        className
      )}
      {...props}
    />
  )
}

export { Kanban, KanbanColumn, KanbanCard }
