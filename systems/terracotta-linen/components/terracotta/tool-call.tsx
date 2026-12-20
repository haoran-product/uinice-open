"use client"

import * as React from "react"
import { Collapsible } from "@base-ui/react/collapsible"
import { ChevronDownIcon, Loader2Icon, ZapIcon } from "lucide-react"

import { Badge } from "@/components/terracotta/badge"
import { cn } from "@/lib/utils"

/**
 * ToolCall · Terracotta Linen
 * Collapsible tool invocation card built on `.tl-frame` (10px radius, 0.5px warm-charcoal hairline, zero shadow):
 * 38px header with 1.5px icon, monospace tool identifier, text-only 6px-squircle status tag, and linen payload panes.
 *   <ToolCall name="verify_citation" status="done" args={{ folio: "AL-042", page: 18 }} result={{ matched: 4 }} />
 */
type ToolCallStatus = "running" | "done" | "error"

const statusBadge: Record<ToolCallStatus, React.ReactNode> = {
  running: (
    <Badge>
      <Loader2Icon aria-hidden className="animate-spin motion-reduce:animate-none" />
      Running
    </Badge>
  ),
  done: <Badge variant="success">Verified</Badge>,
  error: <Badge variant="destructive">Error</Badge>,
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
    <div data-slot="tool-call-section" className="tl-rule bg-(--tl-linen)">
      {label && <div className="tl-meta px-(--tl-px-md) pt-[8px]">{label}</div>}
      <pre
        className={cn(
          "overflow-x-auto px-(--tl-px-md) pt-[4px] pb-[10px] font-tl-mono text-(length:--tl-text-xs) leading-[1.45] break-words whitespace-pre-wrap",
          tone === "error" ? "text-(--tl-danger-ink)" : "text-(--tl-ink-2)",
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
      className={cn("tl-frame w-full overflow-hidden text-(length:--tl-text-xs) leading-(--tl-leading)", className)}
      {...props}
    >
      <Collapsible.Trigger
        data-slot="tool-call-trigger"
        className="tl-focus tl-folio-row group/trigger min-h-[38px] w-full cursor-pointer px-(--tl-px-md) py-(--tl-py-md) text-left font-medium outline-none [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[16px]"
      >
        <span aria-hidden className="text-(--tl-ink-2)">
          {icon ?? <ZapIcon />}
        </span>
        <span className="min-w-0 truncate font-tl-mono text-(length:--tl-text-sm) text-foreground">{name}</span>
        <span className="ml-auto flex shrink-0 items-center gap-[8px]">
          {statusBadge[status]}
          <ChevronDownIcon
            aria-hidden
            className="text-(--tl-ink-3) transition-transform duration-(--tl-quick) group-data-panel-open/trigger:rotate-180 motion-reduce:transition-none"
          />
        </span>
      </Collapsible.Trigger>
      <Collapsible.Panel
        data-slot="tool-call-panel"
        className="h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-200 ease-(--tl-ease) data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none"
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
