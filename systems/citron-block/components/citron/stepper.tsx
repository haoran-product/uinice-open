import * as React from "react"
import { Check } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Stepper · Citron Block
 * Horizontal neo-brutal step bar: 28px square 5px-radius numbered stamps linked by 2px solid black rules.
 * Done = inverted solid ink stamp; current = solid citron stamp with 2px hard shadow; upcoming = white bordered block.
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
      className={cn("flex w-full items-center gap-[10px] text-[13px] leading-[18px] font-bold", className)}
      {...props}
    >
      {items.map((child, index) => {
        const status: StepStatus = index < current ? "done" : index === current ? "current" : "upcoming"
        return (
          <React.Fragment key={child.key ?? index}>
            {index > 0 ? (
              <li
                role="presentation"
                aria-hidden="true"
                data-slot="stepper-separator"
                className="h-[2px] min-w-[16px] flex-1 bg-border"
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
        "group/step flex items-center gap-[8px] whitespace-nowrap text-ink-dim data-[status=current]:text-foreground data-[status=done]:text-foreground",
        className
      )}
      {...props}
    >
      <span
        data-slot="stepper-indicator"
        className="cb-frame grid size-[28px] shrink-0 place-items-center bg-card font-cb-mono text-[12px] font-bold tabular-nums text-foreground group-data-[status=current]/step:bg-primary group-data-[status=current]/step:text-primary-foreground group-data-[status=current]/step:shadow-cb-tight group-data-[status=done]/step:bg-foreground group-data-[status=done]/step:text-background [&_svg]:size-[14px]"
      >
        {status === "done" && checkWhenDone ? <Check strokeWidth={3} /> : index + 1}
      </span>
      {children}
      {status === "done" ? <span className="sr-only"> (completed)</span> : null}
    </li>
  )
}

export { Stepper, StepperItem }
export type { StepStatus }
