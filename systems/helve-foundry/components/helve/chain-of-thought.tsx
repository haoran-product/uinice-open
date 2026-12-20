"use client"

import * as React from "react"
import { Collapsible } from "@base-ui/react/collapsible"
import { ChevronDownIcon, SparklesIcon } from "lucide-react"

import { TextShimmer } from "@/components/helve/text-shimmer"
import { cn } from "@/lib/utils"

/**
 * ChainOfThought · Helve Foundry
 * Collapsible Swiss specimen trace framed inside a hairline .ha-specimen strip: --ha-tray header bar with
 * .ha-meta trigger and 8px square-cut markers down a 1px hairline track (cadmium done, carbon active, hollow pending).
 */
type ChainOfThoughtStepStatus = "done" | "current" | "pending"

function ChainOfThought({ className, ...props }: Collapsible.Root.Props) {
  return <Collapsible.Root data-slot="chain-of-thought" className={cn("ha-specimen grid w-full overflow-hidden", className)} {...props} />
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
        "ha-meta ha-focus group/cot flex w-full cursor-pointer items-center gap-[8px] bg-(--ha-tray) px-[14px] py-[10px] text-left text-muted-foreground transition-colors duration-(--ha-quick) hover:text-foreground [&_svg]:size-[14px] [&_svg]:stroke-[1.5]",
        className
      )}
      {...props}
    >
      <SparklesIcon aria-hidden className="text-foreground" />
      <span className="min-w-0 flex-1 truncate">{streaming ? <TextShimmer>{children}</TextShimmer> : children}</span>
      <ChevronDownIcon
        aria-hidden
        className="shrink-0 transition-transform duration-(--ha-quick) group-data-panel-open/cot:rotate-180 motion-reduce:transition-none"
      />
    </Collapsible.Trigger>
  )
}

function ChainOfThoughtContent({ className, children, ...props }: Collapsible.Panel.Props) {
  return (
    <Collapsible.Panel
      data-slot="chain-of-thought-content"
      className="h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-(--ha-medium) ease-ha data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none"
      {...props}
    >
      <ol
        className={cn(
          "relative grid gap-[12px] border-t border-(--ha-hair) px-[14px] py-[14px] pl-[34px] text-[13px] before:absolute before:top-[18px] before:bottom-[18px] before:left-[17px] before:w-px before:bg-(--ha-hair)",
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
      className={cn("relative grid gap-[3px]", className)}
      {...props}
    >
      <span
        aria-hidden
        className={cn(
          "absolute top-[4px] -left-[20px] size-[8px] rounded-(--ha-ctl-r) border",
          status === "done" && "border-foreground bg-primary",
          status === "current" && "border-foreground bg-foreground",
          status === "pending" && "border-(--ha-hair) bg-card"
        )}
      />
      <span className={cn("leading-[1.35] font-medium", status === "pending" ? "text-(--ha-dim)" : "text-foreground")}>
        {status === "current" ? <TextShimmer>{label}</TextShimmer> : label}
      </span>
      {description != null && <span className="ha-meta text-(--ha-dim)">{description}</span>}
      {children}
    </li>
  )
}

export { ChainOfThought, ChainOfThoughtHeader, ChainOfThoughtContent, ChainOfThoughtStep, type ChainOfThoughtStepStatus }
