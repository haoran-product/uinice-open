"use client"

import * as React from "react"
import { Collapsible } from "@base-ui/react/collapsible"
import { ChevronDownIcon, Loader2Icon, ZapIcon } from "lucide-react"

import { Badge } from "@/components/helios/badge"
import { cn } from "@/lib/utils"

/**
 * ToolCall · Helios HUD
 * Telemetry subroutine execution trace: 1.5px status-framed bracketed container (.hh-brackets),
 * 34px (--hh-ctl) mono trigger bar (`// TOOL_NAME` + hex status badge), and obsidian (--hh-code-bg) JSON payload/output sections.
 * Usage: <ToolCall name="verify_crc32_stream" status="done" args={{ bus: "RING-0" }} result={{ integrity: 99.94 }} />
 */
type ToolCallStatus = "running" | "done" | "error"

const statusBadge: Record<ToolCallStatus, React.ReactNode> = {
  running: (
    <Badge variant="warning">
      <Loader2Icon aria-hidden className="animate-spin motion-reduce:animate-none" />
      EXEC
    </Badge>
  ),
  done: (
    <Badge variant="success" dot>
      SYNC
    </Badge>
  ),
  error: (
    <Badge variant="destructive" dot>
      FAULT
    </Badge>
  ),
}

const statusFrame: Record<ToolCallStatus, string> = {
  running: "border-primary",
  done: "border-(--hh-sheet-line)",
  error: "border-destructive",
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
    <div data-slot="tool-call-section" className="border-t-(length:--hh-hair) border-border bg-(--hh-code-bg)">
      {label && (
        <div className="px-(--hh-pad-chip) pt-(--hh-gap-led) font-hh-mono text-hh-micro font-semibold tracking-[0.08em] uppercase text-(--hh-code-dim)">
          {label}
        </div>
      )}
      <pre
        className={cn(
          "overflow-x-auto px-(--hh-pad-chip) pt-1.5 pb-(--hh-gap-chip) font-hh-mono text-hh-label leading-[1.5] break-words whitespace-pre-wrap",
          tone === "error" ? "text-(--hh-code-del)" : "text-(--hh-code-fg)",
          !label && "pt-(--hh-gap-chip)"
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
        "hh-brackets w-full overflow-hidden rounded-none border-(length:--hh-frame) bg-card font-hh-mono text-hh-label",
        statusFrame[status],
        className
      )}
      {...props}
    >
      <Collapsible.Trigger
        data-slot="tool-call-trigger"
        className="group/trigger flex min-h-(--hh-ctl) w-full cursor-pointer items-center gap-(--hh-gap-led) bg-surface-2 px-(--hh-pad-chip) text-left outline-none hover:bg-soft/60 focus-visible:outline-(length:--hh-frame) focus-visible:outline-dashed focus-visible:outline-primary [&_svg:not([class*='size-'])]:size-3.5"
      >
        <span aria-hidden className="text-(--hh-brand-text)">
          {icon ?? <ZapIcon />}
        </span>
        <span className="min-w-0 truncate font-hh-mono text-hh-ctl font-semibold tracking-[0.04em] text-foreground before:mr-1 before:text-faint before:content-['//']">
          {name}
        </span>
        <span className="ml-auto flex shrink-0 items-center gap-(--hh-gap-led)">
          {statusBadge[status]}
          <ChevronDownIcon
            aria-hidden
            className="text-muted-foreground transition-transform duration-(--hh-hover) group-data-panel-open/trigger:rotate-180 motion-reduce:transition-none"
          />
        </span>
      </Collapsible.Trigger>
      <Collapsible.Panel
        data-slot="tool-call-panel"
        className="h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-(--hh-hover) ease-hh data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none"
      >
        {hasArgs && <ToolCallSection label={both ? "INPUT // PAYLOAD" : undefined}>{format(args)}</ToolCallSection>}
        {hasResult && (
          <ToolCallSection
            label={both ? (status === "error" ? "FAULT // TRACE" : "OUTPUT // RESPONSE") : undefined}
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
