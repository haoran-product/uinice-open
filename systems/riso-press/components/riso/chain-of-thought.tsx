"use client"

import * as React from "react"
import { Collapsible } from "@base-ui/react/collapsible"
import { ChevronDownIcon, SparklesIcon } from "lucide-react"

import { TextShimmer } from "@/components/riso/text-shimmer"
import { cn } from "@/lib/utils"

/**
 * ChainOfThought · Riso Press
 * Collapsible pre-flight reasoning log: 11px mono +18% header trigger, 2px top ink rule with horizontal row dividers,
 * inline 10px registration dots (drum-1 done, ringed current on tinted row, hollow pending), and 10px .dr-folio step notes.
 * <ChainOfThought defaultOpen><ChainOfThoughtHeader streaming /><ChainOfThoughtContent><ChainOfThoughtStep status="done" label="Check ink trap" /></ChainOfThoughtContent></ChainOfThought>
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
  /** Shimmer the mono header while reasoning is active. */
  streaming?: boolean
  children?: React.ReactNode
}) {
  return (
    <Collapsible.Trigger
      data-slot="chain-of-thought-header"
      className={cn(
        "group/cot flex w-fit cursor-pointer items-center gap-[8px] rounded-none border-b-2 border-transparent pb-[2px] font-dr-mono text-[11px] font-bold tracking-[0.18em] text-muted-foreground uppercase outline-none hover:border-(--dr-rule) hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--dr-ink-blue) [&_svg:not([class*='size-'])]:size-[12px]",
        className
      )}
      {...props}
    >
      <SparklesIcon aria-hidden className="text-primary" />
      {streaming ? <TextShimmer>{children}</TextShimmer> : children}
      <ChevronDownIcon
        aria-hidden
        className="transition-transform duration-(--dr-quick) group-data-panel-open/cot:rotate-180 motion-reduce:transition-none"
      />
    </Collapsible.Trigger>
  )
}

function ChainOfThoughtContent({ className, children, ...props }: Collapsible.Panel.Props) {
  return (
    <Collapsible.Panel
      data-slot="chain-of-thought-content"
      className="h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-(--dr-medium) ease-dr data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none"
      {...props}
    >
      <ol
        className={cn(
          "grid divide-y divide-foreground/30 border-t-2 border-(--dr-rule) text-[14px] leading-[1.5]",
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
  /** Extra payload under the step (sources, a ToolCall…). */
  children?: React.ReactNode
}) {
  return (
    <li
      data-slot="chain-of-thought-step"
      data-status={status}
      aria-current={status === "current" ? "step" : undefined}
      className={cn(
        "grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-[10px] px-[8px] py-[8px]",
        status === "current" && "bg-surface-2",
        className
      )}
      {...props}
    >
      <span
        aria-hidden
        className={cn(
          "mt-[4px] size-[10px] shrink-0 rounded-full border-2",
          status === "done" && "border-primary bg-primary",
          status === "current" && "border-primary bg-card shadow-[0_0_0_2px_var(--dr-ink-blue-soft)]",
          status === "pending" && "border-foreground/40 bg-card"
        )}
      />
      <div className="grid min-w-0 gap-[2px]">
        <span
          className={cn(
            "font-dr-mono text-[11px] font-bold tracking-[0.12em] uppercase",
            status === "pending" ? "text-muted-foreground" : "text-foreground"
          )}
        >
          {status === "current" ? <TextShimmer>{label}</TextShimmer> : label}
        </span>
        {description != null && <span className="dr-folio text-muted-foreground">{description}</span>}
        {children}
      </div>
    </li>
  )
}

export { ChainOfThought, ChainOfThoughtHeader, ChainOfThoughtContent, ChainOfThoughtStep, type ChainOfThoughtStepStatus }
