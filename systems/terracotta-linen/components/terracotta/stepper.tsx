import * as React from "react"
import { Check } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Stepper · Terracotta Linen
 * Horizontal workflow rail joined by 0.5px translucent-ink hairlines: 22px 6px-radius squircle step indices
 * (JetBrains Mono tabular numerals) — matte terracotta for current, soft terracotta wash + 0.5px border for done,
 * and 0.5px hairline card for upcoming.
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
      className={cn("flex w-full items-center gap-[10px] text-(length:--tl-text-xs) leading-(--tl-leading) font-medium", className)}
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
                className="h-[0.5px] min-w-[16px] flex-1 bg-(--tl-hair-mid)"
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
        "group/step flex items-center gap-(--tl-gap-sm) whitespace-nowrap text-(--tl-ink-3) data-[status=current]:font-semibold data-[status=current]:text-foreground data-[status=done]:text-(--tl-ink-2)",
        className
      )}
      {...props}
    >
      <span
        data-slot="stepper-indicator"
        className="grid size-[22px] shrink-0 place-items-center rounded-(--tl-r-tag) border-(length:--tl-hair-w) border-(--tl-hair-mid) bg-card font-tl-mono text-(length:--tl-text-2xs) leading-none font-semibold tabular-nums text-(--tl-ink-2) group-data-[status=current]/step:border-transparent group-data-[status=current]/step:bg-primary group-data-[status=current]/step:text-primary-foreground group-data-[status=done]/step:border-primary/40 group-data-[status=done]/step:bg-(--tl-wash) group-data-[status=done]/step:text-(--tl-wash-ink) [&_svg]:size-[12px] [&_svg]:stroke-[2]"
      >
        {status === "done" && checkWhenDone ? <Check /> : index + 1}
      </span>
      {children}
      {status === "done" ? <span className="sr-only"> (completed)</span> : null}
    </li>
  )
}

export { Stepper, StepperItem }
export type { StepStatus }
