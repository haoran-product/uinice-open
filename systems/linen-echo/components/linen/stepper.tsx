/**
 * Stepper · Linen Echo
 * Numbered production stage sequence using 24px 8px-radius Fragment Mono step badges (near-black
 * complete, crisp hairline current, subtle wash upcoming) and 1px hairline connectors.
 */

import * as React from "react"
import { CheckIcon } from "lucide-react"

import { cn } from "@/lib/utils"

type StepperCtxValue = { orientation: "horizontal" | "vertical" }
const StepperCtx = React.createContext<StepperCtxValue>({ orientation: "horizontal" })

function Stepper({
  className,
  orientation = "horizontal",
  ...props
}: React.ComponentProps<"ol"> & { orientation?: "horizontal" | "vertical" }) {
  return (
    <StepperCtx.Provider value={{ orientation }}>
      <ol
        data-slot="stepper"
        data-orientation={orientation}
        className={cn(
          "flex font-le-sans",
          orientation === "vertical" ? "flex-col gap-[12px]" : "flex-row items-start gap-[12px]",
          className
        )}
        {...props}
      />
    </StepperCtx.Provider>
  )
}

function StepperItem({
  className,
  step,
  title,
  description,
  status = "upcoming",
  ...props
}: Omit<React.ComponentProps<"li">, "title"> & {
  step: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
  status?: "complete" | "current" | "upcoming"
}) {
  const { orientation } = React.useContext(StepperCtx)
  return (
    <li
      data-slot="stepper-item"
      data-status={status}
      aria-current={status === "current" ? "step" : undefined}
      className={cn(
        "flex items-start gap-[10px]",
        orientation === "horizontal" && "flex-1",
        className
      )}
      {...props}
    >
      <span data-status={status} className="le-step-badge">
        {status === "complete" ? <CheckIcon className="size-[13px] stroke-[2.5]" /> : step}
      </span>
      <div className="min-w-0 flex-1">
        <div
          className={cn(
            "text-[13px] leading-[18px] font-medium",
            status === "upcoming" ? "text-(--le-muted)" : "text-foreground"
          )}
        >
          {title}
        </div>
        {description && <div className="le-kicker mt-[2px]">{description}</div>}
      </div>
    </li>
  )
}

export { Stepper, StepperItem }
