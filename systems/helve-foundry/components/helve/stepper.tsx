import * as React from "react"
import { Check } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Stepper · Helve Foundry
 * Horizontal Swiss foundry sequence framed on a 2px carbon-crowned hairline rail: 26px square-cut mono cells
 * (01, 02, …) joined by 1px rules. Done = solid carbon block, current = cadmium .ha-btn-primary ha-tnum stamp, upcoming = paper outline.
 */
type StepStatus = "done" | "current" | "upcoming"

const StepContext = React.createContext<{ index: number; status: StepStatus } | null>(null)

function Stepper({
  className,
  current = 0,
  children,
  "aria-label": ariaLabel = "Progress",
  ...props
}: React.ComponentProps<"ol"> & { current?: number }) {
  const items = React.Children.toArray(children).filter(React.isValidElement)
  return (
    <ol
      data-slot="stepper"
      aria-label={ariaLabel}
      className={cn(
        "ha-callout-plate flex w-full items-center gap-[10px] rounded-(--ha-ctl-r) border border-(--ha-hair) bg-(--ha-tray)/65 px-[16px] py-[12px] shadow-none",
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
                className={cn("h-px min-w-[16px] flex-1", index <= current ? "bg-foreground" : "bg-(--ha-hair)")}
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
}: React.ComponentProps<"li"> & { status?: StepStatus; checkWhenDone?: boolean }) {
  const ctx = React.useContext(StepContext)
  const index = ctx?.index ?? 0
  const status = statusProp ?? ctx?.status ?? "upcoming"
  return (
    <li
      data-slot="stepper-item"
      data-status={status}
      aria-current={status === "current" ? "step" : undefined}
      className={cn(
        "ha-meta group/step flex items-center gap-[8px] ha-meta ha-tnum font-ha-mono text-[11.5px] whitespace-nowrap text-(--ha-dim) data-[status=current]:font-semibold data-[status=current]:text-foreground data-[status=done]:text-foreground",
        className
      )}
      {...props}
    >
      <span
        data-slot="stepper-indicator"
        className="ha-num grid size-[26px] shrink-0 place-items-center rounded-(--ha-ctl-r) border border-(--ha-ink-line) bg-card ha-meta ha-tnum font-ha-mono text-[11.5px] font-semibold text-foreground group-data-[status=current]/step:border-(--ha-cadmium-line) group-data-[status=current]/step:bg-primary group-data-[status=current]/step:text-primary-foreground group-data-[status=done]/step:border-foreground group-data-[status=done]/step:bg-foreground group-data-[status=done]/step:text-background [&_svg]:size-[13px] [&_svg]:stroke-[2]"
      >
        {status === "done" && checkWhenDone ? <Check /> : String(index + 1).padStart(2, "0")}
      </span>
      <span>{children}</span>
      {status === "done" ? <span className="sr-only"> (completed)</span> : null}
    </li>
  )
}

export { Stepper, StepperItem }
export type { StepStatus }
