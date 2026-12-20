"use client"

import * as React from "react"
import { XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/cyanotype/button"
import { Kbd } from "@/components/cyanotype/kbd"

/**
 * ActionBar · Cyanotype Plan
 * Floating blueprint selection console (.hb-overlay + 2px primary top channel bar): circular primary count disc,
 *  .hb-coord label, 0.5px hairlines, recessed action slot, and Esc key-chip clear trigger.
 * `contained` pins it to the nearest relative parent instead of the viewport.
 *   <ActionBar open={ids.length > 0} count={ids.length} onClear={() => setIds([])}>
 *     <Button variant="secondary" size="sm">Export</Button><ActionBarSeparator /><Button variant="ghost" size="sm">Delete</Button>
 *   </ActionBar>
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
  /** Number shown before the label inside a circular blueprint count indicator. */
  count?: number
  label?: React.ReactNode
  /** Called by the clear button and by Esc. */
  onClear?: () => void
  /** Position inside the nearest `relative` parent instead of the viewport. */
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
        "hb-overlay hb-node inset-x-0 bottom-[24px] z-40 mx-auto flex w-fit max-w-[calc(100%-24px)] items-center gap-(--hb-gap-item) border-t-2 border-t-primary px-(--hb-pad-zone) py-(--hb-gap-item) font-hb-sans text-[13px] transition-[translate,opacity] duration-(--hb-medium) ease-(--hb-ease) motion-reduce:transition-none",
        contained ? "absolute bottom-(--hb-pad-zone)" : "fixed",
        open ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-[calc(100%+28px)] opacity-0",
        className
      )}
      {...props}
    >
      <span
        data-slot="action-bar-count"
        className="hb-coord flex h-(--hb-h-sm) items-center gap-(--hb-gap-item) px-[4px] whitespace-nowrap text-(--hb-ink-dim)"
      >
        {count !== undefined && (
          <b className="hb-indicator hb-action h-[24px] min-w-[24px] rounded-full px-[6px] text-[11px]">
            {count}
          </b>
        )}
        {label}
      </span>
      <ActionBarSeparator />
      <div data-slot="action-bar-actions" className="flex items-center gap-(--hb-gap-tight) overflow-x-auto">
        {children}
      </div>
      {onClear && (
        <>
          <ActionBarSeparator />
          <Button variant="ghost" size="sm" onClick={onClear} aria-label="Clear selection" className="gap-(--hb-gap-tight) px-(--hb-gap-item)">
            <XIcon />
            <Kbd className="ms-0 hidden sm:inline-flex">Esc</Kbd>
          </Button>
        </>
      )}
    </div>
  )
}

function ActionBarSeparator({ className, ...props }: React.ComponentProps<"span">) {
  return <span aria-hidden data-slot="action-bar-separator" className={cn("h-[20px] w-[0.5px] shrink-0 bg-(--hb-hair)", className)} {...props} />
}

export { ActionBar, ActionBarSeparator }
