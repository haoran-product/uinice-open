"use client"

import * as React from "react"
import { Collapsible } from "@base-ui/react/collapsible"
import { ChevronDownIcon, SparklesIcon } from "lucide-react"

import { TextShimmer } from "@/components/cyanotype/text-shimmer"
import { cn } from "@/lib/utils"

/**
 * ChainOfThought · Cyanotype Plan
 * Collapsible blueprint reasoning flow inside a dashed .hb-zone container: circular 10px step beacons
 * linked by a centered dashed connector rail (10px from left edge, never a card left bar), with 12px mono headers.
 *   <ChainOfThought defaultOpen>
 *     <ChainOfThoughtHeader streaming />
 *     <ChainOfThoughtContent>
 *       <ChainOfThoughtStep status="done" label="Read refund records" description="42 rows" />
 *       <ChainOfThoughtStep status="current" label="Write the summary" />
 *     </ChainOfThoughtContent>
 *   </ChainOfThought>
 */
type ChainOfThoughtStepStatus = "done" | "current" | "pending"

function ChainOfThought({ className, ...props }: Collapsible.Root.Props) {
  return (
    <Collapsible.Root
      data-slot="chain-of-thought"
      className={cn("hb-zone grid w-full gap-(--hb-gap-tight) px-[16px] py-[12px]", className)}
      {...props}
    />
  )
}

function ChainOfThoughtHeader({
  className,
  children = "Thinking…",
  streaming = false,
  ...props
}: Collapsible.Trigger.Props & {
  /** Shimmer the label while the model is still reasoning. */
  streaming?: boolean
  children?: React.ReactNode
}) {
  return (
    <Collapsible.Trigger
      data-slot="chain-of-thought-header"
      className={cn(
        "group/cot flex w-fit cursor-pointer items-center gap-[8px] rounded-(--hb-r-ctl) font-hb-mono text-[11px] font-semibold  text-(--hb-brand-text) outline-none hover:text-foreground focus-visible:outline-[1.5px] focus-visible:outline-primary [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[14px]",
        className
      )}
      {...props}
    >
      <SparklesIcon aria-hidden />
      {streaming ? <TextShimmer>{children}</TextShimmer> : children}
      <ChevronDownIcon
        aria-hidden
        className="transition-transform duration-140 group-data-panel-open/cot:rotate-180 motion-reduce:transition-none"
      />
    </Collapsible.Trigger>
  )
}

function ChainOfThoughtContent({ className, children, ...props }: Collapsible.Panel.Props) {
  return (
    <Collapsible.Panel
      data-slot="chain-of-thought-content"
      className="h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-220 ease-(--hb-ease) data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none"
      {...props}
    >
      <ol
        className={cn(
          "relative grid gap-[12px] pt-[6px] pl-[26px] text-[12px] leading-[18px] before:absolute before:top-[12px] before:bottom-[10px] before:left-[10px] before:w-0 before:border-l before:border-dashed before:border-(--hb-dash)",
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
          "absolute top-[4px] -left-[21px] size-[11px] rounded-full border",
          status === "done" && "border-primary bg-primary",
          status === "current" && "border-primary bg-card ring-2 ring-primary/25",
          status === "pending" && "border-(--hb-rule) bg-card"
        )}
      />
      <span className={cn("font-medium", status === "pending" ? "text-muted-foreground" : "text-foreground")}>
        {status === "current" ? <TextShimmer>{label}</TextShimmer> : label}
      </span>
      {description != null && <span className="font-hb-mono text-[11px] text-(--hb-ink-dim)">{description}</span>}
      {children}
    </li>
  )
}

export { ChainOfThought, ChainOfThoughtHeader, ChainOfThoughtContent, ChainOfThoughtStep, type ChainOfThoughtStepStatus }
