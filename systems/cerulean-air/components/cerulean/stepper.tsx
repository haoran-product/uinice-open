import * as React from "react"
import { Check } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Stepper · Cerulean Air
 * Floating white Cerulean Air capsule rail (.ca-nav-rail) joining 28px circular step orbs via 2px rounded sky connectors:
 * current = solid ocean-ink (.ca-ink), done = sky-tint (--ca-tint / --ca-tint-ink), upcoming = quiet white orb.
 */
type StepStatus = "done" | "current" | "upcoming"

const StepContext = React.createContext<{ index: number; status: StepStatus } | null>(null)

function Stepper({
  className,
  current = 0,
  children,
  "aria-label": ariaLabel = "Progress",
  ...props
}: React.ComponentProps<"ol"> & {
  current?: number
}) {
  const items = React.Children.toArray(children).filter(React.isValidElement)
  return (
    <ol
      data-slot="stepper"
      aria-label={ariaLabel}
      className={cn("ca-nav-rail flex w-full items-center gap-[10px] px-[14px] py-[8px] text-[13px] font-normal", className)}
      {...props}
    >
      {items.map((child, index) => {
        const status: StepStatus = index < current ? "done" : index === current ? "current" : "upcoming"
        const passed = index <= current
        return (
          <React.Fragment key={child.key ?? index}>
            {index > 0 ? (
              <li
                role="presentation"
                aria-hidden="true"
                data-slot="stepper-separator"
                className={cn("h-[2px] min-w-[16px] flex-1 rounded-full", passed ? "bg-(--ca-cerulean)/55" : "bg-(--ca-well)")}
              />
            ) : null}
            <StepContext.Provider value={{ index, status }}>{child}</StepContext.Provider>
          </React.Fragment>
        )
      })}
    </ol>
  )
}

function StepperItem({
  className,
  children,
  status: statusProp,
  checkWhenDone = false,
  ...props
}: React.ComponentProps<"li"> & {
  status?: StepStatus
  checkWhenDone?: boolean
}) {
  const ctx = React.useContext(StepContext)
  const index = ctx?.index ?? 0
  const status = statusProp ?? ctx?.status ?? "upcoming"
  return (
    <li
      data-slot="stepper-item"
      data-status={status}
      aria-current={status === "current" ? "step" : undefined}
      className={cn(
        "group/step flex items-center gap-[8px] whitespace-nowrap text-muted-foreground data-[status=current]:text-foreground",
        className
      )}
      {...props}
    >
      <span
        data-slot="stepper-indicator"
        className="grid size-[28px] shrink-0 place-items-center rounded-full border border-(--ca-line-strong) bg-card font-ca-display text-[12px] font-normal tabular-nums group-data-[status=current]/step:border-transparent group-data-[status=current]/step:bg-foreground group-data-[status=current]/step:text-background group-data-[status=done]/step:border-transparent group-data-[status=done]/step:bg-(--ca-tint) group-data-[status=done]/step:text-(--ca-tint-ink) [&_svg]:size-[13px]"
      >
        {status === "done" && checkWhenDone ? <Check strokeWidth={2} /> : index + 1}
      </span>
      <span className="font-ca-display text-[13px]">{children}</span>
      {status === "done" ? <span className="sr-only"> (completed)</span> : null}
    </li>
  )
}

export { Stepper, StepperItem }
export type { StepStatus }
