"use client"

import * as React from "react"
import { Collapsible } from "@base-ui/react/collapsible"
import { ChevronDownIcon, SparklesIcon } from "lucide-react"

import { TextShimmer } from "@/components/cerulean/text-shimmer"
import { cn } from "@/lib/utils"

/**
 * ChainOfThought · Cerulean Air
 * Collapsible AI reasoning trace triggered by a 30px sunken sky-mist pill; steps descend along a soft sky hairline with atmospheric gradient dots.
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
        "group/cot inline-flex h-[30px] w-fit cursor-pointer items-center gap-[8px] rounded-full bg-(--ca-sunken) px-[12px] text-[12px] font-normal text-muted-foreground transition-colors outline-none hover:bg-(--ca-tint) hover:text-(--ca-tint-ink) focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring [&_svg]:stroke-[1.35] [&_svg:not([class*='size-'])]:size-[14px]",
        className
      )}
      {...props}
    >
      <SparklesIcon aria-hidden className="text-(--ca-cerulean)" />
      {streaming ? <TextShimmer>{children}</TextShimmer> : children}
      <ChevronDownIcon
        aria-hidden
        className="transition-transform duration-200 ease-ca group-data-panel-open/cot:rotate-180 motion-reduce:transition-none"
      />
    </Collapsible.Trigger>
  )
}

function ChainOfThoughtContent({ className, children, ...props }: Collapsible.Panel.Props) {
  return (
    <Collapsible.Panel
      data-slot="chain-of-thought-content"
      className="h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-200 ease-ca data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none"
      {...props}
    >
      <ol
        className={cn(
          "relative grid gap-[12px] pl-[22px] text-[13px] before:absolute before:top-[6px] before:bottom-[6px] before:left-[5px] before:w-px before:bg-border",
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
          "absolute top-[5px] -left-[22px] size-[10px] rounded-full",
          status === "done" && "ca-atmos-dot",
          status === "current" && "border-[1.5px] border-(--ca-cerulean) bg-card",
          status === "pending" && "border-[1.5px] border-(--ca-line-strong) bg-card"
        )}
      />
      <span className={cn("font-normal", status === "pending" ? "text-muted-foreground" : "text-foreground")}>
        {status === "current" ? <TextShimmer>{label}</TextShimmer> : label}
      </span>
      {description != null && <span className="text-[12px] text-(--ca-muted-2)">{description}</span>}
      {children}
    </li>
  )
}

export { ChainOfThought, ChainOfThoughtHeader, ChainOfThoughtContent, ChainOfThoughtStep, type ChainOfThoughtStepStatus }
