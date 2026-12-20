"use client"

import * as React from "react"
import { Collapsible } from "@base-ui/react/collapsible"
import { ChevronDownIcon, SparklesIcon } from "lucide-react"

import { TextShimmer } from "@/components/helios/text-shimmer"
import { cn } from "@/lib/utils"

/**
 * ChainOfThought · Helios HUD
 * Inference trace log: a 34px bracketed mono trigger row (1.5px frame, .hh-brackets, `[ OPEN ]` / `[ SHUT ]` state tag) over a numbered step list.
 * Steps sit in a 1px hairline-divided console tray; each node leads with a 7px square dot and a zero-padded mono index (`#01`).
 * done = primary dot, current = cyan pinging dot with shimmering label, pending = hollow muted dot and muted text.
 * streaming on the header shimmers the label while the model is still thinking. Panel height animates open and shut.
 * Usage: <ChainOfThought><ChainOfThoughtHeader /><ChainOfThoughtContent><ChainOfThoughtStep label="Parse query" /></ChainOfThoughtContent></ChainOfThought>
 */
type ChainOfThoughtStepStatus = "done" | "current" | "pending"

function ChainOfThought({ className, ...props }: Collapsible.Root.Props) {
  return (
    <Collapsible.Root
      data-slot="chain-of-thought"
      className={cn("flex w-full flex-col gap-(--hh-gap-led) font-hh-mono", className)}
      {...props}
    />
  )
}

function ChainOfThoughtHeader({
  className,
  children = "TELEMETRY // REASONING",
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
        "group/cot hh-brackets flex h-(--hh-ctl) w-full cursor-pointer items-center gap-(--hh-gap-led) rounded-none border-(length:--hh-frame) border-border bg-card px-(--hh-pad-chip) text-left text-hh-label tracking-[0.06em] text-foreground uppercase outline-none hover:border-primary hover:bg-soft/30 focus-visible:border-primary data-panel-open:border-primary data-panel-open:bg-soft/40 [&_svg:not([class*='size-'])]:size-3",
        className
      )}
      {...props}
    >
      <SparklesIcon aria-hidden className="text-(--hh-brand-text)" />
      <span className="min-w-0 flex-1 truncate">{streaming ? <TextShimmer>{children}</TextShimmer> : children}</span>
      <span
        aria-hidden
        className="hh-bracket-label text-hh-micro text-muted-foreground group-data-panel-open/cot:text-(--hh-brand-text)"
      >
        <span className="group-data-panel-open/cot:hidden">SHUT</span>
        <span className="hidden group-data-panel-open/cot:inline">OPEN</span>
      </span>
      <ChevronDownIcon
        aria-hidden
        className="text-muted-foreground transition-transform duration-120 group-data-panel-open/cot:rotate-180 motion-reduce:transition-none"
      />
    </Collapsible.Trigger>
  )
}

function ChainOfThoughtContent({ className, children, ...props }: Collapsible.Panel.Props) {
  return (
    <Collapsible.Panel
      data-slot="chain-of-thought-content"
      className="h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-120 ease-hh data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none"
      {...props}
    >
      <ol
        className={cn(
          "relative flex flex-col divide-y divide-border/70 border-(length:--hh-hair) border-border bg-card/70 px-(--hh-pad-chip) [counter-reset:cot]",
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
      className={cn(
        "group/step relative flex flex-col gap-(--hh-gap-led) py-(--hh-gap-chip) [counter-increment:cot] text-hh-ctl text-foreground data-[status=pending]:text-muted-foreground",
        className
      )}
      {...props}
    >
      <span className="flex items-center gap-(--hh-gap-led) font-semibold tracking-[0.06em] uppercase">
        <span
          aria-hidden
          className={cn(
            "hh-dot text-primary",
            status === "current" && "hh-ping text-cyan",
            status === "pending" && "border-(length:--hh-hair) border-input bg-card text-transparent"
          )}
        />
        <span className="flex items-baseline gap-(--hh-gap-led) before:text-hh-micro before:text-muted-foreground before:content-['#'_counter(cot,decimal-leading-zero)]">
          {status === "current" ? <TextShimmer>{label}</TextShimmer> : label}
        </span>
      </span>
      {description != null && <span className="pl-[13px] font-hh-sans text-hh-body text-muted-foreground">{description}</span>}
      {children}
    </li>
  )
}

export { ChainOfThought, ChainOfThoughtHeader, ChainOfThoughtContent, ChainOfThoughtStep, type ChainOfThoughtStepStatus }
