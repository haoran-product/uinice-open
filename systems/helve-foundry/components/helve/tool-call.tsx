"use client"

import * as React from "react"
import { Collapsible } from "@base-ui/react/collapsible"
import { ChevronDownIcon, Loader2Icon, ZapIcon } from "lucide-react"

import { Badge } from "@/components/helve/badge"
import { cn } from "@/lib/utils"

/**
 * ToolCall · Helve Foundry
 * Collapsible 2px carbon-crowned .ha-callout-plate audit slip: 26px square .ha-badge-cell icon tile, bracketed
 * IBM Plex Mono tool name, .ha-pill status badge, and hairlined --ha-tray JSON input/output drawers.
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
    <div data-slot="tool-call-section" className="ha-code-plate rounded-(--ha-ctl-r) border-x-0 border-t border-b-0 border-(--ha-hair) bg-(--ha-tray)">
      {label && (
        <div className="ha-meta flex items-center justify-between border-b border-(--ha-hair)/80 px-[14px] py-[6px] font-ha-mono text-[10px] text-(--ha-dim)">
          <span className="ha-index">{label}</span>
        </div>
      )}
      <pre
        className={cn(
          "overflow-x-auto px-[14px] py-[10px] font-ha-mono text-[11px] leading-[18px] break-words whitespace-pre-wrap",
          tone === "error" ? "text-destructive" : "text-foreground/85"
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
  args?: unknown
  result?: unknown
  icon?: React.ReactNode
  children?: React.ReactNode
}) {
  const hasArgs = args !== undefined
  const hasResult = result !== undefined
  const both = hasArgs && hasResult

  return (
    <Collapsible.Root
      data-slot="tool-call"
      data-status={status}
      className={cn(
        "ha-callout-plate w-full overflow-hidden rounded-(--ha-ctl-r) border border-(--ha-hair) bg-card text-[12px] text-card-foreground",
        className
      )}
      {...props}
    >
      <Collapsible.Trigger
        data-slot="tool-call-trigger"
        className="ha-focus group/trigger flex min-h-(--ha-ctl-md) w-full cursor-pointer items-center gap-[10px] rounded-(--ha-ctl-r) px-[14px] py-[8px] text-left font-medium transition-colors duration-(--ha-quick) ease-ha outline-none hover:bg-(--ha-tray) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary [&_svg]:size-[14px] [&_svg]:stroke-[1.5]"
      >
        <span aria-hidden className="ha-badge-cell grid size-[26px] shrink-0 place-items-center rounded-(--ha-ctl-r) border border-(--ha-hair) bg-(--ha-tray) text-foreground">
          {icon ?? <ZapIcon />}
        </span>
        <span className="ha-index min-w-0 truncate font-ha-mono text-[12px] font-medium text-foreground">{name}</span>
        <span className="ml-auto flex shrink-0 items-center gap-[8px]">
          {statusBadge[status]}
          <ChevronDownIcon
            aria-hidden
            className="text-(--ha-dim) transition-transform duration-(--ha-quick) ease-ha group-data-panel-open/trigger:rotate-180 motion-reduce:transition-none"
          />
        </span>
      </Collapsible.Trigger>
      <Collapsible.Panel
        data-slot="tool-call-panel"
        className="h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-(--ha-medium) ease-ha data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none"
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
