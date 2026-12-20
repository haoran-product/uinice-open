import * as React from "react"
import { Check } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Stepper · Helios HUD
 * Phase rail: each step is a square 26px index cell (mono, zero-padded `01`) plus a mono uppercase label.
 * Steps are joined by 1px dashed bus lines; a done segment turns solid primary so the rail reads as progress.
 * current = filled primary cell with a 3px tick under it; done = 1.5px success frame (check icon when checkWhenDone);
 * upcoming = 1.5px input frame on --card in muted text. All corners are square.
 * Above each label a micro status word (LOCKED / ACTIVE / QUEUED) is shown; screen readers get "(completed)" instead.
 * Usage: <Stepper current={1}><StepperItem>Scan</StepperItem><StepperItem>Lock</StepperItem></Stepper>
 */
type StepStatus = "done" | "current" | "upcoming"

const STATUS_WORD: Record<StepStatus, string> = { done: "LOCKED", current: "ACTIVE", upcoming: "QUEUED" }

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
      className={cn("flex w-full items-center gap-(--hh-gap-chip) font-hh-mono text-hh-label tracking-[0.06em] uppercase", className)}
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
                data-done={index <= current || undefined}
                className="min-w-(--hh-pad-tile) flex-1 border-t-(length:--hh-hair) border-dashed border-input data-done:border-solid data-done:border-primary"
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
        "group/step flex h-(--hh-ctl) items-center gap-(--hh-gap-led) whitespace-nowrap text-muted-foreground data-[status=current]:font-semibold data-[status=current]:text-foreground data-[status=done]:text-foreground",
        className
      )}
      {...props}
    >
      <span
        data-slot="stepper-indicator"
        data-status={status}
        className="relative grid size-(--hh-ctl-sm) shrink-0 place-items-center rounded-none border-(length:--hh-frame) border-input bg-card font-hh-display text-hh-ctl font-bold tabular-nums data-[status=current]:border-primary data-[status=current]:bg-primary data-[status=current]:text-primary-foreground data-[status=current]:after:absolute data-[status=current]:after:inset-x-0 data-[status=current]:after:-bottom-(--hh-gap-led) data-[status=current]:after:h-(--hh-rail) data-[status=current]:after:bg-primary data-[status=done]:border-success data-[status=done]:text-success [&_svg]:size-3"
      >
        {status === "done" && checkWhenDone ? <Check strokeWidth={2.5} /> : String(index + 1).padStart(2, "0")}
      </span>
      <span data-slot="stepper-label" className="flex flex-col gap-(--hh-gap-led) leading-none">
        <span aria-hidden="true" className="text-hh-micro text-muted-foreground">
          {STATUS_WORD[status]}
        </span>
        {children}
      </span>
      {status === "done" ? <span className="sr-only"> (completed)</span> : null}
    </li>
  )
}

export { Stepper, StepperItem }
export type { StepStatus }
