"use client"

import * as React from "react"
import { XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/riso/button"
import { Kbd } from "@/components/riso/kbd"

/**
 * ActionBar · Riso Press
 * Floating pressroom dispatch bar: .dr-overlay frame (2px ink border, 3px blue plate) with a 3px top drum-1 rule,
 * solid .dr-chip selection counter, 10px mono folio label, and 1px 40% ink dividers.
 * <ActionBar open={n > 0} count={n} onClear={clear}><Button size="xs">Proof</Button></ActionBar>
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
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !e.defaultPrevented) onClear()
    }
    document.addEventListener("keydown", handleEsc)
    return () => document.removeEventListener("keydown", handleEsc)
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
        "dr-overlay inset-x-0 bottom-[24px] z-40 mx-auto flex w-fit max-w-[calc(100%-32px)] items-center gap-[10px] rounded-none border-t-[3px] border-t-primary px-[14px] py-[8px] text-[14px] transition-[translate,opacity] duration-(--dr-medium) ease-dr motion-reduce:transition-none",
        contained ? "absolute bottom-[18px]" : "fixed",
        open ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-[calc(100%+32px)] opacity-0",
        className
      )}
      {...props}
    >
      <span
        data-slot="action-bar-count"
        className="dr-folio flex h-(--dr-ctl-h-sm) items-center gap-[8px] whitespace-nowrap text-foreground"
      >
        {count !== undefined && (
          <b className="dr-chip dr-num px-[6px] py-[3px] text-[10px] leading-none">
            {count}
          </b>
        )}
        {label}
      </span>
      <ActionBarSeparator />
      <div data-slot="action-bar-actions" className="flex items-center gap-[8px] overflow-x-auto">
        {children}
      </div>
      {onClear && (
        <>
          <ActionBarSeparator />
          <Button variant="outline" size="xs" onClick={onClear} aria-label="Clear selection" className="gap-[6px] px-[8px]">
            <XIcon />
            <Kbd className="ml-0 hidden sm:inline-flex">Esc</Kbd>
          </Button>
        </>
      )}
    </div>
  )
}

function ActionBarSeparator({ className, ...props }: React.ComponentProps<"span">) {
  return <span aria-hidden data-slot="action-bar-separator" className={cn("h-[20px] w-px shrink-0 bg-foreground/40", className)} {...props} />
}

export { ActionBar, ActionBarSeparator }
