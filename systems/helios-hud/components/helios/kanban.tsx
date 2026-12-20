import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Kanban · Helios HUD
 * Tactical mission-stage board: 1.5px framed channel bays topped by a 3px rail (.hh-rail-top) with `// STAGE` mono headers
 * and bracketed item counts; cards are sharp 1.5px framed tiles with four-corner brackets (.hh-brackets).
 * Usage: <Kanban><KanbanColumn title="QUEUE"><KanbanCard>Isolate BUS-0</KanbanCard></KanbanColumn></Kanban>
 */
function Kanban({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="kanban"
      className={cn(
        "grid w-full auto-cols-[minmax(14rem,1fr)] grid-flow-col items-start gap-(--hh-gap-btn) overflow-x-auto pb-(--hh-gap-led)",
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
  /** Count shown in brackets after the title. Defaults to children count; pass null to hide. */
  count?: React.ReactNode
}) {
  const shown = count === undefined ? React.Children.count(children) : count
  return (
    <section
      data-slot="kanban-column"
      className={cn(
        "hh-rail-top grid content-start gap-(--hh-gap-chip) rounded-none border-(length:--hh-frame) border-border bg-surface-2 p-(--hh-pad-chip) pt-[calc(var(--hh-pad-chip)+var(--hh-rail))]",
        className
      )}
      {...props}
    >
      <h3
        data-slot="kanban-column-title"
        className="flex items-center justify-between gap-(--hh-gap-led) border-b-(length:--hh-hair) border-border pb-(--hh-gap-led) font-hh-mono text-hh-label font-semibold tracking-[0.06em] uppercase text-foreground"
      >
        <span className="truncate before:mr-1 before:text-(--hh-brand-text) before:content-['//']">{title}</span>
        {shown !== null && (
          <span className="hh-bracket-label font-hh-mono text-hh-micro text-muted-foreground tabular-nums">{shown}</span>
        )}
      </h3>
      <div role="list" className="grid gap-(--hh-gap-led)">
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
        "hh-brackets rounded-none border-(length:--hh-frame) border-(--hh-sheet-line) bg-card px-(--hh-pad-chip) py-(--hh-gap-chip) font-hh-sans text-hh-body text-card-foreground transition-colors duration-(--hh-quick) ease-hh hover:border-primary hover:bg-soft/25",
        className
      )}
      {...props}
    />
  )
}

export { Kanban, KanbanColumn, KanbanCard }
