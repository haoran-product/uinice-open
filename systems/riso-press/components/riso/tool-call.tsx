"use client"

import * as React from "react"
import { Collapsible } from "@base-ui/react/collapsible"
import { ChevronDownIcon, Loader2Icon, ZapIcon } from "lucide-react"

import { Badge } from "@/components/riso/badge"
import { cn } from "@/lib/utils"

/**
 * ToolCall · Riso Press
 * Collapsible pressroom log slip: 2px ink frame with a 3px top drum-ink status rule (primary running, spark done, destructive error),
 * 11px mono command name, Badge status pill, and galley code payload sections.
 * <ToolCall name="calibrate_drums" status="done" args={{ lpi: 65 }} result={{ drift: "0.3mm" }} />
 */
type ToolCallStatus = "running" | "done" | "error"

const STATUS_PILLS: Record<ToolCallStatus, React.ReactNode> = {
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

const TOP_RULE_TONE: Record<ToolCallStatus, string> = {
  running: "border-t-primary",
  done: "border-t-(--dr-spark)",
  error: "border-t-destructive",
}

const ICON_TONE: Record<ToolCallStatus, string> = {
  running: "text-primary",
  done: "text-(--dr-spark)",
  error: "text-destructive",
}

function stringifyPayload(v: unknown) {
  if (typeof v === "string") return v
  try {
    return JSON.stringify(v, null, 2)
  } catch {
    return String(v)
  }
}

function ToolCallSection({ label, tone, children }: { label?: string; tone?: "error"; children: React.ReactNode }) {
  return (
    <div data-slot="tool-call-section" className="border-t border-foreground/40 bg-(--dr-code-bg)">
      {label && <div className="dr-label px-[12px] pt-[8px] text-muted-foreground">{label}</div>}
      <pre
        className={cn(
          "overflow-x-auto px-[12px] pt-[4px] pb-[10px] font-dr-mono text-[11px] leading-[1.55] break-words whitespace-pre-wrap",
          tone === "error" ? "text-destructive" : "text-(--dr-code-fg)",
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
  /** Tool input payload; objects serialize as formatted JSON. */
  args?: unknown
  /** Tool output (or error note when status="error"). */
  result?: unknown
  icon?: React.ReactNode
  /** Extra body rendered below args / result. */
  children?: React.ReactNode
}) {
  const showArgs = args !== undefined
  const showResult = result !== undefined
  const splitLabels = showArgs && showResult

  return (
    <Collapsible.Root
      data-slot="tool-call"
      data-status={status}
      className={cn(
        "w-full overflow-hidden rounded-none border-2 border-(--dr-rule) border-t-[3px] bg-card text-[14px]",
        TOP_RULE_TONE[status],
        className
      )}
      {...props}
    >
      <Collapsible.Trigger
        data-slot="tool-call-trigger"
        className="group/trigger flex min-h-(--dr-ctl-h) w-full cursor-pointer items-center gap-[10px] rounded-none px-[12px] py-[8px] text-left outline-none hover:bg-surface-2 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--dr-ink-blue) [&_svg:not([class*='size-'])]:size-[14px]"
      >
        <span aria-hidden className={ICON_TONE[status]}>
          {icon ?? <ZapIcon />}
        </span>
        <span className="min-w-0 truncate font-dr-mono text-[11px] font-bold tracking-[0.12em] text-foreground uppercase">
          {name}
        </span>
        <span className="ml-auto flex shrink-0 items-center gap-[8px]">
          {STATUS_PILLS[status]}
          <ChevronDownIcon
            aria-hidden
            className="text-muted-foreground transition-transform duration-(--dr-quick) group-data-panel-open/trigger:rotate-180 motion-reduce:transition-none"
          />
        </span>
      </Collapsible.Trigger>
      <Collapsible.Panel
        data-slot="tool-call-panel"
        className="h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-(--dr-medium) ease-dr data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none"
      >
        {showArgs && <ToolCallSection label={splitLabels ? "Input" : undefined}>{stringifyPayload(args)}</ToolCallSection>}
        {showResult && (
          <ToolCallSection
            label={splitLabels ? (status === "error" ? "Error" : "Output") : undefined}
            tone={status === "error" ? "error" : undefined}
          >
            {stringifyPayload(result)}
          </ToolCallSection>
        )}
        {children}
      </Collapsible.Panel>
    </Collapsible.Root>
  )
}

export { ToolCall, type ToolCallStatus }
