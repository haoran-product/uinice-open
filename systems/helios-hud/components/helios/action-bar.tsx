"use client"

import * as React from "react"
import { XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/helios/button"
import { Kbd } from "@/components/helios/kbd"

/**
 * ActionBar · Helios HUD
 * Floating bulk command strip: 1.5px popover frame, four-corner brackets and a 3px primary top rail, hard offset shadow.
 * Left readout cell shows the count as a square primary block plus a mono uppercase `// SELECTED` label.
 * Actions sit in a 34px row with 16px gaps; dividers are 1px hairlines; Esc or the abort key clears the selection.
 * contained pins it to the nearest positioned parent instead of the viewport.
 * Usage: <ActionBar open count={3} onClear={clear}><Button size="sm">Archive</Button></ActionBar>
 */
function ActionBar({
  className,
  open,
  count,
  label = "SELECTED",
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
        "hh-brackets hh-rail-top z-40 mx-auto flex w-fit max-w-[calc(100%-var(--hh-pad-page))] items-stretch rounded-none border-(length:--hh-frame) border-border bg-popover pt-(--hh-rail) font-hh-mono text-hh-ctl text-popover-foreground shadow-hh-overlay transition-[translate,opacity] duration-180 ease-hh not-data-open:pointer-events-none not-data-open:translate-y-[calc(100%+var(--hh-pad-page))] not-data-open:opacity-0 motion-reduce:transition-none",
        contained ? "absolute inset-x-0 bottom-(--hh-gap-btn)" : "fixed inset-x-0 bottom-(--hh-pad-page)",
        className
      )}
      {...props}
    >
      <span
        data-slot="action-bar-count"
        className="flex h-(--hh-ctl-md) items-center gap-(--hh-gap-led) px-(--hh-pad-chip) text-hh-label tracking-[0.06em] whitespace-nowrap text-muted-foreground uppercase before:content-['//'] before:text-(--hh-brand-text)"
      >
        {count !== undefined && (
          <b className="order-first inline-grid h-(--hh-ctl-xs) min-w-(--hh-ctl-xs) place-items-center bg-primary px-(--hh-gap-led) font-hh-display text-hh-ctl font-bold tabular-nums text-primary-foreground">
            {count}
          </b>
        )}
        {label}
      </span>
      <ActionBarSeparator />
      <div data-slot="action-bar-actions" className="flex items-center gap-(--hh-gap-btn) overflow-x-auto px-(--hh-pad-chip)">
        {children}
      </div>
      {onClear && (
        <>
          <ActionBarSeparator />
          <Button
            variant="outline"
            size="xs"
            onClick={onClear}
            aria-label="Clear selection"
            className="h-auto gap-(--hh-gap-led) self-stretch px-(--hh-pad-chip)"
          >
            <XIcon />
            <Kbd className="ml-0 hidden sm:inline-flex">ESC</Kbd>
          </Button>
        </>
      )}
    </div>
  )
}

function ActionBarSeparator({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      aria-hidden
      data-slot="action-bar-separator"
      className={cn("w-(--hh-hair) shrink-0 self-stretch bg-border", className)}
      {...props}
    />
  )
}

export { ActionBar, ActionBarSeparator }
