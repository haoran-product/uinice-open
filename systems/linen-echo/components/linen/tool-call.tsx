"use client"

/**
 * ToolCall · Linen Echo
 * 14px optical-ring collapsible tool inspection row with Fragment Mono input/output blocks
 * and text-led status badges (zero colored status dots or left accent bars).
 */

import * as React from "react"
import { Collapsible } from "@base-ui/react/collapsible"
import { ChevronDownIcon, WrenchIcon } from "lucide-react"

import { cn } from "@/lib/utils"

type ToolCallStatus = "pending" | "running" | "done" | "error"

function stringifyPayload(v: unknown) {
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
    <div className="flex flex-col gap-[4px]">
      {label && (
        <span className="text-[11px] leading-[16px] font-medium tracking-[0.03px] text-(--le-faint)">
          {label}
        </span>
      )}
      <pre
        className={cn(
          "le-figure overflow-x-auto rounded-[10px] border border-(--le-hair) p-[10px] font-le-mono text-[12px] leading-[18px] text-foreground",
          tone === "error" ? "border-(--le-bad)/30 bg-(--le-bad-tint) text-(--le-bad)" : "bg-(--le-code)"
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
  duration,
  args,
  result,
  icon,
  defaultOpen = false,
  ...props
}: Omit<Collapsible.Root.Props, "children"> & {
  name: string
  status?: ToolCallStatus
  duration?: string
  args?: unknown
  result?: unknown
  icon?: React.ReactNode
  defaultOpen?: boolean
}) {
  const statusLabel =
    status === "running"
      ? "Running"
      : status === "pending"
        ? "Queued"
        : status === "error"
          ? "Failed"
          : "Completed"

  return (
    <Collapsible.Root
      data-slot="tool-call"
      data-status={status}
      defaultOpen={defaultOpen}
      className={cn("le-ring-card overflow-hidden rounded-[14px] font-le-sans", className)}
      {...props}
    >
      <Collapsible.Trigger className="le-focus group/tc flex min-h-[42px] w-full cursor-pointer items-center justify-between gap-[10px] px-[14px] py-[8px] text-left transition-colors duration-[75ms] hover:bg-(--le-wash)">
        <span className="flex min-w-0 items-center gap-[8px]">
          <span className="inline-flex size-[24px] shrink-0 items-center justify-center rounded-[7px] bg-(--le-rail) text-(--le-muted) ring-1 ring-(--le-hair)">
            {icon ?? <WrenchIcon className="size-[13px]" />}
          </span>
          <span className="truncate font-le-mono text-[12.5px] font-normal text-foreground">{name}</span>
          <span
            className={cn(
              "inline-flex h-[20px] items-center rounded-full px-[8px] text-[11px] font-medium tracking-[0.03px]",
              status === "done" && "bg-(--le-ok-tint) text-(--le-ok)",
              status === "running" && "bg-(--le-info-tint) text-(--le-info)",
              status === "error" && "bg-(--le-bad-tint) text-(--le-bad)",
              status === "pending" && "bg-(--le-wash) text-(--le-muted)"
            )}
          >
            {statusLabel}
          </span>
        </span>
        <span className="flex shrink-0 items-center gap-[8px]">
          {duration && (
            <span className="le-figure font-le-mono text-[11px] text-(--le-faint)">{duration}</span>
          )}
          <ChevronDownIcon className="size-[14px] text-(--le-muted) transition-transform duration-[150ms] group-data-panel-open/tc:rotate-180" />
        </span>
      </Collapsible.Trigger>
      {(args !== undefined || result !== undefined) && (
        <Collapsible.Panel className="flex flex-col gap-[10px] border-t border-(--le-hair) p-[14px]">
          {args !== undefined && (
            <ToolCallSection label="Parameters">{stringifyPayload(args)}</ToolCallSection>
          )}
          {result !== undefined && (
            <ToolCallSection label="Output" tone={status === "error" ? "error" : undefined}>
              {stringifyPayload(result)}
            </ToolCallSection>
          )}
        </Collapsible.Panel>
      )}
    </Collapsible.Root>
  )
}

export { ToolCall, type ToolCallStatus }
