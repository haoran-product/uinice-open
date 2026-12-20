"use client"

import * as React from "react"
import { Collapsible } from "@base-ui/react/collapsible"
import { ChevronDownIcon, Loader2Icon, ZapIcon } from "lucide-react"

import { Badge } from "@/components/cyanotype/badge"
import { cn } from "@/lib/utils"

/**
 * ToolCall · Cyanotype Plan
 * Blueprint 8px .hb-board execution node: 1.5px stroke icon socket, IBM Plex Mono .hb-key-chip tool identifier,
 * status capsule badge, and collapsible 0.5px-ruled .hb-grid I/O drawer with  .hb-coord headers.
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

function ToolCallSection({ label, tone, children }: { label?: string; tone?: "error"; children: React.ReactNode }) {
  return (
    <div data-slot="tool-call-section" className="hb-grid border-t-[0.5px] border-(--hb-hair) bg-(--hb-well)/75">
      {label && <div className="hb-coord px-[14px] pt-[8px] text-(--hb-ink-dim)">{label}</div>}
      <pre
        className={cn(
          "overflow-x-auto px-[14px] pt-[4px] pb-[10px] font-hb-mono text-[11px] leading-[17px] break-words whitespace-pre-wrap",
          tone === "error" ? "text-destructive" : "text-muted-foreground",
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
      className={cn("hb-board w-full overflow-hidden text-[12px]", className)}
      {...props}
    >
      <Collapsible.Trigger
        data-slot="tool-call-trigger"
        className="group/trigger flex min-h-(--hb-h-ctl) w-full cursor-pointer items-center gap-(--hb-gap-tight) px-[14px] py-[8px] text-start font-medium outline-none hover:bg-(--hb-well)/45 focus-visible:outline-[1.5px] focus-visible:outline-offset-[-1.5px] focus-visible:outline-primary [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[15px]"
      >
        <span aria-hidden className="hb-indicator size-[26px] border border-(--hb-rule) bg-(--hb-well) text-primary">
          {icon ?? <ZapIcon className="size-[13px]!" />}
        </span>
        <span className="hb-key-chip min-w-0 truncate border border-(--hb-hair) bg-(--hb-well)/60 px-[8px] text-foreground">
          {name}
        </span>
        <span className="ms-auto flex shrink-0 items-center gap-[8px]">
          {statusBadge[status]}
          <ChevronDownIcon
            aria-hidden
            className="text-(--hb-ink-dim) transition-transform duration-140 ease-(--hb-ease) group-data-panel-open/trigger:rotate-180 motion-reduce:transition-none"
          />
        </span>
      </Collapsible.Trigger>
      <Collapsible.Panel
        data-slot="tool-call-panel"
        className="h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-(--hb-medium) ease-(--hb-ease) data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none"
      >
        {hasArgs && <ToolCallSection label={both ? "Input" : undefined}>{format(args)}</ToolCallSection>}
        {hasResult && (
          <ToolCallSection label={both ? (status === "error" ? "Error" : "Output") : undefined} tone={status === "error" ? "error" : undefined}>
            {format(result)}
          </ToolCallSection>
        )}
        {children}
      </Collapsible.Panel>
    </Collapsible.Root>
  )
}

export { ToolCall, type ToolCallStatus }
