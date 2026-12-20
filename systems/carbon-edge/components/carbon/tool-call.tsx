"use client"

import * as React from "react"
import { Collapsible } from "@base-ui/react/collapsible"
import { ChevronDownIcon, Loader2Icon, ZapIcon } from "lucide-react"

import { Badge } from "@/components/carbon/badge"
import { cn } from "@/lib/utils"

/**
 * ToolCall · Carbon Edge
 * Collapsible IBM Carbon tool-execution tile crowned with a 2px top status rail (`--ce-brand` when running/done, `destructive` on error)
 * and a 40px header (`h-(--ce-ctl-md) px-4`) displaying icon, IBM Plex Mono tool name, Carbon Tag status, and disclosure chevron.
 * Expanded input/output sections render on Carbon Gray 100 (`--ce-code-bg` / `--ce-code-fg`) in monospace.
 *   <ToolCall name="inspect_settlement_batch" status="done" args={{ batch_id: "STL-20261214-SG09", currency: "SGD" }} result={{ variance_bps: 1.4, entries: 18 }} />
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
    <Badge variant="success">
      Done
    </Badge>
  ),
  error: (
    <Badge variant="destructive">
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
    <div
      data-slot="tool-call-section"
      className={cn(
        "border-t border-(--ce-rule)",
        tone === "error" ? "bg-(--ce-danger-tint)" : "bg-(--ce-code-bg)"
      )}
    >
      {label && (
        <div
          className={cn(
            "ce-meta px-4 pt-2 font-semibold",
            tone === "error" ? "text-destructive" : "text-(--ce-code-muted)"
          )}
        >
          {label}
        </div>
      )}
      <pre
        className={cn(
          "overflow-x-auto px-4 pt-1.5 pb-3 font-ce-mono text-[12px] leading-[18px] break-words whitespace-pre-wrap",
          tone === "error" ? "text-destructive" : "text-(--ce-code-fg)",
          !label && "pt-3"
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
      className={cn(
        "ce-tile w-full overflow-hidden rounded-none border border-(--ce-rule) border-t-2 text-[12px] leading-[16px]",
        status === "error" ? "border-t-destructive" : "border-t-(--ce-brand)",
        className
      )}
      {...props}
    >
      <Collapsible.Trigger
        data-slot="tool-call-trigger"
        className="ce-focus group/trigger flex h-(--ce-ctl-md) w-full cursor-pointer items-center gap-2.5 rounded-none px-4 text-left font-semibold transition-colors duration-100 ease-ce hover:bg-(--ce-layer-hover) [&_svg:not([class*='size-'])]:size-4"
      >
        <span aria-hidden className={status === "error" ? "text-destructive" : "text-(--ce-brand)"}>
          {icon ?? <ZapIcon />}
        </span>
        <span className="min-w-0 truncate font-ce-mono text-[12px] text-foreground">{name}</span>
        <span className="ml-auto flex shrink-0 items-center gap-2">
          {statusBadge[status]}
          <ChevronDownIcon
            aria-hidden
            className="text-muted-foreground transition-transform duration-150 ease-ce group-data-panel-open/trigger:rotate-180 motion-reduce:transition-none"
          />
        </span>
      </Collapsible.Trigger>
      <Collapsible.Panel
        data-slot="tool-call-panel"
        className="h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-150 ease-ce data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none"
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
