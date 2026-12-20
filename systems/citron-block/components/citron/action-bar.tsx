"use client"

import * as React from "react"
import { XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/citron/button"
import { Kbd } from "@/components/citron/kbd"

/**
 * ActionBar · Citron Block
 * Floating bulk-action neo-brutal dock (.cb-modal): 2px solid black border, 5px corners, 6px 6px hard shadow,
 * citron count stamp, 2px black dividers, and Esc shortcut clear button.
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
        "cb-modal inset-x-0 bottom-[24px] z-40 mx-auto flex w-fit max-w-[calc(100%-24px)] items-center gap-[8px] p-[8px] text-[14px] leading-[20px] font-bold transition-[translate,opacity] duration-200 ease-cb motion-reduce:transition-none",
        contained ? "absolute bottom-[16px]" : "fixed",
        open ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-[calc(100%+32px)] opacity-0",
        className
      )}
      {...props}
    >
      <span data-slot="action-bar-count" className="flex h-(--cb-h-sm) items-center gap-[8px] px-[8px] whitespace-nowrap text-foreground">
        {count !== undefined && (
          <b className="cb-frame cb-figure inline-grid h-[24px] min-w-[24px] place-items-center bg-primary px-[6px] font-cb-mono text-[12px] font-bold text-primary-foreground">
            {count}
          </b>
        )}
        {label}
      </span>
      <ActionBarSeparator />
      <div data-slot="action-bar-actions" className="flex items-center gap-[6px] overflow-x-auto">
        {children}
      </div>
      {onClear && (
        <>
          <ActionBarSeparator />
          <Button variant="secondary" size="sm" onClick={onClear} aria-label="Clear selection" className="gap-[6px] px-[10px]">
            <XIcon />
            <Kbd className="ml-0 hidden sm:inline-flex">Esc</Kbd>
          </Button>
        </>
      )}
    </div>
  )
}

function ActionBarSeparator({ className, ...props }: React.ComponentProps<"span">) {
  return <span aria-hidden data-slot="action-bar-separator" className={cn("h-[24px] w-[2px] shrink-0 bg-border", className)} {...props} />
}

export { ActionBar, ActionBarSeparator }
