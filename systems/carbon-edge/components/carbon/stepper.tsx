import * as React from "react"
import { Check } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Stepper · Carbon Edge
 * Measured IBM Carbon v11 Progress Indicator (.ce-step-rail): equal-width steps topped by a continuous 2px horizontal rail (IBM Blue for completed/current, Gray 30 for upcoming), 16px circular step mark, and 14px/18px label directly beneath.
 *   <Stepper current={1}><StepperItem>Plan</StepperItem><StepperItem>Pay</StepperItem><StepperItem>Done</StepperItem></Stepper>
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
  /** Zero-based index of the current step. Steps before it are done. */
  current?: number
}) {
  const items = React.Children.toArray(children).filter(React.isValidElement)
  return (
    <ol
      data-slot="stepper"
      aria-label={ariaLabel}
      className={cn("grid w-full auto-cols-fr grid-flow-col gap-0 text-[14px] leading-[18px] tracking-[0.16px]", className)}
      {...props}
    >
      {items.map((child, index) => {
        const status: StepStatus = index < current ? "done" : index === current ? "current" : "upcoming"
        return (
          <StepContext.Provider key={child.key ?? index} value={{ index, status }}>
            {child}
          </StepContext.Provider>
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
  /** Override the status Stepper derives from `current`. */
  status?: StepStatus
  /** Show a check instead of the number on finished steps. */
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
        "ce-step-rail group/step flex min-w-0 items-center gap-2 pr-4 font-normal whitespace-nowrap text-(--ce-ink-helper) data-[status=current]:font-semibold data-[status=current]:text-foreground data-[status=done]:text-foreground",
        className
      )}
      {...props}
    >
      <span
        data-slot="stepper-indicator"
        className="ce-meta ce-num grid size-4 shrink-0 place-items-center rounded-full border border-(--ce-rule-strong) text-[10px] leading-none group-data-[status=current]/step:border-(--ce-brand) group-data-[status=current]/step:bg-primary group-data-[status=current]/step:text-primary-foreground group-data-[status=done]/step:border-(--ce-brand) group-data-[status=done]/step:text-(--ce-brand) [&_svg]:size-2.5"
      >
        {status === "done" && checkWhenDone ? <Check strokeWidth={2.5} /> : index + 1}
      </span>
      <span className="truncate">{children}</span>
      {status === "done" ? <span className="sr-only"> (completed)</span> : null}
    </li>
  )
}

export { Stepper, StepperItem }
export type { StepStatus }
