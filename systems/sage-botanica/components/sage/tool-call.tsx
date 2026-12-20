"use client"

import * as React from "react"
import { Collapsible } from "@base-ui/react/collapsible"
import { ChevronDownIcon, Loader2Icon, ZapIcon } from "lucide-react"

import { Badge } from "@/components/sage/badge"
import { cn } from "@/lib/utils"

/**
 * ToolCall · Sage Botanica
 * Collapsible 14px botanical trace block (1px vein border, zero shadow) with a 30px 10px-radius sage squircle icon,
 * JetBrains Mono tool name, 21px solid status pill, and dew-wash collapsible JSON input/output drawers.
 */
type ToolCallStatus = "running" | "done" | "error"

const statusBadge: Record<ToolCallStatus, React.ReactNode> = {
  running: (
    <Badge variant="ink">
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
    <div data-slot="tool-call-section" className="border-t border-(--sb-vein) bg-(--sb-dew)/75">
      {label && <div className="sb-spec-label px-[14px] pt-[10px]">{label}</div>}
      <pre
        className={cn(
          "overflow-x-auto px-[14px] pt-[6px] pb-[12px] font-sb-mono text-[11px] leading-[18px] break-words whitespace-pre-wrap",
          tone === "error" ? "text-destructive" : "text-(--sb-mist)",
          !label && "pt-[12px]"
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
        "w-full overflow-hidden rounded-[14px] border border-(--sb-vein) bg-card text-[12px]",
        className
      )}
      {...props}
    >
      <Collapsible.Trigger
        data-slot="tool-call-trigger"
        className="group/trigger flex w-full cursor-pointer items-center gap-[10px] rounded-[14px] px-[12px] py-[10px] text-left font-medium outline-none focus-visible:outline-[1.5px] focus-visible:outline-ring focus-visible:-outline-offset-2 [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[15px]"
      >
        <span aria-hidden className="grid size-[30px] shrink-0 place-items-center rounded-[10px] bg-(--sb-leaf) text-(--sb-brand-text)">
          {icon ?? <ZapIcon />}
        </span>
        <span className="min-w-0 truncate font-sb-mono text-[12px] font-semibold text-foreground">{name}</span>
        <span className="ml-auto flex shrink-0 items-center gap-[8px]">
          {statusBadge[status]}
          <ChevronDownIcon
            aria-hidden
            className="text-(--sb-mist) transition-transform duration-[180ms] ease-(--sb-ease) group-data-panel-open/trigger:rotate-180 motion-reduce:transition-none"
          />
        </span>
      </Collapsible.Trigger>
      <Collapsible.Panel
        data-slot="tool-call-panel"
        className="h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-[220ms] ease-(--sb-ease) data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none"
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
