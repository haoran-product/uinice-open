import * as React from "react"
import { Check } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Stepper · Cyanotype Plan
 * Horizontal blueprint flow sequence: 28px circular .hb-indicator step discs in IBM Plex Mono connected by
 * 1px dashed blueprint flow connectors (.hb-connector). Done = soft cyan + 1px primary border, current = solid
 * primary, upcoming = outlined rule disc.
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
      className={cn("hb-zone flex w-full items-center gap-(--hb-gap-item) px-(--hb-pad-zone) py-[10px] font-hb-sans text-[12px] leading-[18px] font-semibold", className)}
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
                className="hb-connector h-0 min-w-[16px] flex-1 border-t"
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
        "group/step flex items-center gap-(--hb-gap-item) whitespace-nowrap text-(--hb-ink-dim) data-[status=current]:text-foreground",
        className
      )}
      {...props}
    >
      <span
        data-slot="stepper-indicator"
        className="hb-indicator hb-tool size-(--hb-h-sm) rounded-full text-[11px] text-(--hb-ink-dim) group-data-[status=current]/step:hb-action group-data-[status=current]/step:border-primary group-data-[status=done]/step:border-primary group-data-[status=done]/step:bg-(--hb-select) group-data-[status=done]/step:text-(--hb-select-ink) [&_svg]:size-[14px] [&_svg]:stroke-[2]"
      >
        {status === "done" && checkWhenDone ? <Check /> : String(index + 1).padStart(2, "0")}
      </span>
      <span className="hb-display text-[13px]">{children}</span>
      {status === "done" ? <span className="sr-only"> (completed)</span> : null}
    </li>
  )
}

export { Stepper, StepperItem }
export type { StepStatus }
