"use client"

import * as React from "react"
import { Collapsible } from "@base-ui/react/collapsible"
import { ChevronDownIcon, SparklesIcon } from "lucide-react"

import { TextShimmer } from "@/components/sage/text-shimmer"
import { cn } from "@/lib/utils"

/**
 * ChainOfThought · Sage Botanica
 * Botanical reasoning fold: 30px 10px-radius sage-wash trigger pill opening a 2px vertical stem trail with 11px
 * 4px-radius squircle nodes (filled primary sage when done, primary-framed while active, stem-framed when pending).
 */
type ChainOfThoughtStepStatus = "done" | "current" | "pending"

function ChainOfThought({ className, ...props }: Collapsible.Root.Props) {
  return <Collapsible.Root data-slot="chain-of-thought" className={cn("grid w-full gap-[10px]", className)} {...props} />
}

function ChainOfThoughtHeader({
  className,
  children = "Thinking…",
  streaming = false,
  ...props
}: Collapsible.Trigger.Props & {
  streaming?: boolean
  children?: React.ReactNode
}) {
  return (
    <Collapsible.Trigger
      data-slot="chain-of-thought-header"
      className={cn(
        "group/cot inline-flex h-[32px] w-fit cursor-pointer items-center gap-[8px] rounded-[12px] bg-(--sb-leaf) px-[12px] text-[12px] font-semibold text-(--sb-brand-text) transition-colors outline-none hover:bg-(--sb-scoop) focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring [&_svg]:stroke-[1.75] [&_svg:not([class*='size-'])]:size-[14px]",
        className
      )}
      {...props}
    >
      <SparklesIcon aria-hidden />
      {streaming ? <TextShimmer>{children}</TextShimmer> : children}
      <ChevronDownIcon
        aria-hidden
        className="transition-transform duration-[180ms] ease-(--sb-ease) group-data-panel-open/cot:rotate-180 motion-reduce:transition-none"
      />
    </Collapsible.Trigger>
  )
}

function ChainOfThoughtContent({ className, children, ...props }: Collapsible.Panel.Props) {
  return (
    <Collapsible.Panel
      data-slot="chain-of-thought-content"
      className="h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-[220ms] ease-(--sb-ease) data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none"
      {...props}
    >
      <ol
        className={cn(
          "relative grid gap-[12px] pl-[24px] text-[12px] before:absolute before:top-[6px] before:bottom-[6px] before:left-[5px] before:w-[2px] before:rounded-full before:bg-(--sb-vein)",
          className
        )}
      >
        {children}
      </ol>
    </Collapsible.Panel>
  )
}

function ChainOfThoughtStep({
  className,
  status = "done",
  label,
  description,
  children,
  ...props
}: Omit<React.ComponentProps<"li">, "children"> & {
  status?: ChainOfThoughtStepStatus
  label: React.ReactNode
  description?: React.ReactNode
  children?: React.ReactNode
}) {
  return (
    <li
      data-slot="chain-of-thought-step"
      data-status={status}
      aria-current={status === "current" ? "step" : undefined}
      className={cn("relative grid gap-[2px]", className)}
      {...props}
    >
      <span
        aria-hidden
        className={cn(
          "absolute top-[3px] -left-[24px] size-[11px] rounded-[4px]",
          status === "done" && "bg-primary",
          status === "current" && "border-2 border-primary bg-card",
          status === "pending" && "border-[1.5px] border-(--sb-stem) bg-card"
        )}
      />
      <span className={cn("font-semibold", status === "pending" ? "text-(--sb-mist)" : "text-foreground")}>
        {status === "current" ? <TextShimmer>{label}</TextShimmer> : label}
      </span>
      {description != null && <span className="text-[12px] text-(--sb-mist)">{description}</span>}
      {children}
    </li>
  )
}

export { ChainOfThought, ChainOfThoughtHeader, ChainOfThoughtContent, ChainOfThoughtStep, type ChainOfThoughtStepStatus }
