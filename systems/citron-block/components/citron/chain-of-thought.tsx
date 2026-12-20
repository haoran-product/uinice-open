"use client"

import * as React from "react"
import { Collapsible } from "@base-ui/react/collapsible"
import { ChevronDownIcon, SparklesIcon } from "lucide-react"

import { TextShimmer } from "@/components/citron/text-shimmer"
import { cn } from "@/lib/utils"

/**
 * ChainOfThought · Citron Block
 * Neo-brutal reasoning trail folded under a bordered mono-kicker toggle button. Steps sit in a
 * 2px-framed ledger separated by 2px horizontal black rules with inline 10px square black-bordered
 * markers: done = solid citron yellow block, current = periwinkle block on a citron-tint row +
 * shimmering label, pending = card white square.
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
      className={cn("grid w-full gap-[10px]", className)}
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
  /** Shimmer the label while the model is still thinking. */
  streaming?: boolean
  children?: React.ReactNode
}) {
  return (
    <Collapsible.Trigger
      data-slot="chain-of-thought-header"
      className={cn(
        "group/cot cb-frame inline-flex h-[32px] w-fit cursor-pointer items-center gap-[8px] bg-paper-alt px-[10px] font-cb-mono text-[11px] font-bold tracking-[0.04em] uppercase text-ink shadow-cb-tight transition-colors outline-none hover:bg-citron-tint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground [&_svg:not([class*='size-'])]:size-[14px]",
        className
      )}
      {...props}
    >
      <SparklesIcon aria-hidden strokeWidth={2.2} />
      {streaming ? <TextShimmer>{children}</TextShimmer> : children}
      <ChevronDownIcon
        aria-hidden
        strokeWidth={2.4}
        className="transition-transform duration-150 group-data-panel-open/cot:rotate-180 motion-reduce:transition-none"
      />
    </Collapsible.Trigger>
  )
}

function ChainOfThoughtContent({ className, children, ...props }: Collapsible.Panel.Props) {
  return (
    <Collapsible.Panel
      data-slot="chain-of-thought-content"
      className="h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-150 ease-cb data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none"
      {...props}
    >
      <ol
        className={cn(
          "cb-frame grid grid-cols-[minmax(0,1fr)] divide-y-2 divide-border overflow-hidden bg-card text-[13px]",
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
      className={cn(
        "grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-[10px] px-[12px] py-[9px]",
        status === "current" && "bg-citron-tint",
        className
      )}
      {...props}
    >
      <span
        aria-hidden
        className={cn(
          "mt-[4px] size-[10px] shrink-0 border-2 border-border",
          status === "done" && "bg-primary",
          status === "current" && "bg-periwinkle",
          status === "pending" && "bg-card"
        )}
      />
      <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-[2px]">
        <span className={cn("font-bold", status === "pending" ? "text-ink-dim" : "text-ink")}>
          {status === "current" ? <TextShimmer>{label}</TextShimmer> : label}
        </span>
        {description != null && <span className="text-[12px] text-ink-dim">{description}</span>}
        {children}
      </div>
    </li>
  )
}

export {
  ChainOfThought,
  ChainOfThoughtHeader,
  ChainOfThoughtContent,
  ChainOfThoughtStep,
  type ChainOfThoughtStepStatus,
}
