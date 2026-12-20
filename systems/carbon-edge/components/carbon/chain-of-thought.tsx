"use client"

import * as React from "react"
import { Collapsible } from "@base-ui/react/collapsible"
import { ChevronDownIcon, SparklesIcon } from "lucide-react"

import { TextShimmer } from "@/components/carbon/text-shimmer"
import { cn } from "@/lib/utils"

/**
 * ChainOfThought · Carbon Edge
 * Collapsible IBM Carbon reasoning trace under a 32px sharp trigger (`h-(--ce-ctl-sm)` with `.ce-focus` 2px inset outline).
 * Steps render as 1px `--ce-rule` horizontally divided rows with inline 8px sharp square markers (`rounded-none`), zero vertical side bars: done fills IBM Blue (`bg-primary`),
 * current draws a 2px IBM Blue square outline with shimmering text, and pending draws a 1px `--ce-rule-strong` empty square.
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
  return <Collapsible.Root data-slot="chain-of-thought" className={cn("grid w-full gap-2", className)} {...props} />
}

function ChainOfThoughtHeader({
  className,
  children = "Thinking…",
  streaming = false,
  ...props
}: Collapsible.Trigger.Props & {
  /** Shimmer the label while the model is still thinking. */
  streaming?: boolean
  children?: React.ReactNode
}) {
  return (
    <Collapsible.Trigger
      data-slot="chain-of-thought-header"
      className={cn(
        "ce-focus group/cot flex h-(--ce-ctl-sm) w-fit cursor-pointer items-center gap-2 rounded-none px-2 text-[12px] leading-[16px] font-semibold tracking-[0.32px] text-muted-foreground transition-colors duration-100 ease-ce hover:bg-(--ce-layer-hover) hover:text-foreground [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      <SparklesIcon aria-hidden className="text-(--ce-brand)" />
      {streaming ? <TextShimmer>{children}</TextShimmer> : children}
      <ChevronDownIcon
        aria-hidden
        className="transition-transform duration-150 ease-ce group-data-panel-open/cot:rotate-180 motion-reduce:transition-none"
      />
    </Collapsible.Trigger>
  )
}

function ChainOfThoughtContent({ className, children, ...props }: Collapsible.Panel.Props) {
  return (
    <Collapsible.Panel
      data-slot="chain-of-thought-content"
      className="h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-150 ease-ce data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none"
      {...props}
    >
      <ol
        className={cn(
          "grid divide-y divide-(--ce-rule) border-y border-(--ce-rule) text-[12px] leading-[16px] tracking-[0.32px]",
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
  /** Extra content under the step (search results, a ToolCall…). */
  children?: React.ReactNode
}) {
  return (
    <li
      data-slot="chain-of-thought-step"
      data-status={status}
      aria-current={status === "current" ? "step" : undefined}
      className={cn("grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-2.5 gap-y-1 py-2", className)}
      {...props}
    >
      <span
        aria-hidden
        className={cn(
          "col-start-1 row-span-2 row-start-1 mt-1 size-2 shrink-0 rounded-none",
          status === "done" && "bg-primary",
          status === "current" && "bg-(--ce-layer-01) border-2 border-(--ce-brand)",
          status === "pending" && "bg-(--ce-layer-01) border border-(--ce-rule-strong)"
        )}
      />
      <span className={cn("col-start-2 font-semibold", status === "pending" ? "text-muted-foreground" : "text-foreground")}>
        {status === "current" ? <TextShimmer>{label}</TextShimmer> : label}
      </span>
      {description != null && <span className="ce-label col-start-2 text-muted-foreground">{description}</span>}
      {children && <div className="col-start-2">{children}</div>}
    </li>
  )
}

export { ChainOfThought, ChainOfThoughtHeader, ChainOfThoughtContent, ChainOfThoughtStep, type ChainOfThoughtStepStatus }
