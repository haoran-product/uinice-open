import * as React from "react"
import { Check } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Stepper · Sage Botanica
 * Botanical horizontal step ribbon (`rounded-[14px] bg-(--sb-dew)/60`): 30×30px `.sb-squircle-mini` step tiles
 * joined by 2px rounded sage veins; the active step fills solid primary sage with a Sage Botanica `15×2px` stem bar.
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
      className={cn(
        "flex w-full items-center gap-[12px] rounded-[14px] bg-(--sb-dew)/65 px-[14px] py-[10px] text-[13px] font-medium",
        className
      )}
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
                className={cn(
                  "h-[2px] min-w-[18px] flex-1 rounded-full transition-colors duration-[180ms]",
                  index <= current ? "bg-primary" : "bg-(--sb-scoop)"
                )}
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
        "group/step relative flex items-center gap-[9px] whitespace-nowrap text-(--sb-mist) data-[status=current]:font-sb-display data-[status=current]:font-semibold data-[status=current]:text-(--sb-brand-text) data-[status=done]:text-foreground",
        className
      )}
      {...props}
    >
      <span
        data-slot="stepper-indicator"
        className="sb-squircle-mini grid size-[30px] shrink-0 place-items-center rounded-[10px] border border-(--sb-stem) bg-card font-sb-display text-[12px] font-semibold tabular-nums group-data-[status=current]/step:border-primary group-data-[status=current]/step:bg-primary group-data-[status=current]/step:text-primary-foreground group-data-[status=done]/step:border-transparent group-data-[status=done]/step:bg-(--sb-leaf) group-data-[status=done]/step:text-(--sb-brand-text) [&_svg]:size-[14px]"
      >
        {status === "done" && checkWhenDone ? <Check strokeWidth={2.25} /> : index + 1}
      </span>
      <span className="relative pb-[2px] group-data-[status=current]/step:after:absolute group-data-[status=current]/step:after:bottom-0 group-data-[status=current]/step:after:left-0 group-data-[status=current]/step:after:h-[2px] group-data-[status=current]/step:after:w-[20px] group-data-[status=current]/step:after:rounded-full group-data-[status=current]/step:after:bg-primary">
        {children}
      </span>
      {status === "done" ? <span className="sr-only"> (completed)</span> : null}
    </li>
  )
}

export { Stepper, StepperItem }
export type { StepStatus }
