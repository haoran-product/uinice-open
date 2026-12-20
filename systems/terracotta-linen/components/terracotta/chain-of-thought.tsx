"use client"

import * as React from "react"
import { Collapsible } from "@base-ui/react/collapsible"
import { ChevronDownIcon, SparklesIcon } from "lucide-react"

import { TextShimmer } from "@/components/terracotta/text-shimmer"
import { cn } from "@/lib/utils"

/**
 * ChainOfThought · Terracotta Linen
 * Collapsible reasoning trace with a 28px toggle header and a 0.5px warm-charcoal vertical rail.
 * Completed steps show solid terracotta square ticks, the active step shows an outlined terracotta tick with
 * subtle pulsing text, and pending steps sit muted. Zero colored status dots.
 */
type ChainOfThoughtStepStatus = "done" | "current" | "pending"

function ChainOfThought({ className, ...props }: Collapsible.Root.Props) {
  return <Collapsible.Root data-slot="chain-of-thought" className={cn("grid w-full gap-[8px]", className)} {...props} />
}

function ChainOfThoughtHeader({
  className,
  children = "Reviewing sources…",
  streaming = false,
  ...props
}: Collapsible.Trigger.Props & {
  /** Pulse the label while the desk assistant is checking citations. */
  streaming?: boolean
  children?: React.ReactNode
}) {
  return (
    <Collapsible.Trigger
      data-slot="chain-of-thought-header"
      className={cn(
        "tl-focus tl-folio-row group/cot h-(--tl-h-sm) w-fit cursor-pointer px-[6px] text-(length:--tl-text-xs) leading-(--tl-leading) font-medium text-(--tl-ink-2) outline-none hover:text-foreground [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[15px]",
        className
      )}
      {...props}
    >
      <SparklesIcon aria-hidden className="text-(--tl-brand-text)" />
      {streaming ? <TextShimmer className="text-(length:--tl-text-xs)">{children}</TextShimmer> : children}
      <ChevronDownIcon
        aria-hidden
        className="text-(--tl-ink-3) transition-transform duration-(--tl-quick) group-data-panel-open/cot:rotate-180 motion-reduce:transition-none"
      />
    </Collapsible.Trigger>
  )
}

function ChainOfThoughtContent({ className, children, ...props }: Collapsible.Panel.Props) {
  return (
    <Collapsible.Panel
      data-slot="chain-of-thought-content"
      className="h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-200 ease-(--tl-ease) data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none"
      {...props}
    >
      <ol
        className={cn(
          "relative grid gap-[10px] pl-[20px] text-(length:--tl-text-xs) leading-(--tl-leading) before:absolute before:top-[6px] before:bottom-[6px] before:left-[3px] before:w-[0.5px] before:bg-(--tl-hair-mid)",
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
  /** Extra content under the step (citation check, a ToolCall…). */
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
          "absolute top-[5px] -left-[20px] size-[7px] rounded-[2px]",
          status === "done" && "bg-primary",
          status === "current" && "border-[1.5px] border-primary bg-card",
          status === "pending" && "border-(length:--tl-hair-w) border-(--tl-hair-strong) bg-card"
        )}
      />
      <span className={cn("font-medium", status === "pending" ? "text-(--tl-ink-3)" : "text-foreground")}>
        {status === "current" ? <TextShimmer className="text-(length:--tl-text-xs)">{label}</TextShimmer> : label}
      </span>
      {description != null && <span className="tl-meta">{description}</span>}
      {children}
    </li>
  )
}

export { ChainOfThought, ChainOfThoughtHeader, ChainOfThoughtContent, ChainOfThoughtStep, type ChainOfThoughtStepStatus }
