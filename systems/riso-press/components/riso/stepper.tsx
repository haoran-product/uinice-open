import * as React from "react"
import { Check } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Stepper · Riso Press
 * Numbered press-pass sequence: 30px circular .dr-step discs linked by 2px ink rules and set in 11px mono +18% labels.
 * Current pass floods drum-1 carmine with a 2px blue plate; completed pass stamps drum-4 pine spruce.
 * <Stepper current={1}><StepperItem>Plates</StepperItem><StepperItem>Proof</StepperItem><StepperItem>Trim</StepperItem></Stepper>
 */
type StepStatus = "done" | "current" | "upcoming"

const PassContext = React.createContext<{ index: number; status: StepStatus } | null>(null)

function Stepper({
  className,
  current = 0,
  children,
  "aria-label": ariaLabel = "Progress",
  ...props
}: React.ComponentProps<"ol"> & {
  current?: number
}) {
  const entries = React.Children.toArray(children).filter(React.isValidElement)
  return (
    <ol
      data-slot="stepper"
      aria-label={ariaLabel}
      className={cn("flex w-full items-center gap-[10px] font-dr-mono text-[11px] font-bold tracking-[0.18em] uppercase", className)}
      {...props}
    >
      {entries.map((child, index) => {
        const status: StepStatus = index < current ? "done" : index === current ? "current" : "upcoming"
        return (
          <React.Fragment key={child.key ?? index}>
            {index > 0 ? (
              <li
                role="presentation"
                aria-hidden="true"
                data-slot="stepper-separator"
                className="h-0 min-w-[18px] flex-1 border-t-2 border-foreground/40"
              />
            ) : null}
            <PassContext.Provider value={{ index, status }}>{child}</PassContext.Provider>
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
  const ctx = React.useContext(PassContext)
  const index = ctx?.index ?? 0
  const status = statusProp ?? ctx?.status ?? "upcoming"
  return (
    <li
      data-slot="stepper-item"
      data-status={status}
      aria-current={status === "current" ? "step" : undefined}
      className={cn(
        "group/step flex items-center gap-[8px] whitespace-nowrap text-muted-foreground data-[status=current]:text-foreground data-[status=done]:text-foreground",
        className
      )}
      {...props}
    >
      <span
        data-slot="stepper-indicator"
        className="dr-step size-(--dr-ctl-h-sm) border-2 border-(--dr-rule) bg-card text-[13px] text-foreground tabular-nums group-data-[status=current]/step:bg-primary group-data-[status=current]/step:text-primary-foreground group-data-[status=current]/step:shadow-[2px_2px_0_0_var(--dr-ink-blue)] group-data-[status=done]/step:bg-(--dr-spark) group-data-[status=done]/step:text-primary-foreground [&_svg]:size-[12px]"
      >
        {status === "done" && checkWhenDone ? <Check strokeWidth={3} /> : String(index + 1).padStart(2, "0")}
      </span>
      {children}
      {status === "done" ? <span className="sr-only"> (completed)</span> : null}
    </li>
  )
}

export { Stepper, StepperItem }
export type { StepStatus }
