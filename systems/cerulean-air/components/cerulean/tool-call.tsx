"use client"

import * as React from "react"
import { Collapsible } from "@base-ui/react/collapsible"
import { ChevronDownIcon, Loader2Icon, ZapIcon } from "lucide-react"

import { Badge } from "@/components/cerulean/badge"
import { cn } from "@/lib/utils"

/**
 * ToolCall · Cerulean Air
 * Borderless 24px pure white AI tool execution card with a 32px sky-tint circular icon orb, 12px DM Mono tool name,
 * 26px status pill, 1.35px stroke chevron, and 14px .ca-sunken-row collapsible Input/Output payload blocks.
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

function serializePayload(v: unknown) {
  if (typeof v === "string") return v
  try {
    return JSON.stringify(v, null, 2)
  } catch {
    return String(v)
  }
}

function PayloadBlock({ label, tone, children }: { label?: string; tone?: "error"; children: React.ReactNode }) {
  return (
    <div
      data-slot="tool-call-section"
      className={cn(
        "ca-sunken-row grid gap-[6px] px-[14px] py-[10px]",
        tone === "error" && "bg-(--ca-down-tint)"
      )}
    >
      {label && <div className="ca-micro uppercase">{label}</div>}
      <pre
        className={cn(
          "overflow-x-auto font-ca-mono text-[11px] leading-[1.55] break-words whitespace-pre-wrap",
          tone === "error" ? "text-(--ca-down)" : "text-(--ca-code-fg)"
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
      className={cn("ca-card w-full overflow-hidden p-[10px] text-[12px]", className)}
      {...props}
    >
      <Collapsible.Trigger
        data-slot="tool-call-trigger"
        className="group/trigger flex w-full cursor-pointer items-center gap-[10px] rounded-[16px] px-[6px] py-[4px] text-left font-normal outline-none transition-colors hover:bg-(--ca-sunken)/60 focus-visible:outline-[1.5px] focus-visible:outline-ring [&_svg]:stroke-[1.35] [&_svg:not([class*='size-'])]:size-[15px]"
      >
        <span aria-hidden className="grid size-[32px] shrink-0 place-items-center rounded-full bg-(--ca-tint) text-(--ca-tint-ink)">
          {icon ?? <ZapIcon />}
        </span>
        <span className="min-w-0 truncate font-ca-mono text-[12px] text-foreground">{name}</span>
        <span className="ml-auto flex shrink-0 items-center gap-[8px]">
          {statusBadge[status]}
          <span className="ca-tile-btn grid size-[26px] place-items-center bg-(--ca-sunken) text-(--ca-muted-2)">
            <ChevronDownIcon
              aria-hidden
              className="transition-transform duration-200 ease-ca group-data-panel-open/trigger:rotate-180 motion-reduce:transition-none"
            />
          </span>
        </span>
      </Collapsible.Trigger>
      <Collapsible.Panel
        data-slot="tool-call-panel"
        className="h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-200 ease-ca data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none"
      >
        <div className="mt-[8px] grid gap-[8px]">
          {hasArgs && <PayloadBlock label={both ? "Input" : undefined}>{serializePayload(args)}</PayloadBlock>}
          {hasResult && (
            <PayloadBlock label={both ? (status === "error" ? "Error" : "Output") : undefined} tone={status === "error" ? "error" : undefined}>
              {serializePayload(result)}
            </PayloadBlock>
          )}
          {children}
        </div>
      </Collapsible.Panel>
    </Collapsible.Root>
  )
}

export { ToolCall, type ToolCallStatus }
