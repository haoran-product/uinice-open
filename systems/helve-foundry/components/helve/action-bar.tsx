"use client"

import * as React from "react"
import { XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/helve/button"
import { Kbd } from "@/components/helve/kbd"

/**
 * ActionBar · Helve Foundry
 * Floating 2px .ha-menu-panel bulk-action dock crowned by a 2px cadmium yellow rule and --ha-float shadow:
 * square-cut .ha-btn-cadmium count stamp, hairline separators, bulk action triggers, and an Esc clear control.
 */
function ActionBar({
  className,
  open,
  count,
  label = "selected",
  onClear,
  contained = false,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  open: boolean
  count?: number
  label?: React.ReactNode
  onClear?: () => void
  contained?: boolean
}) {
  React.useEffect(() => {
    if (!open || !onClear) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !e.defaultPrevented) onClear()
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [open, onClear])

  return (
    <div
      role="toolbar"
      aria-label="Bulk actions"
      aria-hidden={!open || undefined}
      inert={!open}
      data-slot="action-bar"
      data-open={open || undefined}
      className={cn(
        "ha-menu-panel inset-x-0 bottom-[24px] z-40 mx-auto flex w-fit max-w-[calc(100%-24px)] items-center gap-[8px] rounded-(--ha-ctl-r) border border-(--ha-ink-line) bg-popover p-[8px] text-[14px] text-popover-foreground shadow-(--ha-float) transition-[translate,opacity] duration-(--ha-medium) ease-ha motion-reduce:transition-none",
        contained ? "absolute bottom-[16px]" : "fixed",
        open ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-[calc(100%+28px)] opacity-0",
        className
      )}
      {...props}
    >
      <span
        data-slot="action-bar-count"
        className="ha-meta flex h-(--ha-ctl-sm) items-center gap-[8px] px-[8px] font-ha-mono text-[11px] whitespace-nowrap text-(--ha-dim)"
      >
        {count !== undefined && (
          <b className="ha-btn-cadmium ha-num inline-grid h-[24px] min-w-[24px] place-items-center rounded-(--ha-ctl-r) border border-(--ha-cadmium-line) bg-primary px-[7px] font-ha-mono text-[11px] font-bold text-primary-foreground">
            {count}
          </b>
        )}
        <span className="ha-index text-foreground">{label}</span>
      </span>
      <ActionBarSeparator />
      <div data-slot="action-bar-actions" className="flex items-center gap-[6px] overflow-x-auto">
        {children}
      </div>
      {onClear && (
        <>
          <ActionBarSeparator />
          <Button variant="outline" size="sm" onClick={onClear} aria-label="Clear selection" className="gap-[6px] px-[10px]">
            <XIcon />
            <Kbd className="ml-0 hidden sm:inline-flex">Esc</Kbd>
          </Button>
        </>
      )}
    </div>
  )
}

function ActionBarSeparator({ className, ...props }: React.ComponentProps<"span">) {
  return <span aria-hidden data-slot="action-bar-separator" className={cn("h-[22px] w-px shrink-0 bg-(--ha-hair)", className)} {...props} />
}

export { ActionBar, ActionBarSeparator }
