"use client"

import * as React from "react"
import { Collapsible } from "@base-ui/react/collapsible"
import { ChevronDownIcon, Loader2Icon, ZapIcon } from "lucide-react"

import { Badge } from "@/components/citron/badge"
import { cn } from "@/lib/utils"

/**
 * ToolCall · Citron Block
 * Neo-brutal 2px-bordered collapsible tool-execution block (`cb-block`) with a 40px bold trigger
 * bar, mono tool identifier, status badge, and paper-alt payload sections separated by 2px black rules.
 *   <ToolCall name="query_orders" status="done" args={{ status: "refunded", days: 7 }} result={{ count: 42 }} />
 */
type ToolCallStatus = "running" | "done" | "error"

const statusBadge: Record<ToolCallStatus, React.ReactNode> = {
  running: (
    <Badge>
      <Loader2Icon aria-hidden className="animate-spin motion-reduce:animate-none" />
      Running
    </Badge>
  ),
  done: (
    <Badge variant="success" dot>
      Done
    </Badge>
  ),
  error: (
    <Badge variant="destructive" dot>
      Error
    </Badge>
  ),
}

function format(v: unknown) {
  if (typeof v === "string") return v
  try {
    return JSON.stringify(v, null, 2)
  } catch {
    return String(v)
  }
}

function ToolCallSection({
  label,
  tone,
  children,
}: {
  label?: string
  tone?: "error"
  children: React.ReactNode
}) {
  return (
    <div data-slot="tool-call-section" className="border-t-2 border-border bg-paper-alt">
      {label && (
        <div className="cb-mono-tag px-[12px] pt-[8px] text-[10px] text-ink-dim">
          {label}
        </div>
      )}
      <pre
        className={cn(
          "overflow-x-auto px-[12px] pt-[6px] pb-[10px] font-cb-mono text-[12px] leading-[18px] break-words whitespace-pre-wrap",
          tone === "error" ? "font-bold text-destructive" : "text-ink",
          !label && "pt-[10px]"
        )}
      >
        {children}
      </pre>
    </div>
  )
}

function ToolCall({
  className,
  name,
  status = "done",
  args,
  result,
  icon,
  children,
  ...props
}: Omit<Collapsible.Root.Props, "children"> & {
  name: React.ReactNode
  status?: ToolCallStatus
  /** Tool input. Objects are pretty-printed as JSON. */
  args?: unknown
  /** Tool output (or the error message when status="error"). */
  result?: unknown
  icon?: React.ReactNode
  /** Custom body, rendered after args / result. */
  children?: React.ReactNode
}) {
  const hasArgs = args !== undefined
  const hasResult = result !== undefined
  const both = hasArgs && hasResult

  return (
    <Collapsible.Root
      data-slot="tool-call"
      data-status={status}
      className={cn("cb-block w-full overflow-hidden bg-card text-[13px]", className)}
      {...props}
    >
      <Collapsible.Trigger
        data-slot="tool-call-trigger"
        className="group/trigger flex min-h-(--cb-h) w-full cursor-pointer items-center gap-[10px] px-[12px] py-[8px] text-left font-bold transition-colors outline-none hover:bg-citron-tint focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-foreground [&_svg:not([class*='size-'])]:size-[16px]"
      >
        <span
          aria-hidden
          className="cb-frame grid size-[24px] shrink-0 place-items-center bg-primary text-primary-foreground"
        >
          {icon ?? <ZapIcon className="size-[13px]" strokeWidth={2.4} />}
        </span>
        <span className="min-w-0 truncate font-cb-mono text-[12px] font-bold text-ink">
          {name}
        </span>
        <span className="ml-auto flex shrink-0 items-center gap-[8px]">
          {statusBadge[status]}
          <ChevronDownIcon
            aria-hidden
            strokeWidth={2.4}
            className="text-ink transition-transform duration-150 group-data-panel-open/trigger:rotate-180 motion-reduce:transition-none"
          />
        </span>
      </Collapsible.Trigger>
      <Collapsible.Panel
        data-slot="tool-call-panel"
        className="h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-150 ease-cb data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none"
      >
        {hasArgs && <ToolCallSection label={both ? "Input" : undefined}>{format(args)}</ToolCallSection>}
        {hasResult && (
          <ToolCallSection
            label={both ? (status === "error" ? "Error" : "Output") : undefined}
            tone={status === "error" ? "error" : undefined}
          >
            {format(result)}
          </ToolCallSection>
        )}
        {children}
      </Collapsible.Panel>
    </Collapsible.Root>
  )
}

export { ToolCall, type ToolCallStatus }
